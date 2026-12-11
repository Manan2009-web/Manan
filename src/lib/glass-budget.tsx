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

export type GlassTier = 'static' | 'webgl'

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
  qualityStep: number
  dprCap: number
  blurScale: number
  activeIds: Set<string>
}

interface GlassBudgetActionsValue {
  registerSlot: (id: string, priority: number, weight: number, inView: boolean) => void
  unregisterSlot: (id: string) => void
  updateSlotInView: (id: string, inView: boolean) => void
  observeElement: (el: Element, onChange: (inView: boolean) => void) => () => void
}

const GlassBudgetStateContext = createContext<GlassBudgetStateValue | null>(null)
const GlassBudgetActionsContext = createContext<GlassBudgetActionsValue | null>(null)

// Quality ladder:
// Step 0: Full WebGL glass, dpr min(native, 1.5), cap 8 surfaces
// Step 1: Lower pixel ratio -> dpr min(native, 1.25), cap 8
// Step 2: Lower refraction/frost resolution -> dpr 1.0, blurScale 0.5, cap 8
// Step 3: Fewer simultaneous surfaces -> dpr 1.0, blurScale 0.5, cap 4
// Step 4: Static pre-rendered glass look -> cap 0
const STEP_CONFIG = [
  { dprCap: 1.5, blurScale: 1, maxActive: 8 },
  { dprCap: 1.25, blurScale: 1, maxActive: 8 },
  { dprCap: 1.0, blurScale: 0.5, maxActive: 6 },
  { dprCap: 1.0, blurScale: 0.5, maxActive: 4 },
  { dprCap: 1.0, blurScale: 0.5, maxActive: 0 },
] as const

function percentile95(samples: number[]) {
  if (!samples.length) return 16.7
  const sorted = [...samples].sort((a, b) => a - b)
  const idx = Math.min(sorted.length - 1, Math.ceil((sorted.length - 1) * 0.95))
  return sorted[idx]
}

export function GlassBudgetProvider({ children }: { children: ReactNode }) {
  const [eligible, setEligible] = useState(false)
  const [idleReady, setIdleReady] = useState(false)
  const [tier, setTier] = useState<GlassTier>('static')
  const [tabVisible, setTabVisible] = useState(true)
  const [qualityStep, setQualityStep] = useState(0)
  const [activeIds, setActiveIds] = useState<Set<string>>(() => new Set())

  const tierRef = useRef<GlassTier>('static')
  const idleRef = useRef(false)
  const visRef = useRef(true)
  const contextLostRef = useRef(false)
  const stepRef = useRef(0)
  const rampCapRef = useRef(0)
  const dprCapRef = useRef(1.5)
  const slotsRef = useRef<Map<string, SlotRecord>>(new Map())
  const orderCounterRef = useRef(0)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const observerCallbacksRef = useRef<Map<Element, (inView: boolean) => void>>(new Map())

  const recomputeActive = useCallback(() => {
    const cfg = STEP_CONFIG[stepRef.current] ?? STEP_CONFIG[4]
    const cap = Math.min(cfg.maxActive, rampCapRef.current)
    if (
      tierRef.current !== 'webgl' ||
      !idleRef.current ||
      !visRef.current ||
      contextLostRef.current ||
      cap <= 0
    ) {
      setActiveIds((prev) => (prev.size === 0 ? prev : new Set()))
      return
    }

    const candidates = [...slotsRef.current.values()]
      .filter((s) => s.inView)
      .sort((a, b) => (b.priority !== a.priority ? b.priority - a.priority : a.order - b.order))

    const next = new Set<string>()
    let usedWeight = 0
    for (const slot of candidates) {
      if (usedWeight + slot.weight <= cap) {
        next.add(slot.id)
        usedWeight += slot.weight
      }
      if (usedWeight >= cap) break
    }

    setActiveIds((prev) => {
      if (prev.size === next.size && [...prev].every((id) => next.has(id))) {
        return prev
      }
      return next
    })
  }, [])

  // Cap window.devicePixelRatio externally (min(native, 1.5) normal, 1.25/1.0 on step-down)
  // without editing src/components/liquid-glass/engine.ts
  useEffect(() => {
    const nativeDescriptor = Object.getOwnPropertyDescriptor(window, 'devicePixelRatio')
    const nativeDpr = window.devicePixelRatio || 1

    try {
      Object.defineProperty(window, 'devicePixelRatio', {
        configurable: true,
        get: () => Math.min(nativeDpr, dprCapRef.current),
      })
    } catch {
      // Non-configurable in restricted environments; leave default DPR intact
    }

    return () => {
      try {
        if (nativeDescriptor) {
          Object.defineProperty(window, 'devicePixelRatio', nativeDescriptor)
        } else {
          Object.defineProperty(window, 'devicePixelRatio', {
            configurable: true,
            value: nativeDpr,
          })
        }
      } catch {}
    }
  }, [])

  // Pause on document.hidden and handle webglcontextlost / webglcontextrestored gracefully
  useEffect(() => {
    const setTelemetry = (fields: {
      tier?: GlassTier
      qualityStep?: number
      dprCap?: number
      p95Ms?: number
    }) => {
      const w = window as Window & {
        __glassBudgetTelemetry?: {
          tier: GlassTier
          qualityStep: number
          dprCap: number
          p95Ms?: number
        }
      }
      w.__glassBudgetTelemetry = {
        tier: fields.tier ?? tierRef.current,
        qualityStep: fields.qualityStep ?? stepRef.current,
        dprCap: fields.dprCap ?? dprCapRef.current,
        ...(fields.p95Ms !== undefined
          ? { p95Ms: fields.p95Ms }
          : w.__glassBudgetTelemetry?.p95Ms !== undefined
            ? { p95Ms: w.__glassBudgetTelemetry.p95Ms }
            : {}),
      }
    }

    const onVisChange = () => {
      const visible = !document.hidden
      visRef.current = visible
      setTabVisible(visible)
      recomputeActive()
    }

    const onContextLost = (e: Event) => {
      e.preventDefault()
      contextLostRef.current = true
      tierRef.current = 'static'
      setTelemetry({ tier: 'static' })
      setTier('static')
      recomputeActive()
    }

    const onContextRestored = () => {
      contextLostRef.current = false
      tierRef.current = 'webgl'
      setTelemetry({ tier: 'webgl' })
      setTier('webgl')
      recomputeActive()
    }

    document.addEventListener('visibilitychange', onVisChange)
    window.addEventListener('webglcontextlost', onContextLost, true)
    window.addEventListener('webglcontextrestored', onContextRestored, true)

    return () => {
      document.removeEventListener('visibilitychange', onVisChange)
      window.removeEventListener('webglcontextlost', onContextLost, true)
      window.removeEventListener('webglcontextrestored', onContextRestored, true)
    }
  }, [recomputeActive])

  // Non-blocking first paint: preload glass chunks in requestIdleCallback (fallback 150ms),
  // enable WebGL immediately, and sample ~1.5s frames + interaction windows for adaptive step-down.
  useEffect(() => {
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const saveData = Boolean(conn?.saveData)
    const webgl2Available = typeof WebGL2RenderingContext !== 'undefined'

    const setTelemetry = (fields: {
      tier?: GlassTier
      qualityStep?: number
      dprCap?: number
      p95Ms?: number
    }) => {
      const w = window as Window & {
        __glassBudgetTelemetry?: {
          tier: GlassTier
          qualityStep: number
          dprCap: number
          p95Ms?: number
        }
      }
      w.__glassBudgetTelemetry = {
        tier: fields.tier ?? tierRef.current,
        qualityStep: fields.qualityStep ?? stepRef.current,
        dprCap: fields.dprCap ?? dprCapRef.current,
        ...(fields.p95Ms !== undefined
          ? { p95Ms: fields.p95Ms }
          : w.__glassBudgetTelemetry?.p95Ms !== undefined
            ? { p95Ms: w.__glassBudgetTelemetry.p95Ms }
            : {}),
      }
    }

    if (reducedQuery.matches || saveData || !webgl2Available) {
      stepRef.current = 4
      dprCapRef.current = 1
      setTelemetry({ tier: 'static', qualityStep: 4, dprCap: 1 })
      return
    }

    let cancelled = false
    let idleHandle: number | null = null
    let fallbackTimer: number | null = null
    let sampleRaf = 0
    let samplingActive = false

    const applyQualityStep = (nextStep: number) => {
      const clamped = Math.max(0, Math.min(4, nextStep))
      if (clamped === stepRef.current) return
      stepRef.current = clamped
      const cfg = STEP_CONFIG[clamped]
      dprCapRef.current = cfg.dprCap
      tierRef.current = cfg.maxActive > 0 ? 'webgl' : 'static'
      setTelemetry({
        tier: tierRef.current,
        qualityStep: clamped,
        dprCap: cfg.dprCap,
      })
      setQualityStep(clamped)
      setTier(tierRef.current)
      recomputeActive()
      if (cfg.maxActive > 0) {
        window.dispatchEvent(new Event('resize'))
      }
    }

    // Samples true frame-to-frame RAF intervals ONLY when requested (never idle looping)
    const runFrameWindow = (durationMs: number) => {
      if (cancelled || samplingActive || document.hidden) return
      samplingActive = true
      const samples: number[] = []
      let windowStart = 0
      let last = 0

      const tick = (now: number) => {
        if (cancelled || document.hidden) {
          samplingActive = false
          return
        }
        if (windowStart === 0) {
          windowStart = now
          last = now
          sampleRaf = requestAnimationFrame(tick)
          return
        }

        const dt = now - last
        last = now
        samples.push(Math.min(Math.max(dt, 1), 5000))

        const elapsed = now - windowStart
        const enoughFrames = elapsed >= durationMs && samples.length >= 4
        const maxWaitReached = elapsed >= 3500 && samples.length >= 1
        if (!enoughFrames && !maxWaitReached) {
          sampleRaf = requestAnimationFrame(tick)
          return
        }

        samplingActive = false
        const p95 = percentile95(samples)
        setTelemetry({ p95Ms: Number(p95.toFixed(1)) })

        if (p95 > 24 && stepRef.current < 4) {
          applyQualityStep(stepRef.current + 1)
        } else if (p95 <= 18 && stepRef.current > 0) {
          applyQualityStep(stepRef.current - 1)
        }
      }

      sampleRaf = requestAnimationFrame(tick)
    }

    const yieldTurn = () => new Promise<void>((r) => window.setTimeout(r, 16))
    const rampTimers: number[] = []

    const upgradeToGlass = async () => {
      if (cancelled || reducedQuery.matches) return

      // Yield between module imports so evaluation never forms a >50ms long task
      await import('@/components/liquid-glass/engine').then((m) => m.setGlassTempo('quick'))
      if (cancelled) return
      await yieldTurn()
      await import('@/components/liquid-glass/glass-tabs')
      if (cancelled) return
      await yieldTurn()
      await import('@/components/liquid-glass/glass-card')
      if (cancelled) return
      await yieldTurn()
      await import('@/components/liquid-glass/glass-button')
      if (cancelled) return

      dprCapRef.current = STEP_CONFIG[0].dprCap
      tierRef.current = 'webgl'
      rampCapRef.current = 1
      setTelemetry({ tier: 'webgl', qualityStep: 0, dprCap: STEP_CONFIG[0].dprCap })

      idleRef.current = true
      setEligible(true)
      setIdleReady(true)
      setTier('webgl')
      recomputeActive()

      // Progressive ramp (1 -> 2 -> 4 -> 8) across separate frames to avoid simultaneous dom-snapshots
      const stages = [
        { delay: 80, cap: 2 },
        { delay: 160, cap: 4 },
        { delay: 250, cap: 8 },
      ]
      for (const stage of stages) {
        const t = window.setTimeout(() => {
          if (cancelled) return
          rampCapRef.current = stage.cap
          recomputeActive()
          if (stage.cap === 8) {
            runFrameWindow(1000)
          }
        }, stage.delay)
        rampTimers.push(t)
      }
    }

    const scheduleIdleUpgrade = () => {
      if (cancelled) return
      const win = window as Window & {
        requestIdleCallback?: (cb: IdleRequestCallback, opts?: IdleRequestOptions) => number
      }
      if (typeof win.requestIdleCallback === 'function') {
        idleHandle = win.requestIdleCallback(() => void upgradeToGlass(), { timeout: 200 })
      } else {
        fallbackTimer = window.setTimeout(() => void upgradeToGlass(), 200)
      }
    }

    const paintRaf = requestAnimationFrame(() => scheduleIdleUpgrade())

    // Sample briefly on pointer interaction or scroll start (passive, no layout reads)
    const onActivity = () => {
      if (idleRef.current && !samplingActive) {
        runFrameWindow(650)
      }
    }

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        applyQualityStep(4)
      }
    }

    window.addEventListener('pointerdown', onActivity, { passive: true })
    window.addEventListener('scroll', onActivity, { passive: true })
    reducedQuery.addEventListener('change', onMotionChange)

    return () => {
      cancelled = true
      cancelAnimationFrame(paintRaf)
      cancelAnimationFrame(sampleRaf)
      const win = window as Window & { cancelIdleCallback?: (handle: number) => void }
      if (idleHandle !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleHandle)
      }
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer)
      for (const t of rampTimers) window.clearTimeout(t)
      window.removeEventListener('pointerdown', onActivity)
      window.removeEventListener('scroll', onActivity)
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
        { rootMargin: '300px 0px' },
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

  const cfg = STEP_CONFIG[qualityStep] ?? STEP_CONFIG[0]

  const stateValue = useMemo<GlassBudgetStateValue>(
    () => ({
      tier,
      eligible,
      idleReady,
      tabVisible,
      qualityStep,
      dprCap: cfg.dprCap,
      blurScale: cfg.blurScale,
      activeIds,
    }),
    [tier, eligible, idleReady, tabVisible, qualityStep, cfg.dprCap, cfg.blurScale, activeIds],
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

  return {
    active: Boolean(state && isEligible && state.activeIds.has(id)),
    blurScale: state?.blurScale ?? 1,
  }
}
