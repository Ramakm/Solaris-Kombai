import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import {
  fadeUp,
  fadeLeft,
  fadeRight,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion-utils"

const FAMILY_IMG =
  "https://images.pexels.com/photos/16933979/pexels-photo-16933979.jpeg?auto=compress&cs=tinysrgb&w=400"

const featuredTestimonial = {
  quote:
    "Switching to Solaris was the best home improvement decision we've ever made. Our electricity bill dropped by 90% in the first month, and the team handled everything from permits to activation. We couldn't be happier — and the planet thanks us too!",
  author: "Sarah & James Mitchell",
  role: "Homeowners, Austin TX",
  savings: "$2,400/year saved",
  photo: FAMILY_IMG,
}

const testimonials = [
  {
    quote:
      "The installation crew was professional, clean, and done in a single day. The app monitoring is fantastic — I check my solar production every morning with my coffee.",
    author: "David Chen",
    role: "Homeowner, Denver CO",
    rating: 5,
    photo: `https://i.pravatar.cc/80?u=davidchen`,
  },
  {
    quote:
      "From consultation to activation in under 3 weeks. The team was transparent about costs, helped me maximize the tax credit, and the system has exceeded their production estimates.",
    author: "Maria Rodriguez",
    role: "Homeowner, Phoenix AZ",
    rating: 5,
    photo: `https://i.pravatar.cc/80?u=mariarodriguez`,
  },
  {
    quote:
      "I was skeptical at first, but Solaris made the entire process painless. My home is now net-zero and I'm actually selling power back to the grid. Incredible ROI.",
    author: "Tom O'Brien",
    role: "Homeowner, San Diego CA",
    rating: 5,
    photo: `https://i.pravatar.cc/80?u=tomobrien`,
  },
]

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(count)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-brand-amber text-brand-amber" />
      ))}
    </div>
  )
}

const cardSlide: import("framer-motion").Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 80,
      damping: 18,
      delay: 0.2 + i * 0.12,
    },
  }),
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-brand-mint relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-brand-green/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-brand-amber/5 blur-3xl pointer-events-none" />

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
          <span className="inline-block px-4 py-1 rounded-full bg-white text-brand-green text-sm font-semibold mb-4 tracking-wide border border-brand-border">
            Customer Stories
          </span>
          <h2 className="heading-section text-foreground text-3xl sm:text-4xl lg:text-5xl text-balance">
            What our customers{" "}
            <span className="text-brand-green">are saying</span>
          </h2>
        </motion.div>

        {/* Featured Testimonial — slide in from left/right */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.1}
          className="relative mb-10 rounded-3xl overflow-hidden bg-white border border-brand-border shadow-sm hover:shadow-lg transition-shadow duration-500"
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 min-h-64">
            {/* Image */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              custom={0.2}
              className="lg:col-span-2 relative min-h-56 lg:min-h-0 overflow-hidden"
            >
              <img
                src={FAMILY_IMG}
                alt="Happy family — Solaris customers Sarah and James Mitchell"
                className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-dark/20 lg:to-brand-dark/40" />
              <motion.div
                className="absolute bottom-4 left-4 px-4 py-2 rounded-xl bg-brand-green text-white text-sm font-bold shadow-lg"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring" }}
              >
                {featuredTestimonial.savings}
              </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              custom={0.3}
              className="lg:col-span-3 flex flex-col justify-center p-8 lg:p-12"
            >
              <Quote className="w-10 h-10 text-brand-green/20 mb-4" />
              <StarRating />
              <blockquote className="text-foreground text-lg leading-relaxed mt-4 mb-6 font-light italic">
                &ldquo;{featuredTestimonial.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-brand-mint border-2 border-brand-green/30">
                  <img
                    src={featuredTestimonial.photo}
                    alt={featuredTestimonial.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div
                    className="font-bold text-foreground text-sm"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {featuredTestimonial.author}
                  </div>
                  <div className="text-muted-foreground text-xs">{featuredTestimonial.role}</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Supporting Testimonials — staggered cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={cardSlide} custom={i}>
              <Card className="bg-white border-brand-border hover:shadow-lg hover:-translate-y-2 transition-all duration-500 rounded-2xl h-full group">
                <CardContent className="p-6 flex flex-col gap-4 h-full">
                  <StarRating count={t.rating} />
                  <blockquote className="text-foreground/80 text-sm leading-relaxed italic flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="flex items-center gap-3 mt-auto pt-2 border-t border-brand-border">
                    <img
                      src={t.photo}
                      alt={t.author}
                      className="w-9 h-9 rounded-full object-cover border border-brand-border group-hover:border-brand-green/40 transition-colors"
                    />
                    <div>
                      <div
                        className="font-semibold text-foreground text-xs"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {t.author}
                      </div>
                      <div className="text-muted-foreground text-xs">{t.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
