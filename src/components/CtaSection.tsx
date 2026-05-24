import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, ShieldCheck, Clock, BadgeDollarSign, CheckCircle2 } from "lucide-react"
import { fadeUp, viewportOnce } from "@/lib/motion-utils"

const CTA_BG =
  "https://images.pexels.com/photos/12243093/pexels-photo-12243093.jpeg?auto=compress&cs=tinysrgb&w=1920"

const trustBadges = [
  { icon: ShieldCheck, text: "25-Year Warranty" },
  { icon: Clock, text: "3-Week Install" },
  { icon: BadgeDollarSign, text: "$0 Down Available" },
]

export function CtaSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
    }
  }

  return (
    <section id="cta" className="relative py-24 lg:py-36 overflow-hidden">
      {/* Background with Ken Burns zoom */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1 }}
        whileInView={{ scale: 1.08 }}
        viewport={{ once: true }}
        transition={{ duration: 15, ease: "linear" }}
      >
        <img
          src={CTA_BG}
          alt="Modern eco-friendly home with solar panels"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/85 to-brand-dark/70" />
      </motion.div>

      {/* Decorative orbs */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20 blur-3xl animate-glow-pulse"
        style={{ backgroundColor: "var(--brand-green)" }}
      />
      <div
        className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-15 blur-3xl animate-glow-pulse"
        style={{ backgroundColor: "var(--brand-amber)", animationDelay: "1.5s" }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 container-xl section-padding">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0}
          className="max-w-2xl"
        >
          {/* Label */}
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-amber/20 border border-brand-amber/40 text-brand-amber text-sm font-semibold mb-6 backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
          >
            <div className="w-2 h-2 rounded-full bg-brand-amber animate-pulse" />
            Limited Slots This Month
          </motion.span>

          <motion.h2
            className="heading-display text-white text-4xl sm:text-5xl lg:text-6xl mb-6 text-balance"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.15}
          >
            Start Your Solar Journey{" "}
            <span className="text-brand-amber">Today</span>
          </motion.h2>

          <motion.p
            className="text-white/80 text-lg mb-10 leading-relaxed font-light"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.25}
          >
            Join 2,500+ households already saving with Solaris. Get your personalized quote — free, fast, and with zero obligation.
          </motion.p>

          {/* Form */}
          {!submitted ? (
            <motion.form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 mb-8 max-w-lg"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              custom={0.35}
            >
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="bg-white/10 border-white/30 text-white placeholder:text-white/50 backdrop-blur-md rounded-xl h-12 flex-1 focus-visible:ring-brand-green focus-visible:border-brand-green"
              />
              <Button
                type="submit"
                className="bg-brand-amber hover:bg-brand-amber/90 text-brand-dark font-bold px-7 h-12 rounded-xl shadow-lg hover:shadow-brand-amber/25 hover:shadow-2xl transition-all duration-300 group whitespace-nowrap"
              >
                Get My Free Quote
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="flex items-center gap-3 mb-8 px-6 py-4 rounded-xl bg-brand-green/20 border border-brand-green/40 backdrop-blur-md max-w-lg"
            >
              <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0" />
              <div>
                <p className="text-white font-semibold text-sm">You&apos;re on the list!</p>
                <p className="text-white/75 text-xs">A solar expert will reach out within 24 hours.</p>
              </div>
            </motion.div>
          )}

          {/* Trust badges */}
          <motion.div
            className="flex flex-wrap gap-5"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.45}
          >
            {trustBadges.map((badge) => {
              const Icon = badge.icon
              return (
                <div
                  key={badge.text}
                  className="flex items-center gap-2 text-white/80 text-sm"
                >
                  <Icon className="w-4 h-4 text-brand-green" />
                  <span>{badge.text}</span>
                </div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
