import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Sun, X } from "lucide-react"

const navLinks = [
  { label: "Solutions", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Savings", href: "#stats" },
  { label: "Reviews", href: "#testimonials" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <AnimatePresence>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-sm border-b border-brand-border"
            : "bg-transparent"
        }`}
      >
        <div className="container-xl section-padding">
          <nav className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center gap-2 group"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
            >
              <div
                className={`flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-300 ${
                  scrolled ? "bg-brand-green shadow-sm" : "bg-brand-amber"
                }`}
              >
                <Sun className="w-5 h-5 text-white group-hover:rotate-45 transition-transform duration-500" />
              </div>
              <span
                className={`text-xl font-bold transition-colors duration-300 ${
                  scrolled ? "text-foreground" : "text-white"
                }`}
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Solaris
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative text-sm font-medium transition-colors hover:text-brand-green cursor-pointer group ${
                    scrolled ? "text-foreground/80" : "text-white/90"
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-green rounded-full group-hover:w-full transition-all duration-300" />
                </button>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                onClick={() => handleNavClick("#cta")}
                className="bg-brand-green hover:bg-brand-green/90 text-white font-semibold px-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
              >
                Get Free Quote
              </Button>
            </div>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                className={`lg:hidden p-2 rounded-lg transition-colors ${
                  scrolled ? "text-foreground hover:bg-muted" : "text-white hover:bg-white/10"
                }`}
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-white p-0" showCloseButton={false}>
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between p-6 border-b border-brand-border">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-brand-green">
                        <Sun className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-lg font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                        Solaris
                      </span>
                    </div>
                    <button
                      onClick={() => setMobileOpen(false)}
                      className="p-1 rounded-lg hover:bg-muted text-muted-foreground"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-col gap-1 p-4 flex-1">
                    {navLinks.map((link) => (
                      <button
                        key={link.label}
                        onClick={() => handleNavClick(link.href)}
                        className="w-full text-left px-4 py-3 rounded-xl text-foreground/80 hover:text-brand-green hover:bg-brand-mint transition-colors font-medium text-sm"
                      >
                        {link.label}
                      </button>
                    ))}
                  </div>
                  <div className="p-4 border-t border-brand-border">
                    <Button
                      onClick={() => handleNavClick("#cta")}
                      className="w-full bg-brand-green hover:bg-brand-green/90 text-white font-semibold rounded-xl"
                    >
                      Get Free Quote
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </nav>
        </div>
      </motion.header>
    </AnimatePresence>
  )
}
