import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { MessageCircle, Sparkles } from "lucide-react"
import { fadeLeft, fadeRight, viewportOnce } from "@/lib/motion-utils"

const faqs = [
  {
    question: "How much can I save on my electricity bill?",
    answer:
      "Most Solaris customers save between 60–100% on their monthly electricity bills. The exact savings depend on your current usage, roof orientation, local utility rates, and the size of the system we design for your home. Our free consultation includes a detailed savings projection based on your actual data.",
  },
  {
    question: "How long does the installation take?",
    answer:
      "A typical residential installation takes 1–2 days for our certified crew to complete. The full process from consultation to activation (including permitting and utility approval) usually takes 3–6 weeks. We handle all paperwork and coordination on your behalf.",
  },
  {
    question: "What does the 25-year warranty cover?",
    answer:
      "Our comprehensive warranty covers panel performance (guaranteed to produce at least 80% of rated output), inverter parts and labor, and our workmanship for the full 25 years. If anything goes wrong, we'll fix or replace it at no cost to you.",
  },
  {
    question: "Do I qualify for the 30% federal tax credit?",
    answer:
      "Most homeowners who install solar in 2024–2032 qualify for the 30% Federal Solar Investment Tax Credit (ITC) under the Inflation Reduction Act. This means you get back 30% of the total system cost as a credit on your federal income taxes. Our advisors will confirm your eligibility during consultation.",
  },
  {
    question: "What happens during a power outage?",
    answer:
      "Standard grid-tied solar systems power down during an outage to protect utility workers. However, if you add battery storage (like our Solaris PowerBank), you'll have backup power to keep critical appliances running. We'll help you choose the right configuration for your needs.",
  },
  {
    question: "Is my roof suitable for solar panels?",
    answer:
      "Most roofs are suitable for solar. South, west, or east-facing roofs with minimal shading work best. Our team conducts a thorough site assessment — including satellite imaging and shading analysis — to determine the optimal panel placement for your specific home.",
  },
]

const accordionItemVariant = {
  hidden: { opacity: 0, x: 20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 18,
      delay: 0.1 + i * 0.08,
    },
  }),
}

export function FaqSection() {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-brand-green/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-64 h-64 rounded-full bg-brand-amber/5 blur-3xl pointer-events-none" />

      <div className="container-xl section-padding relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left — Header + CTA */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0}
            className="lg:col-span-2 flex flex-col justify-start"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-brand-mint text-brand-green text-sm font-semibold mb-4 tracking-wide w-fit">
              FAQ
            </span>
            <h2 className="heading-section text-foreground text-3xl sm:text-4xl text-balance mb-5">
              Frequently asked{" "}
              <span className="text-brand-green">questions</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Have more questions? Our solar experts are here to help. No jargon, no pressure — just honest answers.
            </p>

            {/* Decorative card */}
            <motion.div
              className="hidden lg:flex flex-col p-6 rounded-2xl bg-brand-mint/50 border border-brand-border mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, type: "spring", stiffness: 80 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-brand-amber" />
                <span
                  className="text-sm font-semibold text-foreground"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Still unsure?
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Book a free 15-minute call with our team. We&apos;ll answer everything — zero pressure guaranteed.
              </p>
              <Button
                variant="outline"
                className="w-fit border-brand-green text-brand-green hover:bg-brand-mint gap-2 rounded-xl font-semibold"
                onClick={() =>
                  document.querySelector("#cta")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <MessageCircle className="w-4 h-4" />
                Talk to an Advisor
              </Button>
            </motion.div>
          </motion.div>

          {/* Right — Accordion with staggered items */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.1}
            className="lg:col-span-3"
          >
            <Accordion className="w-full space-y-3">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  variants={accordionItemVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  custom={i}
                >
                  <AccordionItem
                    value={`item-${i}`}
                    className="border border-brand-border rounded-2xl px-6 bg-background hover:border-brand-green/40 transition-colors data-[state=open]:border-brand-green/50 data-[state=open]:bg-brand-mint/40"
                  >
                    <AccordionTrigger
                      className="text-left font-semibold text-foreground hover:text-brand-green hover:no-underline py-5 text-sm lg:text-base"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-5 text-sm">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
