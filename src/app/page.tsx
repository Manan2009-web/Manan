import { AmbientBackdrop } from '@/components/ui/AmbientBackdrop'
import { FloatingDock } from '@/components/ui/FloatingDock'
import { TopMark } from '@/components/ui/TopMark'
import { ContactSection } from '@/components/sections/ContactSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { FaqSection } from '@/components/sections/FaqSection'
import { Footer } from '@/components/sections/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { TechMarquee } from '@/components/sections/TechMarquee'
import { WorkSection } from '@/components/sections/WorkSection'
import { contactBackground } from '@/data/site'

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <AmbientBackdrop />
      <TopMark />

      <main>
        <HeroSection />
        <TechMarquee />
        <WorkSection />
        <ExperienceSection />
        <ServicesSection />
        <FaqSection />
      </main>

      <div className="relative overflow-hidden bg-[#08080c]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <picture className="block h-full w-full">
            <source srcSet={contactBackground.avif} type="image/avif" />
            <source srcSet={contactBackground.webp} type="image/webp" />
            <img
              src={contactBackground.fallback}
              alt=""
              width={contactBackground.width}
              height={contactBackground.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-bottom"
            />
          </picture>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #08080c 0%, rgba(8,8,12,0.84) 24%, rgba(8,8,12,0.52) 56%, rgba(8,8,12,0.38) 100%)',
            }}
          />
        </div>

        <div className="relative z-10">
          <ContactSection />
          <Footer />
        </div>
      </div>

      <FloatingDock />
    </div>
  )
}
