"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Target, TrendingUp, Award, Users, Rocket, Shield } from "lucide-react"

const experiences = [
  {
    icon: Target,
    title: "Strategic Planner",
    description: "Crafting data-driven marketing strategies that align with business goals",
  },
  {
    icon: TrendingUp,
    title: "Growth Specialist",
    description: "Scaling businesses through optimized digital marketing campaigns",
  },
  {
    icon: Award,
    title: "Results Focused",
    description: "Committed to delivering measurable ROI and tangible outcomes",
  },
]

const highlights = [
  { icon: Users, label: "Client Retention", value: "95%" },
  { icon: Rocket, label: "Leads Generated", value: "10K+" },
  { icon: Shield, label: "Success Rate", value: "98%" },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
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
            About Me
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Driving Digital Success
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            With years of experience in digital marketing, I help businesses achieve their goals
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - About text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I&apos;m <span className="text-foreground font-semibold">Mandeep Singh</span>, a passionate digital marketing expert 
                specializing in SEO, performance marketing, online reputation management, and freelancing solutions.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                With a deep understanding of the digital landscape, I help businesses improve their online visibility, 
                generate quality leads, and achieve sustainable growth. My approach combines creative thinking with 
                data-driven strategies to deliver exceptional results.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From startups to established brands, I&apos;ve worked with diverse clients across industries, 
                helping them navigate the complexities of digital marketing and achieve their business objectives.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center p-4 rounded-xl bg-card border border-border"
                >
                  <item.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{item.value}</div>
                  <div className="text-xs text-muted-foreground">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side - Experience cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-4"
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all cursor-default group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <exp.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{exp.title}</h3>
                  <p className="text-muted-foreground">{exp.description}</p>
                </div>
              </motion.div>
            ))}

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="p-6 rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30"
            >
              <p className="text-foreground font-medium mb-2">Ready to grow your business?</p>
              <p className="text-sm text-muted-foreground">
                Let&apos;s discuss how I can help you achieve your marketing goals.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
