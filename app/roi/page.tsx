import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { Footer } from '@/components/Footer'
import { Navigation } from '@/components/Navigation'

import { RoiPageClient } from './roi-page-client'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'ROI Calculator | ComplyVault',
  description:
    'See how much time and money your practice loses to manual meeting documentation. Enter your numbers and get instant results.',
  alternates: { canonical: `${SITE_URL}/roi` },
}

export default function RoiPage(): ReactElement {
  return (
    <main className="relative">
      <Navigation />
      <RoiPageClient />
      <Footer />
    </main>
  )
}
