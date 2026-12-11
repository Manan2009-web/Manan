import { MaskReveal } from '@/components/ui/MotionPrimitives'
import { experienceConfig } from '@/data/experience'

export function ExperienceSection() {
  return (
    <section id="experience" className="section-perf scroll-mt-10 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <MaskReveal>
          <p className="font-mono text-xs tracking-[0.16em] text-neutral-400 uppercase">
            {experienceConfig.eyebrow}
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            {experienceConfig.heading}
          </h2>
        </MaskReveal>

        <ol className="relative mt-12 ml-2.5 border-l border-white/15 pl-7 sm:ml-3 sm:pl-10">
          {experienceConfig.items.map((item, idx) => (
            <li
              key={item.id}
              className={idx === experienceConfig.items.length - 1 ? 'relative' : 'relative pb-11'}
            >
              <span
                aria-hidden
                className={`absolute top-1.5 -left-[33px] size-2.5 rounded-full border sm:-left-[45px] ${
                  idx === 0
                    ? 'border-white bg-white'
                    : 'border-white/45 bg-[#050506]'
                }`}
              />

              <MaskReveal>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-white">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-neutral-300">
                      {item.organization}
                    </p>
                  </div>

                  <p className="font-mono text-xs text-neutral-500">
                    {item.period} · {item.location}
                  </p>
                </div>

                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
                  {item.description}
                </p>
              </MaskReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
