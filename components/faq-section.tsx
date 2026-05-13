"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What digital marketing services do you offer?",
    answer: "I offer comprehensive digital marketing services including SEO (On-Page, Off-Page, Technical), Performance Marketing (Google Ads, Meta Ads), Online Reputation Management, and various freelancing services like website promotion, social media marketing, and marketing strategy consultation.",
  },
  {
    question: "How long does it take to see SEO results?",
    answer: "SEO is a long-term strategy. Typically, you can expect to see initial improvements within 3-6 months, with more significant results appearing after 6-12 months. The timeline depends on factors like your website's current state, competition, and the keywords you're targeting.",
  },
  {
    question: "What is your pricing structure?",
    answer: "My pricing varies based on the scope and complexity of the project. I offer flexible packages for different budgets - from one-time consultations to ongoing monthly retainers. Contact me for a customized quote based on your specific needs and goals.",
  },
  {
    question: "Do you work with businesses of all sizes?",
    answer: "Yes! I work with businesses of all sizes, from startups and small businesses to established enterprises. Each client receives personalized strategies tailored to their unique goals, budget, and market position.",
  },
  {
    question: "How do you measure campaign success?",
    answer: "I track various KPIs depending on your goals, including organic traffic, keyword rankings, conversion rates, ROI, lead quality, cost per acquisition, and engagement metrics. You'll receive regular reports with transparent data and actionable insights.",
  },
  {
    question: "What makes your approach different?",
    answer: "I combine data-driven strategies with creative thinking. Unlike agencies that use cookie-cutter approaches, I develop customized strategies for each client. My focus is on delivering measurable results, maintaining transparent communication, and building long-term partnerships.",
  },
  {
    question: "Do you offer consultation services?",
    answer: "Absolutely! I offer both one-time consultation sessions and ongoing advisory services. Whether you need a comprehensive marketing audit, strategy development, or guidance on specific campaigns, I'm here to help.",
  },
  {
    question: "How can I get started working with you?",
    answer: "Getting started is easy! Simply fill out the contact form below or reach out via email or WhatsApp. We'll schedule a free discovery call to discuss your goals, challenges, and how I can help you achieve success.",
  },
]

export function FAQSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="faq" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Got questions? I&apos;ve got answers. Here are some common questions about my services.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.3, delay: 0.1 * index }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border border-border rounded-xl px-6 bg-card/50 data-[state=open]:border-primary/50 transition-colors"
                >
                  <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
