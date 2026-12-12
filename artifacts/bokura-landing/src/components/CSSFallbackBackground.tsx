export function CSSFallbackBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden arch-backdrop"
    >
      {/* Subtle architectural diagonal light beam */}
      <div
        className="absolute -top-40 -start-32 w-[78vw] max-w-[960px] h-[520px] rotate-[-14deg] blur-[90px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(56,189,248,0.16) 0%, rgba(56,189,248,0.04) 55%, transparent 100%)",
        }}
      />

      {/* Warm sovereign brass counter-glow */}
      <div
        className="absolute top-[18%] -end-32 w-[55vw] max-w-[680px] h-[440px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(212,168,83,0.14) 0%, rgba(212,168,83,0.03) 50%, transparent 75%)",
        }}
      />

      {/* Conic horizon aura */}
      <div className="absolute -top-[24%] left-[8%] right-[8%] h-[68vh] arch-horizon-glow" />

      {/* Crisp 64px architectural coordinate grid */}
      <div className="absolute inset-0 arch-grid" />

      {/* Precision SVG geometric horizon & crosshairs */}
      <svg
        className="absolute inset-0 w-full h-full opacity-50"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="bokura-ring-grad" cx="72%" cy="32%" r="48%">
            <stop offset="0%" stopColor="rgba(56,189,248,0.22)" />
            <stop offset="55%" stopColor="rgba(212,168,83,0.08)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0)" />
          </radialGradient>
        </defs>
        <circle
          cx="74%"
          cy="34%"
          r="340"
          fill="none"
          stroke="url(#bokura-ring-grad)"
          strokeWidth="1"
        />
        <circle
          cx="74%"
          cy="34%"
          r="510"
          fill="none"
          stroke="rgba(243,245,249,0.045)"
          strokeDasharray="4 8"
          strokeWidth="1"
        />
      </svg>

      {/* Top horizon hairline */}
      <div
        className="absolute top-0 inset-x-0 h-px opacity-75"
        style={{
          background:
            "linear-gradient(90deg, transparent 5%, rgba(56,189,248,0.38) 35%, rgba(212,168,83,0.28) 65%, transparent 95%)",
        }}
      />

      {/* Micro-grain overlay to keep dark gradients silky */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="bokura-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#bokura-grain)" />
      </svg>
    </div>
  );
}
