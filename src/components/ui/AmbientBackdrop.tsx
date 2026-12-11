/**
 * Real-DOM visual backdrop behind all clear-glass surfaces.
 * Uses only real DOM elements with radial/linear gradients and inline SVG
 * (no pseudo-elements or CSS filter blur) so Liquid Glass WebGL2 dom-snapshot
 * captures and refracts every shape cleanly. Strictly monochrome — no blue.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050506]"
    >
      {/* Top-center warm silver studio light */}
      <div
        className="absolute -top-[22vh] left-1/2 h-[78vh] w-[115vw] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse 65% 58% at 50% 28%, rgba(244, 244, 245, 0.14) 0%, rgba(180, 178, 172, 0.06) 44%, rgba(5, 5, 6, 0) 76%)',
        }}
      />

      {/* Left warm graphite wash */}
      <div
        className="absolute top-[24vh] -left-[18vw] h-[68vh] w-[72vw]"
        style={{
          background:
            'radial-gradient(circle at 42% 45%, rgba(228, 224, 216, 0.085) 0%, rgba(161, 161, 170, 0.03) 45%, rgba(5, 5, 6, 0) 72%)',
        }}
      />

      {/* Right platinum horizon wash */}
      <div
        className="absolute top-[52vh] -right-[16vw] h-[72vh] w-[74vw]"
        style={{
          background:
            'radial-gradient(circle at 55% 50%, rgba(255, 255, 255, 0.08) 0%, rgba(212, 212, 216, 0.025) 48%, rgba(5, 5, 6, 0) 74%)',
        }}
      />

      {/* Bottom ambient pool for the floating clear-glass dock */}
      <div
        className="absolute -bottom-[14vh] left-1/2 h-[42vh] w-[96vw] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 80%, rgba(244, 244, 245, 0.11) 0%, rgba(161, 161, 170, 0.035) 50%, rgba(5, 5, 6, 0) 76%)',
        }}
      />

      {/* Subtle architectural hairline grid rendered as real inline SVG */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.26]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="apple-glass-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M 72 0 L 0 0 0 72" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#apple-glass-grid)" />
      </svg>

      {/* Subtle film grain texture via inline SVG filter */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
        <filter id="studio-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#studio-grain)" />
      </svg>
    </div>
  )
}
