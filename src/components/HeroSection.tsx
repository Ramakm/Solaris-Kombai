import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star, ChevronDown } from "lucide-react"
import {
  wordRevealContainer,
  wordRevealChild,
  fadeUp,
  staggerContainer,
  staggerChild,
  viewportOnce,
} from "@/lib/motion-utils"

const HERO_IMG =
  "https://images.pexels.com/photos/9875684/pexels-photo-9875684.jpeg?auto=compress&cs=tinysrgb&w=1920"

const trustMetrics = [
  { value: "2,500+", label: "Homes Powered" },
  { value: "4.9★", label: "Average Rating" },
  { value: "25 yr", label: "Warranty Backed" },
  { value: "$0", label: "Down Payment Options" },
]

function SplitText({
  text,
  className,
}: {
  text: string
  className?: string
}) {
  const words = text.split(" ")
  return (
    <motion.span
      variants={wordRevealContainer}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordRevealChild}
          className="inline-block mr-[0.3em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  )
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Parallax background image */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src={HERO_IMG}
          alt="Aerial view of suburban neighborhood with solar panels on rooftops"
          className="w-full h-[120%] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-black/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/60 to-transparent" />
      </motion.div>

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Animated sun-ray burst */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
          animate={{ opacity: 0.08, scale: 1, rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="w-[700px] h-[700px]"
          style={{
            background:
              "conic-gradient(from 0deg, transparent, var(--brand-amber), transparent, var(--brand-green), transparent, var(--brand-amber), transparent)",
            borderRadius: "50%",
            filter: "blur(60px)",
          }}
        />
      </div>

      {/* Floating decorative orbs */}
      <div className="absolute top-20 right-[15%] w-72 h-72 rounded-full bg-brand-amber/10 blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute bottom-32 left-[10%] w-56 h-56 rounded-full bg-brand-green/10 blur-3xl animate-float-delayed pointer-events-none" />

      {/* Animated border rings */}
      <div className="absolute top-1/4 right-[8%] w-40 h-40 rounded-full border border-white/10 animate-spin-slow pointer-events-none hidden xl:block" />
      <div
        className="absolute top-1/4 right-[8%] w-32 h-32 rounded-full border border-brand-amber/15 animate-spin-slow pointer-events-none hidden xl:block"
        style={{ animationDirection: "reverse", animationDuration: "15s" }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 flex flex-col items-center text-center lg:items-start lg:text-left"
        style={{ y: textY, opacity }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-amber/20 border border-brand-amber/40 backdrop-blur-md mb-6"
        >
          <div className="w-2 h-2 rounded-full bg-brand-amber animate-pulse" />
          <span className="text-brand-amber text-sm font-semibold tracking-wide uppercase">
            #1 Rated Solar Installer
          </span>
        </motion.div>

        {/* Headline — word-by-word cinematic reveal */}
        <h1 className="heading-display text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mb-6 text-balance">
          <SplitText text="Power Your Home." />
          <br className="hidden sm:block" />
          <motion.span
            className="text-brand-amber relative inline-block"
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            Protect
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 200 8"
              fill="none"
            >
              <motion.path
                d="M1 5.5Q50 1 100 5T199 3"
                stroke="#F59E0B"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1.3, duration: 0.8, ease: "easeOut" }}
              />
            </svg>
          </motion.span>{" "}
          <SplitText text="the Planet." />
        </h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.8}
          className="text-white/90 text-lg sm:text-xl max-w-xl mb-10 leading-relaxed font-light"
        >
          Clean energy for eco-conscious homeowners — designed, installed, and
          maintained by solar experts with 15 years of experience.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1.0}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <Button
            size="lg"
            onClick={() => scrollToSection("#cta")}
            className="bg-brand-green hover:bg-brand-green/90 text-white font-semibold px-8 py-6 text-base rounded-xl shadow-lg hover:shadow-brand-green/25 hover:shadow-2xl transition-all duration-300 group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              Get Free Quote
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("#how-it-works")}
            className="border-white/30 text-white bg-white/10 backdrop-blur-md hover:bg-white/20 hover:border-white/50 font-medium px-8 py-6 text-base rounded-xl transition-all duration-300"
          >
            See How It Works
          </Button>
        </motion.div>

        {/* Star Rating Trust Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex items-center gap-2 mb-12"
        >
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3 + i * 0.08, type: "spring", stiffness: 200 }}
              >
                <Star className="w-4 h-4 fill-brand-amber text-brand-amber" />
              </motion.div>
            ))}
          </div>
          <span className="text-white/90 text-sm font-medium">
            4.9 from 800+ verified reviews
          </span>
        </motion.div>

        {/* Trust Metrics Strip — staggered */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl lg:max-w-3xl"
        >
          {trustMetrics.map((m) => (
            <motion.div
              key={m.label}
              variants={staggerChild}
              className="flex flex-col items-center lg:items-start px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 hover:border-white/30 transition-all duration-300 group cursor-default"
            >
              <span
                className="text-2xl font-bold text-white group-hover:text-brand-amber transition-colors"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {m.value}
              </span>
              <span className="text-white/80 text-xs mt-0.5">{m.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue — bouncing */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        onClick={() => scrollToSection("#stats")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/60 hover:text-white/90 transition-colors"
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.button>
    </section>
  )
}
