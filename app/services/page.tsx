import { Metadata } from 'next'
import { Header } from '@/components/navigation/Header'
import { Footer } from '@/components/navigation/Footer'
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp'
import { Breadcrumb } from '@/components/common/Breadcrumb'
import { GlassmorphicCard } from '@/components/ui/GlassmorphicCard'
import { Button } from '@/components/ui/Button'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services | SEO & Digital Marketing',
  description: 'AI-assisted SEO, on-page SEO, technical SEO, content marketing, email marketing, and performance marketing services.',
}

export default function ServicesPage() {
  const services = [
    {
      title: 'AI-Assisted SEO',
      desc: 'Leverage AI tools for accelerated keyword research, content optimization, and strategic planning.',
      benefits: ['AI-powered insights', 'Faster optimization', 'Data-driven decisions'],
    },
    {
      title: 'On-Page SEO',
      desc: 'Optimize titles, descriptions, headers, content, and internal linking for maximum relevance.',
      benefits: ['Better CTR', 'Improved rankings', 'Enhanced UX'],
    },
    {
      title: 'Off-Page SEO',
      desc: 'Strategic backlink building and ethical link acquisition from relevant, authoritative sources.',
      benefits: ['Increased authority', 'Quality backlinks', 'Sustainable growth'],
    },
    {
      title: 'Technical SEO',
      desc: 'Site optimization for crawlability, speed, Core Web Vitals, and mobile-first indexing.',
      benefits: ['Faster loading', 'Better rankings', 'Improved UX'],
    },
    {
      title: 'Keyword Research',
      desc: 'Comprehensive keyword analysis to identify high-opportunity search terms for your business.',
      benefits: ['Strategic targeting', 'Less competition', 'Higher intent'],
    },
    {
      title: 'Content Strategy',
      desc: 'Original, high-quality content creation focused on value and sustainable growth.',
      benefits: ['Organic traffic', 'Authority building', 'Long-term ROI'],
    },
    {
      title: 'Email Marketing',
      desc: 'List building, segmentation, automation, and campaign optimization for customer relationships.',
      benefits: ['Higher ROI', 'Owned audience', 'Direct communication'],
    },
    {
      title: 'Analytics & Reporting',
      desc: 'Track performance, understand user behavior, and make data-driven optimization decisions.',
      benefits: ['Clear insights', 'Data-driven decisions', 'Measurable results'],
    },
  ]

  return (
    <>
      <Header />
      <main className="bg-background-cyber min-h-screen">
        {/* Hero */}
        <section className="pt-32 pb-12 border-b border-purple-cyber">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
            <h1 className="text-heading-cyber text-5xl md:text-6xl font-bold mb-6">
              Comprehensive <span className="gradient-text">Services</span>
            </h1>
            <p className="text-body-cyber text-xl max-w-2xl">
              From AI-assisted SEO to content marketing and performance optimization, I provide the complete toolkit for online growth.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
              {services.map((service, index) => (
                <GlassmorphicCard key={index} hover>
                  <div className="space-y-4">
                    <h3 className="text-heading-cyber font-bold text-xl">{service.title}</h3>
                    <p className="text-body-cyber leading-relaxed">{service.desc}</p>
                    <div className="pt-4 border-t border-purple-cyber">
                      <p className="text-[#C084FC] font-semibold text-sm mb-3">Benefits:</p>
                      <ul className="space-y-1">
                        {service.benefits.map((benefit, idx) => (
                          <li key={idx} className="text-body-cyber text-sm flex items-center gap-2">
                            <span className="text-[#C084FC]">•</span> {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </GlassmorphicCard>
              ))}
            </div>

            {/* FAQ Section */}
            <div className="mt-20 pt-20 border-t border-purple-cyber">
              <h2 className="text-heading-cyber text-4xl font-bold mb-12 text-center">
                Service <span className="gradient-text">FAQs</span>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { q: 'How long do services take?', a: 'Timeline varies by service. SEO typically 3-6 months for results, content strategy ongoing, technical fixes quicker.' },
                  { q: 'Do you offer monthly retainers?', a: 'Yes, I offer flexible engagement models including monthly retainers, project-based work, and hourly consulting.' },
                  { q: 'What results can I expect?', a: 'Results depend on competition, current state, and market. I focus on sustainable growth, not false promises.' },
                  { q: 'Can you work with my existing team?', a: 'Absolutely. I collaborate well with existing marketing teams and provide knowledge transfer.' },
                  { q: 'How do you communicate progress?', a: 'Regular updates, transparent reporting, and accessible data dashboards keep you informed.' },
                  { q: 'What industries do you work with?', a: 'I work across industries: e-commerce, services, SaaS, digital products, and more.' },
                ].map((faq, idx) => (
                  <GlassmorphicCard key={idx} hover>
                    <h3 className="text-heading-cyber font-bold mb-3">{faq.q}</h3>
                    <p className="text-body-cyber text-sm leading-relaxed">{faq.a}</p>
                  </GlassmorphicCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 border-t border-purple-cyber">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <h2 className="text-heading-cyber text-4xl font-bold">
              Let&apos;s Grow Your Business
            </h2>
            <p className="text-body-cyber text-lg">
              Ready to discuss which services are right for your goals? Let&apos;s have a conversation.
            </p>
            <Button size="lg" href="/contact" className="group inline-flex">
              Get In Touch
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 smooth-transition" />
            </Button>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
