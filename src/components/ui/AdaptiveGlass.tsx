'use client'

import dynamic from 'next/dynamic'
import {
  Children,
  cloneElement,
  useId,
  useRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react'
import { useGlassBudget, useGlassSlot } from '@/lib/glass-budget'
import type { GlassButtonProps, GlassButtonSize } from '@/components/liquid-glass/glass-button'
import type { GlassCardProps } from '@/components/liquid-glass/glass-card'
import type { GlassTabOption, GlassTabsProps } from '@/components/liquid-glass/glass-tabs'

const DynamicGlassButton = dynamic(
  () => import('@/components/liquid-glass/glass-button').then((m) => m.GlassButton),
  { ssr: false },
)

const DynamicGlassCard = dynamic(
  () => import('@/components/liquid-glass/glass-card').then((m) => m.GlassCard),
  { ssr: false },
)

const DynamicGlassTabs = dynamic(
  () => import('@/components/liquid-glass/glass-tabs').then((m) => m.GlassTabs),
  { ssr: false },
) as unknown as <T extends string>(props: GlassTabsProps<T>) => ReactElement

const DynamicGlassAccordion = dynamic(() => import('./LiquidGlassFaq'), { ssr: false })

export const DeferredGlassToaster = dynamic(
  () => import('@/components/liquid-glass/glass-toast').then((m) => m.GlassToaster),
  { ssr: false },
)

const BUTTON_SIZES: Record<GlassButtonSize, string> = {
  sm: 'h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5',
  md: 'h-10 gap-2 px-5 text-sm [&_svg]:size-4',
  lg: 'h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]',
  xl: 'h-16 gap-2.5 px-8 text-lg [&_svg]:size-5',
}

type AdaptiveGlassButtonProps = GlassButtonProps & {
  priority?: number
  enableWebGL?: boolean
} & ButtonHTMLAttributes<HTMLButtonElement>

export function AdaptiveGlassButton({
  children,
  material = 'clear',
  size = 'md',
  icon,
  iconPosition = 'end',
  tint,
  pull,
  asChild = false,
  tempo = 'quick',
  className = '',
  type = 'button',
  priority = 70,
  enableWebGL = true,
  ...rest
}: AdaptiveGlassButtonProps) {
  const id = useId()
  const slotRef = useRef<HTMLSpanElement>(null)
  const { active: webglActive } = useGlassSlot(`btn-${id}`, priority, slotRef, {
    weight: 1,
    alwaysInView: false,
  })

  if (enableWebGL && webglActive) {
    return (
      <span ref={slotRef} className="inline-flex">
        <DynamicGlassButton
          material={material}
          size={size}
          icon={icon}
          iconPosition={iconPosition}
          tint={tint}
          pull={pull}
          asChild={asChild}
          tempo={tempo}
          className={className}
          type={type}
          {...rest}
        >
          {children}
        </DynamicGlassButton>
      </span>
    )
  }

  const own = asChild
    ? `${(Children.only(children) as ReactElement<{ className?: string }>).props.className ?? ''} ${className}`
    : className
  const corners = /(^|\s)!?rounded-/.test(own) ? '' : 'rounded-full'
  const look =
    material === 'tinted'
      ? 'border border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.35)]'
      : 'border border-white/25 bg-white/[0.09] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_16px_rgba(0,0,0,0.28)] hover:bg-white/14'
  const baseClasses = `inline-flex shrink-0 cursor-pointer items-center justify-center ${corners} font-semibold whitespace-nowrap select-none transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050506] disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:shrink-0 ${BUTTON_SIZES[size]} ${look}`

  const inner = (label: ReactNode) => (
    <>
      {icon && iconPosition === 'start' ? <span className="inline-flex">{icon}</span> : null}
      <span>{label}</span>
      {icon && iconPosition === 'end' ? <span className="inline-flex">{icon}</span> : null}
    </>
  )

  return (
    <span ref={slotRef} className="inline-flex">
      {asChild ? (
        (() => {
          const child = Children.only(children) as ReactElement<{
            className?: string
            children?: ReactNode
          }>
          return cloneElement(
            child,
            {
              ...rest,
              className: `${baseClasses} ${child.props.className ?? ''} ${className}`,
            } as Record<string, unknown>,
            inner(child.props.children),
          )
        })()
      ) : (
        <button type={type} className={`${baseClasses} ${className}`} {...rest}>
          {inner(children)}
        </button>
      )}
    </span>
  )
}

type AdaptiveGlassCardProps = GlassCardProps & {
  priority?: number
  enableWebGL?: boolean
  alwaysInView?: boolean
  containLayout?: boolean
} & HTMLAttributes<HTMLDivElement>

export function AdaptiveGlassCard({
  children,
  material = 'clear',
  tint,
  blur = 3,
  optics,
  className = '',
  style,
  priority = 60,
  enableWebGL = true,
  alwaysInView = false,
  containLayout = true,
  ...rest
}: AdaptiveGlassCardProps) {
  const id = useId()
  const hostRef = useRef<HTMLDivElement>(null)
  const { active: webglActive, blurScale } = useGlassSlot(`card-${id}`, priority, hostRef, {
    weight: 1,
    alwaysInView,
  })

  if (enableWebGL && webglActive) {
    return (
      <div ref={hostRef} className={`h-full ${containLayout ? 'glass-contain' : ''}`}>
        <DynamicGlassCard
          material={material}
          tint={tint}
          blur={Math.round(blur * blurScale)}
          live={false}
          optics={optics}
          className={className}
          style={style}
          {...rest}
        >
          {children}
        </DynamicGlassCard>
      </div>
    )
  }

  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[28px]'
  const staticGlass =
    material === 'tinted'
      ? ''
      : 'border border-white/28 bg-[#1e1e22]/70 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_12px_28px_rgba(0,0,0,0.3)]'

  return (
    <div ref={hostRef} className={`h-full ${containLayout ? 'glass-contain' : ''}`}>
      <div className={`${corners} ${staticGlass} ${className}`} style={style} {...rest}>
        {children}
      </div>
    </div>
  )
}

export function AdaptiveGlassTabs<T extends string>({
  options,
  value,
  onValueChange,
  highlightClassName = 'bg-white/20 dark:bg-white/18',
  className = '',
  priority = 100,
  ...aria
}: Omit<GlassTabsProps<T>, 'size' | 'orientation'> & { priority?: number }) {
  const id = useId()
  const hostRef = useRef<HTMLDivElement>(null)
  const { active: webglActive } = useGlassSlot(`tabs-${id}`, priority, hostRef, {
    weight: 1,
    alwaysInView: true,
  })

  return (
    <div ref={hostRef}>
      {webglActive ? (
        <DynamicGlassTabs<T>
          aria-label={aria['aria-label']}
          size="md"
          value={value}
          onValueChange={onValueChange}
          highlightClassName={highlightClassName}
          className={className}
          options={options}
        />
      ) : (
        <div
          role="radiogroup"
          aria-label={aria['aria-label']}
          className={`relative isolate inline-flex items-center gap-1 rounded-full ${className}`}
        >
          {options.map((o: GlassTabOption<T>) => {
            const selected = o.value === value
            return (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={o['aria-label']}
                onClick={() => onValueChange(o.value)}
                className={`relative inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 outline-none select-none focus-visible:ring-2 focus-visible:ring-white/60 [&_svg]:size-4 [&_svg]:shrink-0 ${
                  selected
                    ? 'bg-white/20 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {o.icon ? <span className="flex">{o.icon}</span> : null}
                {o.label !== undefined && o.label !== null && o.label !== '' ? (
                  <span>{o.label}</span>
                ) : null}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export interface AdaptiveFaqItem {
  id: string
  question: string
  answer: string
}

export function AdaptiveGlassAccordion({
  items,
  defaultOpenId,
  priority = 40,
}: {
  items: readonly AdaptiveFaqItem[]
  defaultOpenId: string
  priority?: number
}) {
  const id = useId()
  const hostRef = useRef<HTMLDivElement>(null)
  const { active: webglActive } = useGlassSlot(`accordion-${id}`, priority, hostRef, {
    weight: Math.min(items.length, 5),
  })

  return (
    <div ref={hostRef} className="glass-contain">
      {webglActive ? (
        <DynamicGlassAccordion items={items} defaultOpenId={defaultOpenId} />
      ) : (
        <div className="flex w-full flex-col gap-2">
          {items.map((item) => (
            <details
              key={item.id}
              open={item.id === defaultOpenId}
              className="group rounded-[18px] border border-white/20 bg-[#141417]/82 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-colors open:border-white/28 open:bg-white/[0.06]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15px] font-medium text-white outline-none select-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded-[18px] [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  aria-hidden
                  className="text-lg leading-none text-neutral-400 transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="px-5 pb-4 text-sm leading-relaxed text-neutral-300">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  )
}

export function IdleToasterHost() {
  const budget = useGlassBudget()
  if (!budget?.idleReady) return null
  return <DeferredGlassToaster side="top" align="end" aria-label="Status notifications" />
}
