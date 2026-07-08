'use client'

import { useState } from 'react'
import { Metadata } from 'next'
import { Header } from '@/components/navigation/Header'
import { Footer } from '@/components/navigation/Footer'
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp'
import { Breadcrumb } from '@/components/common/Breadcrumb'
import { SchemaMarkup } from '@/components/common/SchemaMarkup'
import { ChevronDown } from 'lucide-react'

const faqData = [
  {
    category: 'AI-Assisted SEO',
    items: [
      {
        question: 'What exactly is AI-assisted SEO?',
        answer:
          'AI-assisted SEO uses artificial intelligence tools to enhance traditional SEO strategies. This includes AI-powered keyword research, content optimization suggestions, competitive analysis, and performance predictions. I leverage AI tools to work faster and smarter while maintaining the ethical, human-centered approach that gets sustainable results.',
      },
      {
        question: 'How is AI-assisted SEO different from traditional SEO?',
        answer:
          'Traditional SEO relies primarily on manual research and optimization. AI-assisted SEO accelerates these processes using machine learning. I use AI for pattern recognition in competitor strategies, content gap analysis, and optimization recommendations—but the strategy and implementation remain human-driven and ethical.',
      },
      {
        question: 'Can AI guarantee my website will rank #1?',
        answer:
          'No. AI tools are powerful, but they cannot guarantee rankings. SEO success depends on many factors: competition level, content quality, website authority, technical foundation, and ongoing optimization. I focus on building sustainable strategies that improve visibility over time, not unrealistic promises.',
      },
    ],
  },
  {
    category: 'On-Page SEO',
    items: [
      {
        question: 'What is on-page SEO and why does it matter?',
        answer:
          'On-page SEO optimizes individual pages for search engines and users. It includes title tags, meta descriptions, header structure, content quality, internal linking, and technical elements. On-page SEO is the foundation—if these elements aren\'t right, even great backlinks won\'t help much.',
      },
      {
        question: 'How long should my page content be for SEO?',
        answer:
          'Content length varies by topic. Typically, comprehensive content (1,500–3,000 words) ranks better than thin content. However, quality beats quantity. A well-written 800-word article targeting an easier keyword can outrank a poorly written 3,000-word piece. Focus on answering user intent thoroughly.',
      },
      {
        question: 'Should I optimize for exact keyword match or variations?',
        answer:
          'Use both. Include your primary keyword naturally in critical places (title, H1, first 100 words), but also use variations, synonyms, and related keywords throughout. Google\'s semantic understanding means exact match is less important than topical relevance. Write for humans first, keywords second.',
      },
    ],
  },
  {
    category: 'Off-Page SEO',
    items: [
      {
        question: 'What are backlinks and why do they matter?',
        answer:
          'Backlinks are links from other websites pointing to yours. Google sees them as "votes of confidence." Quality backlinks from relevant, authoritative sites signal to search engines that your content is trustworthy. More quality backlinks generally lead to better rankings.',
      },
      {
        question: 'How do you build backlinks ethically?',
        answer:
          'Ethical link building includes creating valuable content that naturally attracts links, guest posting in relevant publications, industry directory submissions, digital PR efforts, and genuine relationship building. I avoid bought links, link networks, and artificial schemes that violate Google guidelines.',
      },
      {
        question: 'Is one high-quality backlink better than ten low-quality ones?',
        answer:
          'Yes, absolutely. One link from a trusted authority site (like a major publication or university) is worth far more than ten links from low-authority sites. I focus on securing links from relevant, high-authority sources rather than pursuing quantity.',
      },
    ],
  },
  {
    category: 'Technical SEO',
    items: [
      {
        question: 'What is technical SEO and what does it cover?',
        answer:
          'Technical SEO optimizes your website\'s technical foundation for search engines. It includes site speed, mobile responsiveness, Core Web Vitals, XML sitemaps, robots.txt, structured data, SSL certificates, URL structure, and crawlability. A technically sound site ranks better and converts better.',
      },
      {
        question: 'How important is website speed for SEO?',
        answer:
          'Very important. Speed is a confirmed ranking factor and affects user experience significantly. Google prioritizes Core Web Vitals: LCP (loading), FID (interactivity), and CLS (visual stability). Even a 1-second delay reduces conversions. I audit and optimize for fast load times.',
      },
      {
        question: 'What are Core Web Vitals and why do they matter?',
        answer:
          'Core Web Vitals are three metrics Google uses to measure user experience: LCP (Largest Contentful Paint—loading speed), INP (Interaction to Next Paint—responsiveness), and CLS (Cumulative Layout Shift—visual stability). They\'re ranking factors and directly affect conversions. Optimization requires code-level changes.',
      },
    ],
  },
  {
    category: 'Keyword Research',
    items: [
      {
        question: 'How do you find the right keywords for a website?',
        answer:
          'I use a combination of tools (Semrush, Ahrefs, Google Keyword Planner) and analysis to identify keywords that match user intent, have decent search volume, and fit your business goals. I analyze competitor keywords, long-tail opportunities, and seasonal trends to build a comprehensive keyword strategy.',
      },
      {
        question: 'What is keyword intent and why is it important?',
        answer:
          'Keyword intent is what the user actually wants when searching. "Best SEO services" (commercial intent) differs from "what is SEO" (informational intent). Matching content to intent is crucial. A product page won\'t rank for "how-to" searches. Understanding intent ensures you target the right audiences.',
      },
      {
        question: 'Should I focus on high-volume or low-volume keywords?',
        answer:
          'A mix of both. High-volume keywords are competitive but reach many people. Low-volume keywords (long-tail) are easier to rank for and often have higher conversion intent. New sites should start with medium- to low-volume keywords where winning is realistic, then expand.',
      },
    ],
  },
  {
    category: 'Email Marketing',
    items: [
      {
        question: 'How does email marketing complement SEO?',
        answer:
          'SEO drives traffic to your site; email marketing nurtures that traffic. SEO gets someone to your website once. Email builds relationships with subscribers, promotes content, drives repeat visits, and increases conversions. Together, they create a powerful growth engine.',
      },
      {
        question: 'What makes an effective email campaign?',
        answer:
          'Effective emails have: clear subject lines, personalization, valuable content (not just sales pitches), compelling CTAs, mobile-friendly design, and segmentation (relevant emails to relevant people). A/B testing subject lines and send times improves performance significantly.',
      },
      {
        question: 'How do you grow an email list ethically?',
        answer:
          'Ethical list growth includes compelling opt-in incentives (lead magnets like guides or templates), website opt-in forms, content upgrades, and clear privacy policies. I avoid purchasing lists, hiding unsubscribe buttons, or deceptive practices. Quality subscribers convert better than large lists of unengaged people.',
      },
    ],
  },
  {
    category: 'Content Marketing',
    items: [
      {
        question: 'What is content marketing and how does it boost SEO?',
        answer:
          'Content marketing creates valuable content for your audience—blog posts, guides, videos, infographics, etc. It boosts SEO by improving rankings (content targets keywords), building authority, earning backlinks naturally, and engaging your audience. Quality content is the foundation of modern SEO.',
      },
      {
        question: 'How often should I publish new content?',
        answer:
          'Consistency matters more than frequency. Publishing one quality article every two weeks beats publishing two mediocre posts weekly. Sustainable posting schedules (typically 1–4 per month) build authority over time. Quality always beats quantity in SEO.',
      },
      {
        question: 'Should I update existing content or create new content?',
        answer:
          'Do both strategically. Update existing high-performing content to keep it relevant and improve rankings further. Create new content to target additional keywords and expand reach. I typically recommend a 70/30 split: 70% optimizing existing content, 30% creating new content.',
      },
    ],
  },
  {
    category: 'General SEO & Ranking',
    items: [
      {
        question: 'How long does SEO take to show results?',
        answer:
          'SEO is a long-term strategy. Initial improvements (3–6 months) are often small. Significant results typically appear in 6–12 months. Competitive keywords take longer. However, quick wins (on-page optimization, technical fixes) can show results in weeks.',
      },
      {
        question: 'Can I do SEO myself or should I hire a professional?',
        answer:
          'You can do basic SEO yourself (content optimization, technical basics). However, professionals have tools, experience, and time to execute comprehensive strategies faster and more effectively. Many businesses benefit from professional guidance combined with in-house content efforts.',
      },
      {
        question: 'What are the most common SEO mistakes?',
        answer:
          'Common mistakes: keyword stuffing, ignoring mobile optimization, creating thin content, poor internal linking, buying backlinks, duplicate content, ignoring Core Web Vitals, and having unrealistic expectations about timelines. Most are easily avoided with proper strategy.',
      },
    ],
  },
]

interface FAQItemProps {
  question: string
  answer: string
}

function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-purple-cyber rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-[rgba(192,132,252,0.05)] smooth-transition"
      >
        <h3 className="text-heading-cyber font-semibold">{question}</h3>
        <ChevronDown
          className={`w-5 h-5 text-[#C084FC] flex-shrink-0 smooth-transition ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-6 py-4 border-t border-purple-cyber bg-[rgba(20,18,38,0.5)]">
          <p className="text-body-cyber leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQPage() {
  return (
    <>
      <Header />
      <main className="bg-background-cyber min-h-screen">
        {/* Hero */}
        <section className="pt-32 pb-12 border-b border-purple-cyber">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]} />
            <h1 className="text-heading-cyber text-5xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-body-cyber text-lg max-w-2xl">
              Find answers to common questions about SEO, digital marketing, and how I can help your business grow.
            </p>
          </div>
        </section>

        {/* FAQ Sections */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {faqData.map((section) => (
              <div key={section.category}>
                <h2 className="text-heading-cyber text-3xl font-bold mb-8">
                  {section.category}
                </h2>
                <div className="space-y-4">
                  {section.items.map((item, index) => (
                    <FAQItem
                      key={index}
                      question={item.question}
                      answer={item.answer}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 border-t border-purple-cyber">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-heading-cyber text-3xl font-bold mb-4">
              Still have questions?
            </h2>
            <p className="text-body-cyber text-lg mb-8">
              Feel free to reach out. I&apos;m happy to discuss your specific situation and provide personalized advice.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-gradient-to-r from-[#5B21B6] via-[#7C3AED] to-[#A855F7] text-white rounded-lg font-semibold hover:opacity-90 smooth-transition"
            >
              Get In Touch
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />

      {/* Schema Markup */}
      <SchemaMarkup
        type="FAQPage"
        data={{
          mainEntity: faqData.map((section) =>
            section.items.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            }))
          ).flat(),
        }}
      />
    </>
  )
}
