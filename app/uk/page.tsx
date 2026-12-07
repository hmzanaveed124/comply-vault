import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { TrustedBy } from '@/components/TrustedBy'
import { PainPoints } from '@/components/PainPoints'
import { ROIStats } from '@/components/ROIStats'
import { Outputs } from '@/components/Outputs'
import { Features } from '@/components/Features'
import { WhoItsFor } from '@/components/WhoItsFor'
import { HowItWorks } from '@/components/HowItWorks'
import { Security } from '@/components/Security'
import { FAQ } from '@/components/FAQ'
import { CTA } from '@/components/CTA'
import { Footer } from '@/components/Footer'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'FCA Compliance Software for UK Financial Services | Comply Vault',
  description: 'FCA compliance software for UK financial services firms. Turn meeting recordings into FCA review-ready file notes with evidence linking, supervision workflows, and complete audit trails.',
  alternates: {
    canonical: `${SITE_URL}/uk`,
    languages: {
      'en-GB': `${SITE_URL}/uk`,
      'en-US': SITE_URL,
      'x-default': SITE_URL,
    },
  },
}

export default function UKHomePage() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <TrustedBy />
      <PainPoints />
      <ROIStats />
      <Outputs />
      <Features />
      <WhoItsFor />
      <HowItWorks />
      <Security />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
