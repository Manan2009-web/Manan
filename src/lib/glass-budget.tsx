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

interface GlassBudgetContextValue {
  tier: GlassTier
  eligible: boolean
  idleReady: boolean
  tabVisible: boolean
  activeIds: Set<string>
  registerSlot: (id: string, priority: number, weight: number, inView: boolean) => void
  unregisterSlot: (id: string) => void
  updateSlotInView: (id: string, inView: boolean) => void
  observeElement: (el: Element, onChange: (inView: boolean) => void) => () => void
}

const MAX_ACTIVE_WEBGL_SURFACES = 6

const GlassBudgetContext = createContext<GlassBudgetContextValue | null>(null)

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

  // Track visibilitychange so off-tab WebGL pauses cleanly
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

  // Quality probe + deferred idle upgrade
  useEffect(() => {
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const lowCores =
      typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4

    let webglSupported = false
    try {
      const probeCanvas = document.createElement('canvas')
      webglSupported = Boolean(probeCanvas.getContext('webgl2'))
    } catch {
      webglSupported = false
    }

    if (reducedQuery.matches || lowCores || !webglSupported) {
      document.documentElement.dataset.glassTier = 'css'
      return
    }

    let cancelled = false
    let idleHandle: number | null = null
    let fallbackTimer: number | null = null
    let rafId = 0

    const startFrameProbe = () => {
      if (cancelled) return
      setEligible(true)
      idleRef.current = true
      setIdleReady(true)
      recomputeActive()

      const startTime = performance.now()
      let lastTime = startTime
      let frames = 0
      let totalFrameMs = 0

      const step = (now: number) => {
        if (cancelled) return
        const dt = now - lastTime
        lastTime = now
        if (frames > 0 && dt < 250) {
          totalFrameMs += dt
        }
        frames += 1

        if (now - startTime < 950) {
          rafId = requestAnimationFrame(step)
          return
        }

        const avgFrameMs = frames > 2 ? totalFrameMs / (frames - 1) : 16.7
        document.documentElement.dataset.glassProbeMs = avgFrameMs.toFixed(1)
        if (!reducedQuery.matches && avgFrameMs <= 24) {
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

    const scheduleUpgrade = () => {
      const win = window as Window & {
        requestIdleCallback?: (cb: IdleRequestCallback, opts?: IdleRequestOptions) => number
        cancelIdleCallback?: (handle: number) => void
      }
      if (typeof win.requestIdleCallback === 'function') {
        idleHandle = win.requestIdleCallback(startFrameProbe, { timeout: 600 })
      } else {
        fallbackTimer = window.setTimeout(startFrameProbe, 200)
      }
    }

    // Defer past first paint
    const paintRaf = requestAnimationFrame(() => {
      scheduleUpgrade()
    })

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        tierRef.current = 'css'
        setTier('css')
        recomputeActive()
      }
    }
    reducedQuery.addEventListener('change', onMotionChange)

    return () => {
      cancelled = true
      cancelAnimationFrame(paintRaf)
      cancelAnimationFrame(rafId)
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

  const value = useMemo<GlassBudgetContextValue>(
    () => ({
      tier,
      eligible,
      idleReady,
      tabVisible,
      activeIds,
      registerSlot,
      unregisterSlot,
      updateSlotInView,
      observeElement,
    }),
    [
      tier,
      eligible,
      idleReady,
      tabVisible,
      activeIds,
      registerSlot,
      unregisterSlot,
      updateSlotInView,
      observeElement,
    ],
  )

  return <GlassBudgetContext.Provider value={value}>{children}</GlassBudgetContext.Provider>
}

export function useGlassBudget() {
  return useContext(GlassBudgetContext)
}

export function useGlassSlot(
  id: string,
  priority: number,
  ref: RefObject<HTMLElement | null>,
  { weight = 1, alwaysInView = false }: { weight?: number; alwaysInView?: boolean } = {},
) {
  const ctx = useContext(GlassBudgetContext)
  const inViewRef = useRef(alwaysInView)
  const isEligible = Boolean(ctx?.eligible)

  useEffect(() => {
    if (!ctx || !isEligible) return
    ctx.registerSlot(id, priority, weight, inViewRef.current)
    return () => ctx.unregisterSlot(id)
  }, [ctx, isEligible, id, priority, weight])

  useEffect(() => {
    if (!ctx || !isEligible || alwaysInView) return
    const el = ref.current
    if (!el) return
    return ctx.observeElement(el, (visible) => {
      inViewRef.current = visible
      ctx.updateSlotInView(id, visible)
    })
  }, [ctx, isEligible, id, ref, alwaysInView])

  return Boolean(ctx && isEligible && ctx.activeIds.has(id))
}
