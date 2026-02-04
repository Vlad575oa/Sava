import type { Metadata } from 'next'
import { Hero } from "@/components/home/Hero";
import { ProductGrid } from "@/components/home/ProductGrid";
import { TechnicalSpecs } from "@/components/home/TechnicalSpecs";
import { BrandStory } from "@/components/home/BrandStory";
import { Footer } from "@/components/layout/Footer";
import { ProductBento } from "@/components/home/ProductBento";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/seo";

import {
  heroContent,
  brandStoryContent,
  productBentoContent,
  productGridContent,
  technicalSpecsContent
} from "@/content/homeContent";

export const metadata: Metadata = {
  title: 'Premium Invisible Ventilation Systems',
  description: 'High-performance concealed ventilation systems designed for modern architectural aesthetics. Linear slot diffusers, concealed grilles, and floor convectors manufactured in Moscow.',
  keywords: [
    'invisible ventilation',
    'linear slot diffusers',
    'concealed grilles',
    'floor convectors',
    'air curtains',
    'architectural HVAC',
    'premium ventilation',
    'Moscow manufacturing',
  ],
  openGraph: {
    title: 'SAVA-LINE | Premium Invisible Ventilation Systems',
    description: 'High-performance concealed ventilation systems designed for modern architectural aesthetics.',
    url: '/',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SAVA-LINE Ventilation Systems',
      },
    ],
  },
  alternates: {
    canonical: '/',
  },
}

export default function Home() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <main className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
        <Hero content={heroContent} />
        <ProductBento content={productBentoContent} />
        <ProductGrid content={productGridContent} />
        <BrandStory content={brandStoryContent} />
        <TechnicalSpecs content={technicalSpecsContent} />
        <Footer />
      </main>
    </>
  );
}
