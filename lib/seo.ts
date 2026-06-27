import { Metadata } from 'next'

export interface SEOMetadata {
  title: string
  description: string
  keywords?: string[]
  canonical?: string
  ogImage?: string
  ogType?: 'website' | 'article' | 'profile'
  twitterHandle?: string
}

export function generateMetadata(seo: SEOMetadata): Metadata {
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    canonical: seo.canonical,
    openGraph: {
      title: seo.title,
      description: seo.description,
      type: seo.ogType || 'website',
      url: seo.canonical,
      images: seo.ogImage ? [{ url: seo.ogImage, width: 1200, height: 630 }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      creator: seo.twitterHandle || '@mandeepsingh',
      images: seo.ogImage ? [seo.ogImage] : [],
    },
  }
}

export function generateJsonLd(type: string, data: Record<string, any>) {
  return {
    __html: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': type,
      ...data,
    }),
  }
}

export const siteConfig = {
  name: 'Mandeep Singh',
  description: 'AI-Assisted SEO & Digital Marketing Expert',
  url: 'https://mandeepsingh.com',
  email: 'dmmandeepsingh@gmail.com',
  phone: '+91 8837568784',
  instagram: 'https://www.instagram.com/digitalmarketingmandeep',
  whatsapp: 'https://wa.me/918837568784',
  ogImage: '/og-image.jpg',
}
