import { Metadata } from 'next'
import { Header } from '@/components/navigation/Header'
import { Footer } from '@/components/navigation/Footer'
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp'
import { SchemaMarkup } from '@/components/common/SchemaMarkup'
import { HeroSection } from '@/components/sections/HeroSection'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Mandeep Singh - AI-Assisted SEO & Digital Marketing Expert',
  description:
    'Premium AI-assisted SEO and digital marketing services. Specialized in on-page SEO, off-page SEO, technical SEO, keyword research, email marketing, and performance marketing.',
  keywords: [
    'AI-assisted SEO',
    'digital marketing',
    'on-page SEO',
    'off-page SEO',
    'technical SEO',
    'keyword research',
    'email marketing',
  ],
  openGraph: {
    title: 'Mandeep Singh - AI-Assisted SEO & Digital Marketing Expert',
    description:
      'Premium AI-assisted SEO and digital marketing services for businesses ready to grow.',
    type: 'website',
  },
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-background-cyber min-h-screen">
        {/* Hero Section */}
        <HeroSection />



        {/* CTA Section */}
        <section className="py-20 border-t border-purple-cyber">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-heading-cyber text-4xl font-bold mb-6">
              Ready to Grow Your Online Presence?
            </h2>
            <p className="text-body-cyber text-lg mb-8 max-w-2xl mx-auto">
              Whether you need a complete SEO audit, content strategy, or comprehensive digital marketing overhaul, I&apos;m here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" href="/services">
                Explore Services
              </Button>
              <Button size="lg" variant="outline" href="/contact">
                Get In Touch
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />

      {/* Schema Markup */}
      <SchemaMarkup
        type="Person"
        data={{
          name: 'Mandeep Singh',
          url: 'https://mandeepsingh.com',
          sameAs: [
            'https://www.instagram.com/digitalmarketingmandeep',
            'https://linkedin.com',
          ],
          knowsAbout: [
            'SEO',
            'Digital Marketing',
            'Content Marketing',
            'Email Marketing',
            'AI-Assisted Marketing',
          ],
        }}
      />
      <SchemaMarkup
        type="LocalBusiness"
        data={{
          name: 'Mandeep Singh',
          description: 'AI-Assisted SEO & Digital Marketing Services',
          telephone: '+91-8837568784',
          email: 'dmmandeepsingh@gmail.com',
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'IN',
          },
        }}
      />
    </>
  )
}
