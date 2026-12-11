'use client'

import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'
import type { AdaptiveFaqItem } from './AdaptiveGlass'

export default function LiquidGlassFaq({
  items,
  defaultOpenId,
}: {
  items: readonly AdaptiveFaqItem[]
  defaultOpenId: string
}) {
  return (
    <GlassAccordion
      variant="tiles"
      tempo="quick"
      keepMounted
      defaultValue={[defaultOpenId]}
      className="w-full max-w-none"
    >
      {items.map((item) => (
        <GlassAccordionItem key={item.id} value={item.id}>
          <GlassAccordionTrigger>{item.question}</GlassAccordionTrigger>
          <GlassAccordionContent>{item.answer}</GlassAccordionContent>
        </GlassAccordionItem>
      ))}
    </GlassAccordion>
  )
}
