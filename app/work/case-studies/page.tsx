import type { Metadata } from 'next'
import '@/app/wv.css'
import '@/components/wv/work-sub/work-sub.css'
import { wvFonts } from '@/components/wv/fonts'
import { ScrollProgress } from '@/components/wv/ui'
import { SITE_URL } from '@/config/site'
import { CaseStudiesPageContent } from './CaseStudiesPageContent'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${SITE_URL}/work/case-studies#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/work` },
    { '@type': 'ListItem', position: 3, name: 'Case Studies', item: `${SITE_URL}/work/case-studies` },
  ],
}

export const metadata: Metadata = {
  title: 'Case Studies | AI Automation & Web Development Results | Website Vikreta',
  description:
    'See how Website Vikreta helps businesses improve efficiency, automate workflows, and build high-performance websites through real client projects.',
  keywords: [
    'AI automation case studies',
    'web development case studies',
    'client success stories',
    'workflow automation examples',
    'Website Vikreta results',
  ],
  openGraph: {
    title: 'Case Studies | AI Automation & Web Development Results | Website Vikreta',
    description:
      'See how Website Vikreta helps businesses improve efficiency, automate workflows, and build high-performance websites through real client projects.',
    url: `${SITE_URL}/work/case-studies`,
    siteName: 'Website Vikreta',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Case Studies | Website Vikreta',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Case Studies | AI Automation & Web Development Results | Website Vikreta',
    description:
      'See how Website Vikreta helps businesses improve efficiency, automate workflows, and build high-performance websites.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: `${SITE_URL}/work/case-studies`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function CaseStudiesPage() {
  return (
    <div className={`wv wv-shell wv-ws ${wvFonts}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <CaseStudiesPageContent />
    </div>
  )
}
