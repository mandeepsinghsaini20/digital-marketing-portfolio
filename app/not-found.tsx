import { Header } from '@/components/navigation/Header'
import { Footer } from '@/components/navigation/Footer'
import { Button } from '@/components/ui/Button'
import { GlassmorphicCard } from '@/components/ui/GlassmorphicCard'
import { ArrowRight, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="bg-background-cyber min-h-screen flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <GlassmorphicCard className="p-12 text-center space-y-8">
            {/* 404 Display */}
            <div className="space-y-4">
              <p className="text-7xl md:text-8xl font-bold gradient-text">404</p>
              <h1 className="text-heading-cyber text-4xl md:text-5xl font-bold">
                Page Not Found
              </h1>
            </div>

            {/* Description */}
            <p className="text-body-cyber text-lg leading-relaxed">
              The page you&apos;re looking for doesn&apos;t exist or may have been moved. Don&apos;t worry, let&apos;s get you back on track.
            </p>

            {/* Navigation */}
            <div className="space-y-4 pt-8">
              <Button size="lg" href="/" className="group inline-flex">
                <Home className="w-5 h-5 mr-2" />
                Back to Home
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 smooth-transition" />
              </Button>
            </div>

            {/* Quick Links */}
            <div className="pt-8 border-t border-purple-cyber">
              <p className="text-body-cyber text-sm mb-4">Quick Links:</p>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  { label: 'Services', href: '/services' },
                  { label: 'Blog', href: '/blog' },
                  { label: 'Portfolio', href: '/portfolio' },
                  { label: 'Contact', href: '/contact' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="px-4 py-2 rounded-lg text-body-cyber hover:text-[#C084FC] hover:bg-[rgba(192,132,252,0.1)] smooth-transition text-sm font-medium"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </GlassmorphicCard>
        </div>
      </main>
      <Footer />
    </>
  )
}
