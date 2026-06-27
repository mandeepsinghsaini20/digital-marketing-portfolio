import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    template: '%s | Mandeep Singh - AI-Assisted SEO & Digital Marketing',
    default: 'Mandeep Singh - AI-Assisted SEO & Digital Marketing Expert',
  },
  description:
    'Premium AI-assisted SEO and digital marketing services. Specialized in on-page SEO, off-page SEO, technical SEO, keyword research, and performance marketing.',
  keywords: [
    'AI-assisted SEO',
    'digital marketing',
    'on-page SEO',
    'off-page SEO',
    'technical SEO',
    'keyword research',
    'content marketing',
    'email marketing',
  ],
  authors: [{ name: 'Mandeep Singh' }],
  creator: 'Mandeep Singh',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mandeepsingh.com',
    title: 'Mandeep Singh - AI-Assisted SEO & Digital Marketing Expert',
    description:
      'Premium AI-assisted SEO and digital marketing services. Specialized in on-page SEO, off-page SEO, technical SEO, keyword research, and performance marketing.',
    siteName: 'Mandeep Singh - SEO & Digital Marketing',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mandeep Singh - AI-Assisted SEO & Digital Marketing Expert',
    description:
      'Premium AI-assisted SEO and digital marketing services. Specialized in on-page SEO, off-page SEO, technical SEO, keyword research, and performance marketing.',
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
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#09090F',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
