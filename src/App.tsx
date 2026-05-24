import { TooltipProvider } from "@/components/ui/tooltip"
import { ScrollProgress } from "@/components/ScrollProgress"
import { Navbar } from "@/components/Navbar"
import { HeroSection } from "@/components/HeroSection"
import { StatsSection } from "@/components/StatsSection"
import { FeaturesSection } from "@/components/FeaturesSection"
import { HowItWorksSection } from "@/components/HowItWorksSection"
import { TestimonialsSection } from "@/components/TestimonialsSection"
import { FaqSection } from "@/components/FaqSection"
import { CtaSection } from "@/components/CtaSection"
import { Footer } from "@/components/Footer"

export function App() {
  return (
    <TooltipProvider>
      <div className="min-h-screen antialiased">
        <ScrollProgress />
        <Navbar />
        <main>
          <HeroSection />
          <StatsSection />
          <FeaturesSection />
          <HowItWorksSection />
          <TestimonialsSection />
          <FaqSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </TooltipProvider>
  )
}

export default App
