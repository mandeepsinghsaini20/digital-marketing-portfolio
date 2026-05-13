"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Target, 
  Search, 
  TrendingUp, 
  DollarSign, 
  MessageCircle, 
  Lightbulb 
} from "lucide-react"

const reasons = [
  {
    icon: Target,
    title: "Result Driven Strategy",
    description: "Every campaign is designed with clear objectives and measurable KPIs to ensure tangible business outcomes.",
  },
  {
    icon: Search,
    title: "SEO Expertise",
    description: "Deep understanding of search algorithms and best practices to improve your organic visibility and rankings.",
  },
  {
    icon: TrendingUp,
    title: "Performance Focused",
    description: "Data-driven approach that continuously optimizes campaigns for maximum ROI and conversions.",
  },
  {
    icon: DollarSign,
    title: "Affordable Services",
    description: "Premium quality services at competitive prices, making professional marketing accessible to all businesses.",
  },
  {
    icon: MessageCircle,
    title: "Fast Communication",
    description: "Quick response times and transparent communication throughout our partnership.",
  },
  {
    icon: Lightbulb,
    title: "Modern Techniques",
    description: "Stay ahead with cutting-edge marketing strategies and the latest industry tools and technologies.",
  },
]

export function WhyChooseSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Why Choose Me
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            What Sets Me Apart
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Dedicated to delivering exceptional results through expertise, innovation, and commitment
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all cursor-default"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                <reason.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{reason.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
