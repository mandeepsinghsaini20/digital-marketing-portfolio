import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-mono'
})

export const metadata: Metadata = {
  title: 'Mandeep Singh | Digital Marketing & Performance Marketing Expert',
  description: 'Professional digital marketing services including SEO, performance marketing, ORM, Google Ads, Meta Ads, and freelancing solutions. Helping brands grow with data-driven strategies.',
  keywords: 'Digital Marketing Expert, SEO Services, Performance Marketing, Google Ads Expert, Meta Ads Specialist, ORM Services, Freelance Digital Marketer, Lead Generation, PPC Management',
  authors: [{ name: 'Mandeep Singh' }],
  creator: 'Mandeep Singh',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Mandeep Singh | Digital Marketing & Performance Marketing Expert',
    description: 'Professional digital marketing services including SEO, performance marketing, ORM, Google Ads, Meta Ads, and freelancing solutions.',
    siteName: 'Mandeep Singh - Digital Marketing Expert',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mandeep Singh | Digital Marketing & Performance Marketing Expert',
    description: 'Professional digital marketing services including SEO, performance marketing, ORM, Google Ads, Meta Ads, and freelancing solutions.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
