import { Metadata } from 'next'
import { Header } from '@/components/navigation/Header'
import { Footer } from '@/components/navigation/Footer'
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp'
import { Breadcrumb } from '@/components/common/Breadcrumb'
import { SchemaMarkup } from '@/components/common/SchemaMarkup'
import { ContactForm } from '@/components/forms/ContactForm'
import { GlassmorphicCard } from '@/components/ui/GlassmorphicCard'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Mandeep Singh | Get in Touch',
  description:
    'Contact me for SEO consulting, digital marketing strategy, or to discuss your project. Reach out via email, phone, or fill out the contact form.',
  keywords: ['contact', 'reach out', 'consultation', 'get in touch'],
  openGraph: {
    title: 'Contact Mandeep Singh | Get in Touch',
    description: 'Let&apos;s discuss how to grow your online presence.',
  },
}

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'dmmandeepsingh@gmail.com',
      href: 'mailto:dmmandeepsingh@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 8837568784',
      href: 'tel:+918837568784',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: '+91 8837568784',
      href: 'https://wa.me/918837568784',
    },
  ]

  return (
    <>
      <Header />
      <main className="bg-background-cyber min-h-screen">
        {/* Hero */}
        <section className="pt-32 pb-12 border-b border-purple-cyber">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'Contact' },
              ]}
            />
            <h1 className="text-heading-cyber text-5xl md:text-6xl font-bold mb-6">
              Get In <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-body-cyber text-xl max-w-2xl">
              Have a question or want to discuss your SEO and digital marketing needs? I&apos;d love to hear from you. Reach out and let&apos;s start a conversation.
            </p>
          </div>
        </section>

        {/* Contact Methods + Form */}
        <section className="py-20 border-b border-purple-cyber">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Contact Info */}
              <div className="space-y-6">
                <h2 className="text-heading-cyber text-2xl font-bold">
                  Direct Contact
                </h2>
                {contactInfo.map((info, index) => {
                  const Icon = info.icon
                  return (
                    <a
                      key={index}
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="group"
                    >
                      <GlassmorphicCard hover>
                        <div className="flex gap-4 items-start">
                          <div className="w-12 h-12 gradient-purple rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <p className="text-[#C084FC] font-semibold text-sm">
                              {info.label}
                            </p>
                            <p className="text-body-cyber group-hover:text-[#C084FC] smooth-transition font-medium">
                              {info.value}
                            </p>
                          </div>
                        </div>
                      </GlassmorphicCard>
                    </a>
                  )
                })}

                {/* Response Time */}
                <GlassmorphicCard>
                  <div className="space-y-2">
                    <p className="text-[#C084FC] font-semibold text-sm">
                      Response Time
                    </p>
                    <p className="text-body-cyber">
                      I aim to respond to all inquiries within 24 hours.
                    </p>
                  </div>
                </GlassmorphicCard>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <h2 className="text-heading-cyber text-2xl font-bold mb-8">
                  Send a Message
                </h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 border-b border-purple-cyber">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-heading-cyber text-4xl font-bold mb-12 text-center">
              Quick <span className="gradient-text">FAQs</span>
            </h2>

            <div className="space-y-6">
              {[
                {
                  q: 'How long does SEO take to show results?',
                  a: 'SEO is a long-term strategy. Most businesses see meaningful improvements within 3-6 months, with compounding results over time. The timeline depends on competition, site history, and current optimization level.',
                },
                {
                  q: 'Do you guarantee first-page rankings?',
                  a: 'No. Anyone guaranteeing #1 rankings is not being honest. I focus on sustainable growth through ethical optimization. Rankings improve as you build authority and provide genuine value.',
                },
                {
                  q: 'What services do you offer?',
                  a: 'I provide AI-assisted SEO, on-page optimization, off-page SEO, technical SEO, content marketing strategy, email marketing, keyword research, and comprehensive digital marketing consulting.',
                },
                {
                  q: 'How do you charge for services?',
                  a: 'I offer flexible engagement models including project-based work, monthly retainers, and hourly consulting. Let&apos;s discuss your needs to find the right fit.',
                },
                {
                  q: 'Can I see your previous work?',
                  a: 'I&apos;ve worked with clients in e-commerce, services, and digital marketing. Visit my case studies page for detailed examples of real projects and professional outcomes.',
                },
                {
                  q: 'What makes your approach different?',
                  a: 'I combine AI tools with human expertise, focus on ethical tactics aligned with Google guidelines, and prioritize sustainable growth over quick wins. Transparency and realistic expectations are fundamental.',
                },
              ].map((faq, index) => (
                <GlassmorphicCard key={index} hover className="p-6">
                  <h3 className="text-heading-cyber font-bold text-lg mb-3">
                    {faq.q}
                  </h3>
                  <p className="text-body-cyber leading-relaxed">{faq.a}</p>
                </GlassmorphicCard>
              ))}
            </div>
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-heading-cyber text-2xl font-bold mb-8 text-center">
              Available for Remote Consultations Worldwide
            </h2>
            <GlassmorphicCard className="p-8">
              <div className="flex flex-col items-center justify-center py-12 gap-4">
                <MapPin className="w-12 h-12 text-[#C084FC]" />
                <p className="text-body-cyber text-center max-w-xl">
                  I work with clients across the globe via video consultations, email, and collaborative tools. No matter where you are, I&apos;m ready to help your business grow.
                </p>
              </div>
            </GlassmorphicCard>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />

      <SchemaMarkup
        type="ContactPoint"
        data={{
          telephone: '+91-8837568784',
          contactType: 'Customer Service',
          email: 'dmmandeepsingh@gmail.com',
        }}
      />
    </>
  )
}
