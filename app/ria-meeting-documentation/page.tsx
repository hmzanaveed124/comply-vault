import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { RiaReadingList } from '@/components/RiaReadingList'
import { SITE_URL } from '@/lib/site'

const title = 'RIA Meeting Documentation & CCO Review | ComplyVault'
const description = 'Turn RIA client meeting recordings into source-linked draft notes, reviewed decisions and documentation packs. Inspect a practical CCO review checklist.'
const url = `${SITE_URL}/ria-meeting-documentation`

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

const steps = [
  ['Define the source', 'Identify the client, meeting date, participants and recording included in the review. Confirm that recording and use of the material follow your firm’s consent and privacy procedures.'],
  ['Inspect the draft', 'Review the proposed topics, recommendations, disclosures, client decisions and follow-ups. Follow the transcript citations to inspect the context before accepting a summary.'],
  ['Resolve questions', 'Correct extraction errors and document what remains uncertain. Missing evidence should remain visible; an AI-generated statement is not a substitute for its source.'],
  ['Record the decision', 'Preserve who reviewed the record, what changed and why it was finalized. Retain unresolved items and the action needed rather than implying that every issue has been closed.'],
  ['Review the export', 'Inspect the documentation pack and its evidence references before using it. Apply your firm’s retention, access and recordkeeping requirements to the final record.'],
]
const checklist = [
  'Meeting identity, date, participants and source recording',
  'Client objectives and material changes discussed',
  'Recommendations and their stated rationale',
  'Fees, risks, alternatives and conflicts actually discussed',
  'Client decisions, qualifications and open questions',
  'Follow-up actions and the responsible person',
  'Transcript citations supporting the note',
  'Corrections, reviewer identity and sign-off history',
]

export default function RiaMeetingDocumentationPage() {
  return (
    <>
      <Navigation />
      <main className="bg-background min-h-screen pt-32 pb-20">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url,
        }) }} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <header className="max-w-3xl">
            <p className="text-vault-green-500 font-semibold mb-4">For advisers, in-house CCOs and outsourced compliance teams</p>
            <h1 className="text-4xl sm:text-5xl font-display font-bold mb-6">RIA meeting documentation with evidence behind the note</h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-6">A useful client meeting record connects what was discussed to what the firm decided. ComplyVault links draft notes to transcript evidence, supports human review and keeps sign-off with the exported documentation.</p>
            <p className="text-muted-foreground mb-8">Recording review and documentation are available today. Preparation and live capture are in preview. This page describes the recording review workflow.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/sample-audit-pack" className="bg-vault-green-500 text-white rounded-xl px-6 py-3 font-semibold">Inspect a sample pack</Link>
              <Link href="/#cta" className="border border-border rounded-xl px-6 py-3 font-semibold">Book a workflow demo</Link>
            </div>
          </header>
          <section>
            <h2 className="text-3xl font-display font-bold mb-6">From recording to a reviewed record</h2>
            <ol className="space-y-6">
              {steps.map(([heading, text], index) => (
                <li key={heading} className="rounded-2xl border border-border bg-card p-6">
                  <h3 className="text-xl font-semibold mb-3">{index + 1}. {heading}</h3>
                  <p className="text-muted-foreground leading-relaxed">{text}</p>
                </li>
              ))}
            </ol>
          </section>
          <section id="review-checklist" className="scroll-mt-28">
            <h2 className="text-3xl font-display font-bold mb-6">A practical CCO meeting review checklist</h2>
            <p className="text-muted-foreground mb-6">Use these prompts to design your firm’s review template. They are an operational starting point, not a universal SEC checklist or a requirement to record every meeting.</p>
            <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
              {checklist.map(item => <li key={item}>{item}</li>)}
            </ul>
            <p className="text-muted-foreground mt-6">Adapt the prompts to the meeting type, your policies and the applicable obligations. Explore the <Link href="/features/configurable-compliance-framework" className="text-vault-green-500 underline">configurable review framework</Link> for examples.</p>
          </section>
          <section>
            <h2 className="text-3xl font-display font-bold mb-6">Connect documentation to the wider compliance program</h2>
            <p className="text-muted-foreground leading-relaxed mb-5">A meeting note supports a specific part of the record. The firm still needs to determine what records it must retain and how its policies operate across communications, advice and review. ComplyVault supports that work; a generated pack does not establish compliance.</p>
            <p className="text-muted-foreground leading-relaxed mb-5">The SEC’s compliance-program guidance asks firms to consider their risks, test controls and preserve supporting information. Use the <a href="https://www.sec.gov/exams/adviser_compliance_questions" className="text-vault-green-500 underline">SEC’s compliance-program questions</a> when evaluating your process. These are staff questions, not a software certification.</p>
            <p className="text-muted-foreground">See how this fits into <Link href="/ria-compliance-software" className="text-vault-green-500 underline">RIA compliance review software</Link>, or <Link href="/contact" className="text-vault-green-500 underline">discuss your firm’s documentation workflow</Link>.</p>
          </section>
          <RiaReadingList />
        </div>
      </main>
      <Footer />
    </>
  )
}
