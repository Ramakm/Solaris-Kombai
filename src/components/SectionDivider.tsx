interface SectionDividerProps {
  /** Fill color of the wave — use CSS variable or hex */
  fill?: string
  /** Flip vertically for bottom-of-section placement */
  flip?: boolean
  /** Wave shape variant */
  variant?: "wave" | "slope" | "curve"
  className?: string
}

export function SectionDivider({
  fill = "var(--background)",
  flip = false,
  variant = "wave",
  className = "",
}: SectionDividerProps) {
  const transform = flip ? "rotate(180deg)" : undefined

  const paths: Record<string, string> = {
    wave: "M0,64 C320,120 640,0 960,64 C1280,128 1440,32 1440,32 L1440,0 L0,0 Z",
    slope: "M0,96 L1440,0 L1440,0 L0,0 Z",
    curve: "M0,64 Q720,140 1440,64 L1440,0 L0,0 Z",
  }

  return (
    <div
      className={`relative w-full overflow-hidden leading-none pointer-events-none ${className}`}
      style={{ transform, marginTop: flip ? undefined : "-1px", marginBottom: flip ? "-1px" : undefined }}
    >
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="w-full h-16 sm:h-20 lg:h-28"
      >
        <path d={paths[variant]} fill={fill} />
      </svg>
    </div>
  )
}
