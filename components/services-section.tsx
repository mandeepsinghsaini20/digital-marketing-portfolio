"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { 
  Search, 
  BarChart3, 
  Shield, 
  Briefcase,
  FileSearch,
  Link2,
  Globe,
  MapPin,
  FileText,
  Settings,
  Target,
  MousePointerClick,
  TrendingUp,
  RefreshCcw,
  Users,
  Star,
  MessageSquare,
  Eye,
  UserCheck,
  Share2,
  Megaphone,
  PieChart,
  Zap,
  LineChart,
  ChevronDown,
  ChevronUp
} from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    id: "seo",
    icon: Search,
    title: "SEO Services",
    description: "Boost your organic visibility and rank higher on search engines",
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/30",
    items: [
      { icon: FileSearch, name: "On-Page SEO", desc: "Optimize content, meta tags, and structure" },
      { icon: Link2, name: "Off-Page SEO", desc: "Build quality backlinks and authority" },
      { icon: Settings, name: "Technical SEO", desc: "Site speed, crawlability, and indexing" },
      { icon: Target, name: "Keyword Research", desc: "Find high-value keywords for your niche" },
      { icon: FileText, name: "SEO Audit", desc: "Comprehensive site analysis and recommendations" },
      { icon: Eye, name: "Competitor Analysis", desc: "Understand and outperform competitors" },
      { icon: Globe, name: "Google Search Console", desc: "Setup, monitoring, and optimization" },
      { icon: MapPin, name: "Local SEO", desc: "Dominate local search results" },
      { icon: Link2, name: "Link Building", desc: "Strategic outreach and link acquisition" },
      { icon: FileSearch, name: "Content Optimization", desc: "SEO-friendly content that converts" },
    ],
  },
  {
    id: "performance",
    icon: BarChart3,
    title: "Performance Marketing",
    description: "Data-driven campaigns that maximize your ROI",
    color: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/30",
    items: [
      { icon: Target, name: "Meta Ads", desc: "Facebook & Instagram advertising" },
      { icon: Users, name: "Facebook Ads", desc: "Targeted campaigns for engagement" },
      { icon: Share2, name: "Instagram Ads", desc: "Visual ads that capture attention" },
      { icon: Search, name: "Google Ads", desc: "Search, Display, and Shopping campaigns" },
      { icon: MousePointerClick, name: "Lead Generation", desc: "Quality leads that convert" },
      { icon: TrendingUp, name: "Conversion Optimization", desc: "Improve your conversion rates" },
      { icon: PieChart, name: "ROI Optimization", desc: "Maximize return on ad spend" },
      { icon: Zap, name: "PPC Management", desc: "Expert pay-per-click campaign management" },
      { icon: RefreshCcw, name: "Retargeting Ads", desc: "Re-engage interested visitors" },
    ],
  },
  {
    id: "orm",
    icon: Shield,
    title: "Online Reputation Management",
    description: "Protect and enhance your brand's online presence",
    color: "from-green-500/20 to-emerald-500/20",
    borderColor: "border-green-500/30",
    items: [
      { icon: Shield, name: "Brand Reputation", desc: "Build and maintain positive perception" },
      { icon: Eye, name: "Content Suppression", desc: "Push down negative search results" },
      { icon: Star, name: "Review Management", desc: "Monitor and respond to reviews" },
      { icon: Search, name: "Google Reputation", desc: "Improve your Google presence" },
      { icon: UserCheck, name: "Personal Branding", desc: "Build your professional image" },
      { icon: MessageSquare, name: "Social Monitoring", desc: "Track brand mentions and sentiment" },
    ],
  },
  {
    id: "freelancing",
    icon: Briefcase,
    title: "Freelancing Services",
    description: "Comprehensive digital marketing solutions for your business",
    color: "from-orange-500/20 to-yellow-500/20",
    borderColor: "border-orange-500/30",
    items: [
      { icon: Globe, name: "Website Promotion", desc: "Drive traffic to your website" },
      { icon: Megaphone, name: "Social Media Marketing", desc: "Grow your social presence" },
      { icon: Search, name: "SEO Consultation", desc: "Expert advice and strategy" },
      { icon: Target, name: "Ad Campaign Setup", desc: "Launch effective ad campaigns" },
      { icon: LineChart, name: "Analytics Reporting", desc: "Detailed performance insights" },
      { icon: Zap, name: "Marketing Strategy", desc: "Custom strategies for growth" },
    ],
  },
]

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [expandedService, setExpandedService] = useState<string | null>("seo")

  return (
    <section id="services" className="py-20 md:py-32 relative overflow-hidden bg-card/30">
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
            Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            What I Offer
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive digital marketing solutions tailored to your business needs
          </p>
        </motion.div>

        <div className="space-y-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-2xl border ${service.borderColor} bg-gradient-to-br ${service.color} backdrop-blur-sm overflow-hidden`}
            >
              {/* Service Header */}
              <button
                onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
                className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-background/50 flex items-center justify-center">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl md:text-2xl font-bold text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground text-sm md:text-base">{service.description}</p>
                  </div>
                </div>
                <div className="flex-shrink-0 ml-4">
                  {expandedService === service.id ? (
                    <ChevronUp className="w-6 h-6 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-muted-foreground" />
                  )}
                </div>
              </button>

              {/* Service Items */}
              {expandedService === service.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-6 pb-6"
                >
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t border-border/30">
                    {service.items.map((item, itemIndex) => (
                      <motion.div
                        key={itemIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: itemIndex * 0.05 }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        className="p-4 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 transition-all group cursor-default"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                            <item.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground text-sm">{item.name}</h4>
                            <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Button
            onClick={() => {
              const element = document.querySelector("#contact")
              if (element) element.scrollIntoView({ behavior: "smooth" })
            }}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
          >
            Get a Free Consultation
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
