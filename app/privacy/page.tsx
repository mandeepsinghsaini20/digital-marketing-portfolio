import { Metadata } from 'next'
import { Header } from '@/components/navigation/Header'
import { Footer } from '@/components/navigation/Footer'
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp'
import { Breadcrumb } from '@/components/common/Breadcrumb'

export const metadata: Metadata = {
  title: 'Privacy Policy | Mandeep Singh',
  robots: { index: false },
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="bg-background-cyber min-h-screen">
        <section className="pt-32 pb-12 border-b border-purple-cyber">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />
            <h1 className="text-heading-cyber text-5xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-body-cyber text-lg">Last updated: June 2026</p>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-body-cyber">
            <div className="space-y-4">
              <h2 className="text-heading-cyber text-2xl font-bold">1. Information Collection</h2>
              <p>
                We collect information you provide through contact forms, including name, email, phone number, and message content. This information is used solely to respond to your inquiry.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-heading-cyber text-2xl font-bold">2. Data Security</h2>
              <p>
                All submissions are sent to dmmandeepsingh@gmail.com via our email service provider. Your data is not stored on our servers beyond what&apos;s necessary to respond to your inquiry.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-heading-cyber text-2xl font-bold">3. Third-Party Services</h2>
              <p>
                We use Resend for email delivery and Google services for analytics. These providers have their own privacy policies governing your data.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-heading-cyber text-2xl font-bold">4. Cookies</h2>
              <p>
                Our website uses minimal cookies for basic functionality. You can disable cookies in your browser settings.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-heading-cyber text-2xl font-bold">5. Your Rights</h2>
              <p>
                You have the right to access, correct, or delete your personal data. Contact dmmandeepsingh@gmail.com to exercise these rights.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-heading-cyber text-2xl font-bold">6. Contact</h2>
              <p>
                Questions about this policy? Email: dmmandeepsingh@gmail.com
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
