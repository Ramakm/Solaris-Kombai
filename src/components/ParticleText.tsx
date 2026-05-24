import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface ParticleTextProps {
  text: string
  className?: string
}

/**
 * A luxury text component where characters scatter into particles on hover
 * and gracefully reassemble on leave.
 */
export function ParticleText({ text, className = "" }: ParticleTextProps) {
  const [isHovered, setIsHovered] = useState(false)

  // Split text into individual characters
  const characters = useMemo(() => text.split(""), [text])

  // Pre-calculate random scatter targets for stability during hover
  const scatterOffsets = useMemo(() => {
    return characters.map(() => ({
      x: (Math.random() - 0.5) * 120,
      y: (Math.random() - 0.5) * 80,
      rotate: (Math.random() - 0.5) * 90,
      scale: 0.5 + Math.random() * 0.5,
      blur: 2 + Math.random() * 4,
    }))
  }, [characters])

  return (
    <motion.div
      className={`relative inline-flex items-center cursor-default select-none ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ fontFamily: "var(--font-heading)" }}
    >
      {characters.map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          animate={
            isHovered
              ? {
                  x: scatterOffsets[i].x,
                  y: scatterOffsets[i].y,
                  rotate: scatterOffsets[i].rotate,
                  scale: scatterOffsets[i].scale,
                  opacity: 0.4,
                  filter: `blur(${scatterOffsets[i].blur}px)`,
                }
              : {
                  x: 0,
                  y: 0,
                  rotate: 0,
                  scale: 1,
                  opacity: 1,
                  filter: "blur(0px)",
                }
          }
          transition={{
            type: "spring",
            stiffness: isHovered ? 30 : 180,
            damping: isHovered ? 25 : 18,
            mass: 1,
            // Stagger slightly for a more organic feel
            delay: isHovered ? Math.random() * 0.1 : 0,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}

      {/* Atmospheric Glow Particles */}
      <AnimatePresence>
        {isHovered && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={`glow-${i}`}
                className="absolute rounded-full"
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 0.6, 0],
                  scale: [0, 1.5, 0],
                  x: (Math.random() - 0.5) * 200,
                  y: (Math.random() - 0.5) * 150,
                }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{
                  duration: 2.5 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: "easeInOut",
                }}
                style={{
                  width: Math.random() * 6 + 2 + "px",
                  height: Math.random() * 6 + 2 + "px",
                  backgroundColor: i % 2 === 0 ? "var(--brand-green)" : "var(--brand-amber)",
                  filter: "blur(2px)",
                  boxShadow: `0 0 10px ${i % 2 === 0 ? "var(--brand-green)" : "var(--brand-amber)"}`,
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
