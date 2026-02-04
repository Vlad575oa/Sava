import type { Metadata } from 'next'
import { Manrope, Inter } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'
import { Navbar } from '@/components/layout/Navbar'
import { SmoothScroll } from '@/components/providers/SmoothScroll'
import { JsonLd } from '@/components/seo/JsonLd'
import { generateOrganizationSchema, generateWebSiteSchema } from '@/lib/seo'

const manrope = Manrope({ 
  subsets: ['latin'], 
  variable: '--font-manrope',
  display: 'swap',
  preload: true,
})

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://sava-line.com'),
  title: {
    default: 'SAVA-LINE | Premium Invisible Ventilation Systems',
    template: '%s | SAVA-LINE',
  },
  description: 'High-performance concealed ventilation systems designed for modern architectural aesthetics. Ukrainian engineering meets minimalist design.',
  keywords: [
    'ventilation systems',
    'air diffusers',
    'linear slot diffusers',
    'concealed grilles',
    'floor convectors',
    'HVAC solutions',
    'architectural ventilation',
    'invisible ventilation',
    'premium air systems',
  ],
  authors: [{ name: 'SAVA-LINE' }],
  creator: 'SAVA-LINE',
  publisher: 'SAVA-LINE',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'SAVA-LINE',
    title: 'SAVA-LINE | Premium Invisible Ventilation Systems',
    description: 'High-performance concealed ventilation systems designed for modern architectural aesthetics.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SAVA-LINE Ventilation Systems',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SAVA-LINE | Premium Invisible Ventilation Systems',
    description: 'High-performance concealed ventilation systems designed for modern architectural aesthetics.',
    images: ['/og-image.jpg'],
    creator: '@savaline',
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
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const organizationSchema = generateOrganizationSchema();
  const websiteSchema = generateWebSiteSchema();

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body className={cn(manrope.variable, inter.variable, "bg-background text-foreground antialiased selection:bg-white/20")}>
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <SmoothScroll>
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
