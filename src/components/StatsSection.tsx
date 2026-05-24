import { useEffect, useRef, useState, useCallback } from "react"
import { motion, useInView, useSpring, useTransform } from "framer-motion"
import { Home, Leaf, Award, Star } from "lucide-react"
import {
  staggerContainer,
  staggerChildScale,
  fadeUp,
  calcTilt,
  viewportOnce,
} from "@/lib/motion-utils"
import { SectionDivider } from "@/components/SectionDivider"

const stats = [
  {
    icon: Home,
    value: 2500,
    suffix: "+",
    label: "Homes Powered",
    description: "Residential solar systems successfully installed across the region",
    color: "text-brand-green",
    bg: "bg-brand-mint",
    borderHover: "hover:border-brand-green/40",
  },
  {
    icon: Leaf,
    value: 12000,
    suffix: "+",
    label: "Tons CO₂ Saved",
    description: "Annual carbon emissions avoided by our solar installations",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    borderHover: "hover:border-emerald-400/40",
  },
  {
    icon: Award,
    value: 15,
    suffix: " Years",
    label: "Solar Experience",
    description: "Serving eco-conscious homeowners with premium solar expertise",
    color: "text-amber-600",
    bg: "bg-amber-50",
    borderHover: "hover:border-amber-400/40",
  },
  {
    icon: Star,
    value: 4.9,
    suffix: " / 5",
    label: "Customer Rating",
    description: "Consistently top-rated by verified homeowners on Google & Yelp",
    color: "text-orange-500",
    bg: "bg-orange-50",
    borderHover: "hover:border-orange-400/40",
  },
]

/** Spring-animated counter with overshoot */
function SpringCounter({
  value,
  suffix,
  isDecimal,
}: {
  value: number
  suffix: string
  isDecimal?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  const spring = useSpring(0, { stiffness: 50, damping: 20 })
  const display = useTransform(spring, (v) =>
    isDecimal ? v.toFixed(1) : Math.floor(v).toLocaleString()
  )

  useEffect(() => {
    if (inView) spring.set(value)
  }, [inView, value, spring])

  return (
    <div ref={ref} className="flex items-baseline">
      <motion.span>{display}</motion.span>
      <span>{suffix}</span>
    </div>
  )
}

/** 3D tilt card wrapper */
function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })

  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    setTilt(calcTilt(e, 6))
  }, [])

  const handleLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }, [])

  return (
    <motion.div
      className={className}
      style={{ perspective: 800 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        animate={tilt}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

export function StatsSection() {
  return (
    <>
      <section id="stats" className="py-20 lg:py-28 bg-white relative overflow-hidden">
        {/* Decorative */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-green/5 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-brand-amber/5 blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="container-xl section-padding relative z-10">
          {/* Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0}
            className="text-center mb-14"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-brand-mint text-brand-green text-sm font-semibold mb-4 tracking-wide">
              Our Impact
            </span>
            <h2 className="heading-section text-foreground text-3xl sm:text-4xl lg:text-5xl text-balance">
              Real results for real{" "}
              <span className="text-brand-green">homeowners</span>
            </h2>
          </motion.div>

          {/* Stats Grid — staggered with 3D tilt */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <motion.div key={stat.label} variants={staggerChildScale}>
                  <TiltCard>
                    <div
                      className={`group relative flex flex-col p-8 rounded-2xl border border-brand-border bg-white hover:shadow-xl transition-all duration-500 overflow-hidden ${stat.borderHover}`}
                    >
                      {/* Top accent line */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-green to-brand-amber rounded-t-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                      {/* Bg glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-brand-green/5 to-brand-amber/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div
                        className={`relative w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500`}
                      >
                        <Icon className={`w-6 h-6 ${stat.color}`} />
                      </div>

                      <div
                        className="relative text-4xl lg:text-5xl font-bold text-foreground mb-1"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        <SpringCounter
                          value={stat.value}
                          suffix={stat.suffix}
                          isDecimal={stat.value < 10}
                        />
                      </div>
                      <div className="relative text-brand-green font-semibold mb-3 text-base">
                        {stat.label}
                      </div>
                      <p className="relative text-muted-foreground text-sm leading-relaxed">
                        {stat.description}
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>
      {/* Wave divider into dark Features section */}
      <SectionDivider fill="var(--brand-dark)" />
    </>
  )
}
