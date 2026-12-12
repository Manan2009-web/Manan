import { SocialLinks } from '@/components/ui/SocialLinks'
import { siteConfig } from '@/data/site'

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 pt-10 pb-28 sm:px-8 sm:pb-28">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 text-xs text-neutral-300 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-neutral-200">{siteConfig.footer.personalLine}</p>
          <p className="font-mono text-neutral-300">{siteConfig.footer.copyright}</p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  )
}
