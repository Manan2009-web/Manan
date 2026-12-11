import { siteConfig } from '@/data/site'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] px-5 pt-10 pb-28 sm:px-8 sm:pb-28">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-neutral-400">{siteConfig.footer.personalLine}</p>
        <p className="font-mono">{siteConfig.footer.copyright}</p>
      </div>
    </footer>
  )
}
