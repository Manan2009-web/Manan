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
        <ContactSection />
      </main>

      <Footer />
      <FloatingDock />
    </div>
  )
}
