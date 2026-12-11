import Image from 'next/image'

/**
 * Static pre-rendered visual backdrop behind glass surfaces.
 * Uses a single AVIF/WebP image + static radial glow — zero CSS filters,
 * zero mix-blend-mode, zero animations, and cached by browser & CDN.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050506]"
    >
      <Image
        src="/backdrop-mesh.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-95"
      />
    </div>
  )
}
