import { motion } from "framer-motion"
import { CalendarCheck, PenTool, Zap, ArrowRight } from "lucide-react"
import {
  fadeUp,
  staggerContainerSlow,
  drawLine,
  viewportOnce,
  springBounce,
} from "@/lib/motion-utils"

const steps = [
  {
    number: "01",
    icon: CalendarCheck,
    title: "Free Consultation",
    description:
      "Schedule a no-obligation call with our solar advisors. We assess your home's energy usage, roof condition, and savings potential.",
    detail: "Takes only 30 minutes",
    color: "text-brand-green",
    iconBg: "bg-brand-mint",
    glowColor: "bg-brand-green/10",
  },
  {
    number: "02",
    icon: PenTool,
    title: "Custom System Design",
    description:
      "Our engineers design a solar system tailored to your home's unique layout, energy goals, and local incentives — maximizing your ROI.",
    detail: "Ready in 48 hours",
    color: "text-amber-600",
    iconBg: "bg-amber-50",
    glowColor: "bg-amber-500/10",
  },
  {
    number: "03",
    icon: Zap,
    title: "Installation & Activation",
    description:
      "Our certified crew completes the full installation in 1–2 days. We handle permits, grid connection, and utility approvals end-to-end.",
    detail: "Go live in days",
    color: "text-blue-600",
    iconBg: "bg-blue-50",
    glowColor: "bg-blue-500/10",
  },
]

const stepVariant = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      ...springBounce,
      delay: i * 0.2,
    },
  }),
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, var(--brand-border) 1px, transparent 0)`,
        backgroundSize: "32px 32px",
        backgroundColor: "#F8FAF7",
      }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-transparent to-white/80 pointer-events-none" />

      {/* Decorative orbs */}
      <div className="absolute top-1/4 right-0 w-72 h-72 rounded-full bg-brand-green/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-56 h-56 rounded-full bg-brand-amber/5 blur-3xl pointer-events-none" />

      <div className="container-xl section-padding relative z-10">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-brand-mint text-brand-green text-sm font-semibold mb-4 tracking-wide">
            Simple Process
          </span>
          <h2 className="heading-section text-foreground text-3xl sm:text-4xl lg:text-5xl text-balance">
            Go solar in{" "}
            <span className="text-brand-green">3 easy steps</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-xl mx-auto">
            We make the transition to clean energy effortless from start to finish.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Animated connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-0.5 overflow-hidden">
            <motion.svg
              width="100%"
              height="2"
              viewBox="0 0 1000 2"
              preserveAspectRatio="none"
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <motion.line
                x1="0"
                y1="1"
                x2="1000"
                y2="1"
                stroke="url(#lineGrad)"
                strokeWidth="2"
                variants={drawLine}
              />
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--brand-green)" />
                  <stop offset="50%" stopColor="var(--brand-amber)" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
              </defs>
            </motion.svg>
          </div>

          <motion.div
            variants={staggerContainerSlow}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10"
          >
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={i}
                  variants={stepVariant}
                  custom={i}
                  className="relative flex flex-col items-center lg:items-start text-center lg:text-left group"
                >
                  {/* Step number + icon */}
                  <div className="relative mb-6">
                    {/* Glow behind icon */}
                    <div
                      className={`absolute inset-0 ${step.glowColor} rounded-2xl blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    />
                    <motion.div
                      className={`relative w-16 h-16 rounded-2xl ${step.iconBg} flex items-center justify-center shadow-sm`}
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    >
                      <Icon className={`w-7 h-7 ${step.color}`} />
                    </motion.div>
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white border-2 border-brand-border flex items-center justify-center shadow-sm">
                      <span
                        className="text-xs font-black text-muted-foreground"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {i + 1}
                      </span>
                    </div>
                  </div>

                  {/* Large step number watermark */}
                  <motion.div
                    className="text-8xl font-black leading-none mb-3 select-none"
                    style={{
                      fontFamily: "var(--font-heading)",
                      color: "transparent",
                      WebkitTextStroke: "2px var(--brand-border)",
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 0.6, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
                  >
                    {step.number}
                  </motion.div>

                  <h3
                    className="text-foreground text-xl font-bold mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Time badge */}
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-green">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                    {step.detail}
                  </div>

                  {/* Arrow between steps */}
                  {i < steps.length - 1 && (
                    <motion.div
                      className="hidden lg:block absolute top-8 -right-6 z-10"
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + i * 0.2 }}
                    >
                      <ArrowRight className="w-4 h-4 text-muted-foreground/40" />
                    </motion.div>
                  )}
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
