'use client'

import { Button } from '@/components/ui/Button'
import { ArrowRight } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-[#7C3AED] to-[#A855F7] rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-l from-[#5B21B6] to-[#7C3AED] rounded-full blur-3xl opacity-20 animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(192,132,252,0.1)] border border-[#C084FC]">
              <span className="w-2 h-2 rounded-full bg-[#C084FC] animate-pulse" />
              <span className="text-[#C084FC] text-sm font-medium">
                Fresh Perspective, Proven Results
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-heading-cyber text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="gradient-text">AI-Powered SEO</span>
                {' & '}
                <span className="text-heading-cyber">Digital Marketing</span>
              </h1>
              <p className="text-body-cyber text-lg md:text-xl leading-relaxed max-w-xl">
                I combine artificial intelligence with strategic digital
                marketing to help businesses grow their online presence. From
                technical SEO to content optimization, I deliver results that
                matter.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" href="/services" className="group">
                Explore Services
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 smooth-transition" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                href="/contact"
                className="group"
              >
                Get In Touch
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 smooth-transition" />
              </Button>
            </div>


          </div>

          {/* Visual Element */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square">
              {/* Animated floating boxes */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-80 h-80 glass rounded-3xl border-2 border-purple-cyber flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="gradient-purple w-16 h-16 rounded-2xl mx-auto flex items-center justify-center">
                      <span className="text-3xl">🚀</span>
                    </div>
                    <h3 className="text-heading-cyber font-bold text-xl">
                      AI-Assisted
                    </h3>
                    <p className="text-body-cyber text-sm">
                      Powered by artificial intelligence for smarter SEO
                      strategies
                    </p>
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute top-12 right-12 glass rounded-2xl p-4 w-40 text-center animate-bounce">
                  <p className="text-[#C084FC] font-semibold text-sm">
                    On-Page SEO
                  </p>
                </div>
                <div className="absolute bottom-12 left-12 glass rounded-2xl p-4 w-40 text-center animate-bounce delay-500">
                  <p className="text-[#C084FC] font-semibold text-sm">
                    Technical SEO
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
