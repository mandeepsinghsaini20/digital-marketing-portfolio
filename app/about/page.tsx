import { Metadata } from 'next'
import { Header } from '@/components/navigation/Header'
import { Footer } from '@/components/navigation/Footer'
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp'
import { Breadcrumb } from '@/components/common/Breadcrumb'
import { SchemaMarkup } from '@/components/common/SchemaMarkup'
import { GlassmorphicCard } from '@/components/ui/GlassmorphicCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Mandeep Singh | AI-Assisted SEO Specialist',
  description:
    'Learn about Mandeep Singh, an AI-assisted SEO and digital marketing specialist focused on ethical, sustainable growth strategies.',
  keywords: [
    'about Mandeep Singh',
    'SEO specialist',
    'digital marketing professional',
  ],
  openGraph: {
    title: 'About Mandeep Singh | AI-Assisted SEO Specialist',
    description:
      'Dedicated to helping businesses grow through strategic SEO and digital marketing.',
  },
}

export default function AboutPage() {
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
                { label: 'About' },
              ]}
            />
            <h1 className="text-heading-cyber text-5xl md:text-6xl font-bold mb-6">
              About <span className="gradient-text">Mandeep Singh</span>
            </h1>
            <p className="text-body-cyber text-xl max-w-2xl">
              An AI-assisted SEO and digital marketing specialist dedicated to helping businesses achieve sustainable, ethical online growth.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 border-b border-purple-cyber">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-heading-cyber text-4xl font-bold">
                  My <span className="gradient-text">Journey</span>
                </h2>
                <p className="text-body-cyber leading-relaxed text-lg">
                  I started my digital marketing journey with a passion for understanding how businesses attract and engage customers online. What began as curiosity about search engines evolved into deep expertise in SEO, content marketing, and performance optimization.
                </p>
                <p className="text-body-cyber leading-relaxed text-lg">
                  Through hands-on work with clients in different industries, I discovered that the most effective digital marketing combines technical excellence with genuine value creation. I refused to adopt "quick wins" or unethical tactics that might boost short-term metrics but damage long-term growth.
                </p>
                <p className="text-body-cyber leading-relaxed text-lg">
                  Today, I leverage AI-assisted tools thoughtfully—using technology to accelerate research, analysis, and optimization while maintaining the human expertise, creativity, and judgment that drives real results.
                </p>
              </div>

              <GlassmorphicCard hover className="p-8 h-fit">
                <div className="space-y-6">
                  <h3 className="text-heading-cyber font-bold text-2xl">
                    Core Values
                  </h3>
                  {[
                    {
                      title: 'Ethical First',
                      desc: 'No black-hat tactics, no false promises. Just honest work aligned with Google\'s guidelines.',
                    },
                    {
                      title: 'Transparent',
                      desc: 'Clear communication about what\'s possible, realistic timelines, and honest reporting.',
                    },
                    {
                      title: 'Sustainable',
                      desc: 'Building for long-term success, not quick wins. Your growth compounds over time.',
                    },
                    {
                      title: 'Learning',
                      desc: 'Digital marketing evolves constantly. I stay updated with latest trends and best practices.',
                    },
                  ].map((value, index) => (
                    <div key={index} className="space-y-2">
                      <p className="text-[#C084FC] font-semibold">{value.title}</p>
                      <p className="text-body-cyber text-sm">{value.desc}</p>
                    </div>
                  ))}
                </div>
              </GlassmorphicCard>
            </div>
          </div>
        </section>

        {/* Expertise */}
        <section className="py-20 border-b border-purple-cyber">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-heading-cyber text-4xl font-bold mb-12 text-center">
              Areas of <span className="gradient-text">Expertise</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: 'AI-Assisted SEO',
                  desc: 'Leveraging AI tools to accelerate keyword research, content optimization, and strategic planning without sacrificing quality.',
                },
                {
                  title: 'On-Page SEO',
                  desc: 'Comprehensive optimization of title tags, meta descriptions, header structure, and content for maximum relevance.',
                },
                {
                  title: 'Off-Page SEO',
                  desc: 'Strategic backlink acquisition, ethical link building, and authority development through genuine relationships.',
                },
                {
                  title: 'Technical SEO',
                  desc: 'Site architecture optimization, performance improvements, Core Web Vitals, mobile-first indexing, and crawlability.',
                },
                {
                  title: 'Content Marketing',
                  desc: 'Original, high-quality content creation that attracts audiences, demonstrates expertise, and drives conversions.',
                },
                {
                  title: 'Email Marketing',
                  desc: 'List building, segmentation, automation, and campaign optimization for sustainable customer relationships.',
                },
              ].map((expertise, index) => (
                <GlassmorphicCard key={index} hover>
                  <h3 className="text-heading-cyber font-bold text-lg mb-3">
                    {expertise.title}
                  </h3>
                  <p className="text-body-cyber leading-relaxed text-sm">
                    {expertise.desc}
                  </p>
                </GlassmorphicCard>
              ))}
            </div>
          </div>
        </section>

        {/* Skills & Tools */}
        <section className="py-20 border-b border-purple-cyber">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-heading-cyber text-4xl font-bold mb-12 text-center">
              Skills & <span className="gradient-text">Tools</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  category: 'SEO & Analytics',
                  skills: [
                    'Google Search Console',
                    'Google Analytics 4',
                    'SEO Tools (Semrush, Ahrefs)',
                    'Keyword Research',
                    'Competitor Analysis',
                  ],
                },
                {
                  category: 'Content & Marketing',
                  skills: [
                    'Content Strategy',
                    'Email Marketing Platforms',
                    'Blog Setup & Management',
                    'Marketing Automation',
                    'Social Media Strategy',
                  ],
                },
                {
                  category: 'Technical & AI',
                  skills: [
                    'AI Marketing Tools',
                    'WordPress & Web Platforms',
                    'Technical SEO',
                    'Performance Optimization',
                    'Schema Markup Implementation',
                  ],
                },
              ].map((skillGroup, index) => (
                <GlassmorphicCard key={index} className="p-6">
                  <h3 className="text-heading-cyber font-bold text-lg mb-4">
                    {skillGroup.category}
                  </h3>
                  <ul className="space-y-2">
                    {skillGroup.skills.map((skill, idx) => (
                      <li key={idx} className="text-body-cyber text-sm flex items-start gap-2">
                        <span className="text-[#C084FC] font-bold">•</span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </GlassmorphicCard>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <h2 className="text-heading-cyber text-4xl font-bold">
              Let&apos;s Work Together
            </h2>
            <p className="text-body-cyber text-lg">
              Ready to grow your business with ethical, strategic digital marketing? Let&apos;s discuss your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" href="/services" className="group">
                Explore Services
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 smooth-transition" />
              </Button>
              <Button size="lg" variant="outline" href="/contact" className="group">
                Start a Conversation
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 smooth-transition" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />

      <SchemaMarkup
        type="Person"
        data={{
          name: 'Mandeep Singh',
          url: 'https://mandeepsingh.com/about',
          jobTitle: 'SEO Specialist & Digital Marketing Consultant',
          knowsAbout: [
            'SEO',
            'Digital Marketing',
            'Content Marketing',
            'Email Marketing',
            'AI-Assisted Marketing',
          ],
        }}
      />
    </>
  )
}
