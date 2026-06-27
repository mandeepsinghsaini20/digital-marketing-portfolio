import { Metadata } from 'next'
import { Header } from '@/components/navigation/Header'
import { Footer } from '@/components/navigation/Footer'
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp'
import { Breadcrumb } from '@/components/common/Breadcrumb'

export const metadata: Metadata = {
  title: 'Terms & Conditions | Mandeep Singh',
  robots: { index: false },
}

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="bg-background-cyber min-h-screen">
        <section className="pt-32 pb-12 border-b border-purple-cyber">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Terms & Conditions' }]} />
            <h1 className="text-heading-cyber text-5xl font-bold mb-6">Terms & Conditions</h1>
            <p className="text-body-cyber text-lg">Last updated: June 2026</p>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-body-cyber">
            <div className="space-y-4">
              <h2 className="text-heading-cyber text-2xl font-bold">1. Website Usage</h2>
              <p>
                This website is provided for informational purposes. By accessing this website, you agree to use it only for lawful purposes and in a way that does not infringe upon others&apos; rights.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-heading-cyber text-2xl font-bold">2. Content</h2>
              <p>
                All content on this website is original work or properly attributed. You may not reproduce, distribute, or transmit content without permission.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-heading-cyber text-2xl font-bold">3. Disclaimer</h2>
              <p>
                While we strive for accuracy, we make no warranties about the completeness or accuracy of content. SEO results depend on many factors and are never guaranteed.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-heading-cyber text-2xl font-bold">4. Limitation of Liability</h2>
              <p>
                We are not liable for any indirect, incidental, or consequential damages arising from your use of this website.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-heading-cyber text-2xl font-bold">5. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Continued use of the website constitutes acceptance of updated terms.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-heading-cyber text-2xl font-bold">6. Contact</h2>
              <p>
                Questions about these terms? Email: dmmandeepsingh@gmail.com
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
