'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react'

export type GlassTier = 'css' | 'webgl'

interface SlotRecord {
  id: string
  priority: number
  weight: number
  inView: boolean
  order: number
}

interface GlassBudgetStateValue {
  tier: GlassTier
  eligible: boolean
  idleReady: boolean
  tabVisible: boolean
  activeIds: Set<string>
}

interface GlassBudgetActionsValue {
  registerSlot: (id: string, priority: number, weight: number, inView: boolean) => void
  unregisterSlot: (id: string) => void
  updateSlotInView: (id: string, inView: boolean) => void
  observeElement: (el: Element, onChange: (inView: boolean) => void) => () => void
}

const MAX_ACTIVE_WEBGL_SURFACES = 6

const GlassBudgetStateContext = createContext<GlassBudgetStateValue | null>(null)
const GlassBudgetActionsContext = createContext<GlassBudgetActionsValue | null>(null)

export function GlassBudgetProvider({ children }: { children: ReactNode }) {
  const [eligible, setEligible] = useState(false)
  const [idleReady, setIdleReady] = useState(false)
  const [tier, setTier] = useState<GlassTier>('css')
  const [tabVisible, setTabVisible] = useState(true)
  const [activeIds, setActiveIds] = useState<Set<string>>(() => new Set())

  const tierRef = useRef<GlassTier>('css')
  const idleRef = useRef(false)
  const visRef = useRef(true)
  const slotsRef = useRef<Map<string, SlotRecord>>(new Map())
  const orderCounterRef = useRef(0)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const observerCallbacksRef = useRef<Map<Element, (inView: boolean) => void>>(new Map())

  const recomputeActive = useCallback(() => {
    if (tierRef.current !== 'webgl' || !idleRef.current || !visRef.current) {
      setActiveIds((prev) => (prev.size === 0 ? prev : new Set()))
      return
    }

    const candidates = [...slotsRef.current.values()]
      .filter((s) => s.inView)
      .sort((a, b) => (b.priority !== a.priority ? b.priority - a.priority : a.order - b.order))

    const next = new Set<string>()
    let usedWeight = 0
    for (const slot of candidates) {
      if (usedWeight + slot.weight <= MAX_ACTIVE_WEBGL_SURFACES) {
        next.add(slot.id)
        usedWeight += slot.weight
      }
      if (usedWeight >= MAX_ACTIVE_WEBGL_SURFACES) break
    }

    setActiveIds((prev) => {
      if (prev.size === next.size && [...prev].every((id) => next.has(id))) {
        return prev
      }
      return next
    })
  }, [])

  // Pause active WebGL surfaces when the browser tab is hidden
  useEffect(() => {
    const onVisChange = () => {
      const visible = !document.hidden
      visRef.current = visible
      setTabVisible(visible)
      recomputeActive()
    }
    document.addEventListener('visibilitychange', onVisChange)
    return () => document.removeEventListener('visibilitychange', onVisChange)
  }, [recomputeActive])

  // Wait for page load + idle, then probe ~750ms of frames.
  // Enable full WebGL2 glass on normal hardware (avg <= 66ms / >= 15fps);
  // drop to CSS glass only if reduced-motion, no WebGL2, or severe lag (> 66ms).
  useEffect(() => {
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    let webglSupported = false
    try {
      const probeCanvas = document.createElement('canvas')
      webglSupported = Boolean(probeCanvas.getContext('webgl2'))
    } catch {
      webglSupported = false
    }

    if (reducedQuery.matches || !webglSupported) {
      document.documentElement.dataset.glassTier = 'css'
      return
    }

    let cancelled = false
    let idleHandle: number | null = null
    let fallbackTimer: number | null = null
    let rafId = 0

    const startFrameProbe = () => {
      if (cancelled || reducedQuery.matches) return
      setEligible(true)
      idleRef.current = true
      setIdleReady(true)

      const startTime = performance.now()
      let lastTime = startTime
      let frames = 0
      let totalFrameMs = 0

      const step = (now: number) => {
        if (cancelled) return
        const dt = now - lastTime
        lastTime = now
        if (frames > 0 && dt < 300) {
          totalFrameMs += dt
        }
        frames += 1

        if (now - startTime < 550) {
          rafId = requestAnimationFrame(step)
          return
        }

        const avgFrameMs = frames > 2 ? totalFrameMs / (frames - 1) : 16.7
        document.documentElement.dataset.glassProbeMs = avgFrameMs.toFixed(1)

        if (!reducedQuery.matches && avgFrameMs <= 50) {
          void import('@/components/liquid-glass/engine').then((m) => m.setGlassTempo('quick'))
          tierRef.current = 'webgl'
          document.documentElement.dataset.glassTier = 'webgl'
          setTier('webgl')
          recomputeActive()
        } else {
          document.documentElement.dataset.glassTier = 'css'
        }
      }

      rafId = requestAnimationFrame(step)
    }

    const scheduleAfterLoad = () => {
      if (cancelled) return
      fallbackTimer = window.setTimeout(() => {
        if (cancelled) return
        const win = window as Window & {
          requestIdleCallback?: (cb: IdleRequestCallback, opts?: IdleRequestOptions) => number
        }
        if (typeof win.requestIdleCallback === 'function') {
          idleHandle = win.requestIdleCallback(startFrameProbe, { timeout: 500 })
        } else {
          startFrameProbe()
        }
      }, 450)
    }

    const onLoad = () => scheduleAfterLoad()
    if (document.readyState === 'complete') {
      scheduleAfterLoad()
    } else {
      window.addEventListener('load', onLoad, { once: true })
    }

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        tierRef.current = 'css'
        document.documentElement.dataset.glassTier = 'css'
        setTier('css')
        recomputeActive()
      }
    }
    reducedQuery.addEventListener('change', onMotionChange)

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      window.removeEventListener('load', onLoad)
      const win = window as Window & { cancelIdleCallback?: (handle: number) => void }
      if (idleHandle !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleHandle)
      }
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer)
      reducedQuery.removeEventListener('change', onMotionChange)
    }
  }, [recomputeActive])

  const registerSlot = useCallback(
    (id: string, priority: number, weight: number, inView: boolean) => {
      const existing = slotsRef.current.get(id)
      slotsRef.current.set(id, {
        id,
        priority,
        weight,
        inView,
        order: existing ? existing.order : ++orderCounterRef.current,
      })
      recomputeActive()
    },
    [recomputeActive],
  )

  const unregisterSlot = useCallback(
    (id: string) => {
      if (slotsRef.current.delete(id)) {
        recomputeActive()
      }
    },
    [recomputeActive],
  )

  const updateSlotInView = useCallback(
    (id: string, inView: boolean) => {
      const current = slotsRef.current.get(id)
      if (!current || current.inView === inView) return
      current.inView = inView
      recomputeActive()
    },
    [recomputeActive],
  )

  const observeElement = useCallback((el: Element, onChange: (inView: boolean) => void) => {
    if (!observerRef.current) {
      observerRef.current = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const cb = observerCallbacksRef.current.get(entry.target)
            if (cb) cb(entry.isIntersecting)
          }
        },
        { rootMargin: '200px 0px' },
      )
    }

    observerCallbacksRef.current.set(el, onChange)
    observerRef.current.observe(el)

    return () => {
      observerCallbacksRef.current.delete(el)
      observerRef.current?.unobserve(el)
    }
  }, [])

  useEffect(() => {
    return () => {
      observerRef.current?.disconnect()
      observerRef.current = null
    }
  }, [])

  const stateValue = useMemo<GlassBudgetStateValue>(
    () => ({ tier, eligible, idleReady, tabVisible, activeIds }),
    [tier, eligible, idleReady, tabVisible, activeIds],
  )

  const actionsValue = useMemo<GlassBudgetActionsValue>(
    () => ({ registerSlot, unregisterSlot, updateSlotInView, observeElement }),
    [registerSlot, unregisterSlot, updateSlotInView, observeElement],
  )

  return (
    <GlassBudgetActionsContext.Provider value={actionsValue}>
      <GlassBudgetStateContext.Provider value={stateValue}>
        {children}
      </GlassBudgetStateContext.Provider>
    </GlassBudgetActionsContext.Provider>
  )
}

export function useGlassBudget() {
  return useContext(GlassBudgetStateContext)
}

export function useGlassSlot(
  id: string,
  priority: number,
  ref: RefObject<HTMLElement | null>,
  { weight = 1, alwaysInView = false }: { weight?: number; alwaysInView?: boolean } = {},
) {
  const state = useContext(GlassBudgetStateContext)
  const actions = useContext(GlassBudgetActionsContext)
  const inViewRef = useRef(alwaysInView)
  const isEligible = Boolean(state?.eligible)

  useEffect(() => {
    if (!actions || !isEligible) return
    actions.registerSlot(id, priority, weight, inViewRef.current)
    return () => actions.unregisterSlot(id)
  }, [actions, isEligible, id, priority, weight])

  useEffect(() => {
    if (!actions || !isEligible || alwaysInView) return
    const el = ref.current
    if (!el) return
    return actions.observeElement(el, (visible) => {
      inViewRef.current = visible
      actions.updateSlotInView(id, visible)
    })
  }, [actions, isEligible, id, ref, alwaysInView])

  return Boolean(state && isEligible && state.activeIds.has(id))
}
