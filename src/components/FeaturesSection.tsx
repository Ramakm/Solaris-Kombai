import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Zap, ShieldCheck, BadgeDollarSign, MonitorSmartphone, Wrench } from "lucide-react"
import {
  staggerContainer,
  staggerChildScale,
  fadeUp,
  viewportOnce,
} from "@/lib/motion-utils"
import { SectionDivider } from "@/components/SectionDivider"

const PANEL_IMG =
  "https://images.pexels.com/photos/8853504/pexels-photo-8853504.jpeg?auto=compress&cs=tinysrgb&w=800"
const HOME_IMG =
  "https://images.pexels.com/photos/12243093/pexels-photo-12243093.jpeg?auto=compress&cs=tinysrgb&w=800"

export function FeaturesSection() {
  return (
    <>
      <section
        id="features"
        className="py-20 lg:py-28 relative overflow-hidden"
        style={{ backgroundColor: "var(--brand-dark)" }}
      >
        {/* Floating orbs */}
        <div className="absolute top-20 left-[10%] w-80 h-80 rounded-full bg-brand-green/8 blur-3xl animate-float pointer-events-none" />
        <div className="absolute bottom-20 right-[5%] w-64 h-64 rounded-full bg-brand-amber/8 blur-3xl animate-float-delayed pointer-events-none" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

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
            <span className="inline-block px-4 py-1 rounded-full bg-white/10 text-brand-amber text-sm font-semibold mb-4 tracking-wide border border-brand-amber/30">
              Why Solaris
            </span>
            <h2 className="heading-section text-white text-3xl sm:text-4xl lg:text-5xl text-balance">
              Everything you need for{" "}
              <span className="text-brand-amber">solar success</span>
            </h2>
            <p className="text-white/70 text-lg mt-4 max-w-2xl mx-auto">
              From premium hardware to lifetime support, we cover every aspect of your clean energy transition.
            </p>
          </motion.div>

          {/* Bento Grid — staggered scale reveals */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {/* Large tile 1 — image + feature */}
            <motion.div
              variants={staggerChildScale}
              className="md:col-span-2 lg:col-span-2 relative rounded-3xl overflow-hidden min-h-72 group"
            >
              <img
                src={PANEL_IMG}
                alt="Certified solar installation technician on rooftop"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-amber/20 border border-brand-amber/40 flex items-center justify-center backdrop-blur-sm">
                    <Wrench className="w-4 h-4 text-brand-amber" />
                  </div>
                  <Badge className="bg-brand-amber/20 text-brand-amber border-brand-amber/30 hover:bg-brand-amber/30">
                    Certified Installers
                  </Badge>
                </div>
                <h3
                  className="text-white text-2xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Expert Professional Installation
                </h3>
                <p className="text-white/80 text-sm leading-relaxed max-w-md">
                  Every system is installed by NABCEP-certified technicians using best-in-class safety protocols.
                </p>
              </div>
            </motion.div>

            {/* Tile — Monocrystalline Panels */}
            <motion.div
              variants={staggerChildScale}
              className="rounded-3xl p-7 flex flex-col justify-between border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-500 min-h-56 group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-green/20 border border-brand-green/30 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                <Zap className="w-5 h-5 text-brand-green" />
              </div>
              <div>
                <h3
                  className="text-white text-xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Premium Monocrystalline Panels
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Industry-leading 22%+ efficiency panels from top-tier manufacturers with tested durability.
                </p>
              </div>
              <div className="mt-4 flex gap-2 flex-wrap">
                {["22%+ Efficiency", "Anti-reflective", "IP68 Rated"].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-brand-green/15 text-brand-green border border-brand-green/25"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Tile — Tax Credit */}
            <motion.div
              variants={staggerChildScale}
              className="rounded-3xl p-7 flex flex-col justify-between border border-brand-amber/20 bg-brand-amber/5 hover:bg-brand-amber/10 transition-all duration-500 group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-amber/20 border border-brand-amber/30 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
                <BadgeDollarSign className="w-5 h-5 text-brand-amber" />
              </div>
              <div>
                <motion.div
                  className="text-5xl font-black text-brand-amber mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 100, damping: 10, delay: 0.3 }}
                >
                  30%
                </motion.div>
                <h3
                  className="text-white text-xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Federal Tax Credit
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Maximize your savings with the IRA Federal Solar Investment Tax Credit on qualifying systems.
                </p>
              </div>
            </motion.div>

            {/* Tile — Smart Monitoring */}
            <motion.div
              variants={staggerChildScale}
              className="rounded-3xl p-7 flex flex-col justify-between border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-500 group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                <MonitorSmartphone className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3
                  className="text-white text-xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  24/7 Smart Energy Monitoring
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Track production, consumption, and savings in real-time via our mobile app. Get instant alerts.
                </p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {[
                  { label: "Uptime", value: "99.9%" },
                  { label: "App Rating", value: "4.8★" },
                ].map((s) => (
                  <div key={s.label} className="rounded-xl bg-white/10 p-3 border border-white/5">
                    <div
                      className="text-white font-bold text-lg"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {s.value}
                    </div>
                    <div className="text-white/60 text-xs">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Large tile 2 — image + Warranty */}
            <motion.div
              variants={staggerChildScale}
              className="relative rounded-3xl overflow-hidden min-h-64 group"
            >
              <img
                src={HOME_IMG}
                alt="Modern home with solar panels surrounded by lush greenery"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
                    <ShieldCheck className="w-4 h-4 text-white" />
                  </div>
                </div>
                <h3
                  className="text-white text-xl font-bold mb-1"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  25-Year Performance Warranty
                </h3>
                <p className="text-white/80 text-sm">
                  We back every installation with an industry-leading warranty covering panels, inverters &amp; workmanship.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
      {/* Wave divider into HowItWorks (light) */}
      <SectionDivider fill="#F8FAF7" />
    </>
  )
}
