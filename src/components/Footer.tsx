import { motion } from "framer-motion"
import { Sun, ArrowUpRight, MessageSquare, Briefcase, Image } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { staggerContainer, staggerChild, viewportOnce } from "@/lib/motion-utils"
import { ParticleText } from "@/components/ParticleText"

const footerLinks = [
  { label: "Solutions", href: "#features" },
  { label: "Process", href: "#how-it-works" },
  { label: "Savings", href: "#stats" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Quote", href: "#cta" },
]

const socialLinks = [
  { icon: MessageSquare, href: "#", label: "Twitter" },
  { icon: Briefcase, href: "#", label: "LinkedIn" },
  { icon: Image, href: "#", label: "Instagram" },
]

export function Footer() {
  const scrollTo = (href: string) => {
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer
      className="relative pt-32 pb-16 overflow-hidden"
      style={{ backgroundColor: "var(--brand-dark)" }}
    >
      {/* Deep Atmospheric Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-brand-green/10 to-transparent blur-[120px] pointer-events-none opacity-50" />
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-brand-green/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-brand-amber/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container-xl section-padding relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Minimal Branding & Particle Interaction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-20 flex flex-col items-center"
          >
            <motion.button
              onClick={() => scrollTo("#")}
              className="flex items-center justify-center w-14 h-14 rounded-full bg-white/5 border border-white/10 mb-10 group hover:border-brand-amber/40 hover:bg-white/10 transition-all duration-700"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Sun className="w-6 h-6 text-brand-amber group-hover:rotate-180 transition-transform duration-1000 ease-in-out" />
            </motion.button>
            
            <ParticleText 
              text="SOLARIS" 
              className="text-5xl sm:text-6xl lg:text-8xl font-black text-white tracking-[0.25em] leading-none" 
            />
            
            <motion.p 
              className="mt-10 text-white/30 text-xs sm:text-sm font-light tracking-[0.4em] uppercase"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1.5 }}
            >
              The New Standard in Clean Luxury
            </motion.p>
          </motion.div>

          {/* Elegant Navigation */}
          <motion.nav
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-wrap justify-center gap-x-16 gap-y-8 mb-24"
          >
            {footerLinks.map((link) => (
              <motion.button
                key={link.label}
                variants={staggerChild}
                onClick={() => scrollTo(link.href)}
                className="text-white/50 hover:text-white transition-all duration-500 text-xs font-semibold tracking-[0.2em] uppercase group relative"
              >
                <span className="relative z-10">{link.label}</span>
                <span className="absolute -bottom-2 left-1/2 w-0 h-[1px] bg-brand-amber/60 transition-all duration-500 group-hover:w-full group-hover:left-0" />
              </motion.button>
            ))}
          </motion.nav>

          <Separator className="bg-white/5 mb-16" />

          {/* Footer Metadata */}
          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-10">
              <span className="text-[10px] text-white/20 tracking-[0.3em] uppercase">
                &copy; 2026 Solaris Systems
              </span>
              <div className="hidden sm:flex items-center gap-6">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      className="text-white/20 hover:text-white/60 transition-colors duration-500"
                      aria-label={social.label}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  )
                })}
              </div>
            </div>

            <div className="flex items-center gap-8 text-[10px] text-white/20 tracking-[0.2em] uppercase">
              <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
              <a href="#" className="hover:text-white/60 transition-colors">Legal</a>
              <button 
                onClick={() => scrollTo("#")}
                className="flex items-center gap-2 group hover:text-white/60 transition-colors"
              >
                Top <ArrowUpRight className="w-3 h-3 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Atmospheric Star Dust */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white/10 rounded-full"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
            }}
            animate={{
              opacity: [0.1, 0.4, 0.1],
              y: [0, -40, 0],
            }}
            transition={{
              duration: 8 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10,
            }}
          />
        ))}
      </div>
    </footer>
  )
}
