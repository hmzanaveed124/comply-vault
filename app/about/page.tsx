import { Metadata } from 'next'
import { Target, Heart, Zap, Shield, Users, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About ComplyVault | RIA Documentation & Review',
  description: 'Meet the founder of ComplyVault and learn how source-linked documentation, human review and supervisory decisions shape our software for RIA teams.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
}

const values = [
  {
    icon: Shield,
    title: 'Security First',
    description: 'We handle sensitive financial data. Security isn\'t a feature—it\'s our foundation.',
  },
  {
    icon: Zap,
    title: 'Speed Matters',
    description: 'Compliance shouldn\'t slow you down. We\'re obsessed with making documentation fast.',
  },
  {
    icon: Heart,
    title: 'Human-in-the-Loop',
    description: 'AI assists, humans decide. We believe in augmenting expertise, not replacing it.',
  },
  {
    icon: Users,
    title: 'Built for RIAs',
    description: 'We\'re not building generic software. Every feature is designed for the RIA compliance workflow.',
  },
]

const stats = [
  { value: 'Source', label: 'Inspect transcript evidence' },
  { value: 'Review', label: 'Correct the draft' },
  { value: 'Sign off', label: 'Record the decision' },
  { value: 'Export', label: 'Keep the documentation together' },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-vault-green-900 via-vault-green-800 to-vault-green-900 pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8 transition-colors"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display text-white mb-6">
            Compliance documentation,{' '}
            <span className="text-vault-coral-300">simplified.</span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            We're building the tools that help RIA firms spend less time on paperwork 
            and more time with their clients.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-start gap-4 mb-8">
          <div className="w-12 h-12 bg-vault-green-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <Target className="w-6 h-6 text-vault-green-500" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Client conversations contain decisions, disclosures and commitments that deserve a clear record. Our mission is to help advisers and compliance teams preserve that context and inspect the evidence behind it.
            </p>
          </div>
        </div>
        
        <div className="bg-muted/30 rounded-2xl p-8 border border-border">
          <p className="text-lg text-foreground leading-relaxed mb-6">
            <strong>The problem:</strong> Meeting notes, source recordings and supervisory decisions can become disconnected. A later reviewer then has to reconstruct what was said, what changed and why a record was approved.
          </p>
          <p className="text-lg text-foreground leading-relaxed mb-6">
            <strong>Our approach:</strong> Connect draft notes to transcript passages, preserve corrections and record CCO sign-off alongside the documentation. AI assists with the draft; your firm remains responsible for its conclusions.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're not building AI that replaces compliance officers. We're building tools that make them 
            faster, more consistent, and more confident. Human-in-the-loop, always.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-muted/30 border-y border-border py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-vault-green-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold mb-6">Built for the people responsible for the record</h2>
        <p className="text-lg text-muted-foreground mb-6">Advisers need useful notes and clear follow-ups. In-house and outsourced CCOs need to inspect the evidence, challenge a draft and preserve their review decisions. ComplyVault brings those tasks into a connected documentation workflow.</p>
        <p className="text-muted-foreground mb-6">Recording review and documentation are available today. Preparation and live capture are in preview. A documentation pack supports review; it does not certify that advice or a firm is compliant.</p>
        <div className="flex flex-wrap gap-6 text-vault-green-500 underline">
          <Link href="/ria-compliance-software">RIA compliance review</Link>
          <Link href="/ria-meeting-documentation">Meeting documentation</Link>
          <Link href="/contact">Discuss your workflow</Link>
        </div>
      </section>
      {/* Values */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground text-center mb-12">What We Believe</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl p-8 border border-border hover:border-vault-green-500/30 transition-colors"
            >
              <div className="w-12 h-12 bg-vault-green-500/10 rounded-xl flex items-center justify-center mb-4">
                <value.icon className="w-6 h-6 text-vault-green-500" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-3xl font-bold text-foreground text-center mb-12">The Team</h2>
        <div className="bg-card rounded-2xl p-8 border border-border text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-vault-green-500 to-vault-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl font-bold text-white">H</span>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-1">Hamza Malik</h3>
          <p className="text-vault-green-500 font-medium mb-4">Founder</p>
          <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
            Building COMPLY VAULT LTD to solve the compliance documentation problem for RIA firms. 
            Previously worked on enterprise software and AI applications.
          </p>
          <p className="text-sm text-muted-foreground mt-3">
            COMPLY VAULT LTD is a registered company in the UK (Company No. 16889706).
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <a 
              href="https://www.linkedin.com/in/hamzanaveedmalik" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-vault-green-500 transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-muted-foreground/30">•</span>
            <a 
              href="https://x.com/complyvaultco" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-vault-green-500 transition-colors"
            >
              X / Twitter
            </a>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-br from-vault-green-900 via-vault-green-800 to-vault-green-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to see it in action?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Book a demo and see how ComplyVault can transform your compliance workflow.
          </p>
          <Link
            href="/#cta"
            className="inline-flex items-center gap-2 bg-white text-vault-green-700 font-semibold px-8 py-4 rounded-xl hover:bg-vault-green-50 transition-colors shadow-xl text-lg group"
          >
            Book a Demo
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  )
}
