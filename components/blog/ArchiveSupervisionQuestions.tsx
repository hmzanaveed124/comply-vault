import Link from 'next/link'

const questions = [
  {
    question: 'What is the difference between a communications archive and a supervisory system?',
    answer: 'An archive retains source records and supports retrieval. A supervisory system records how a firm reviewed those records: the relevant policy, reviewer, decision, rationale and any follow-up. Some platforms provide both functions; assess the evidence each workflow produces rather than relying on the product label.',
  },
  {
    question: 'What should RIA compliance software track and document?',
    answer: 'When choosing RIA compliance software to track and document compliance obligations, map each applicable obligation to a policy, review activity, accountable owner and supporting evidence. For communications review, useful records include source links, coverage limitations, reviewer decisions, remediation deadlines and closure evidence. These are practical evaluation criteria, not a regulatory requirement to buy a particular system.',
  },
  {
    question: 'Does keeping emails prove that a compliance review occurred?',
    answer: 'Retained emails establish what was captured. They do not, by themselves, explain what was reviewed or how an exception was handled. A useful review record links the relevant communication to the reviewer’s assessment and any resulting action. The appropriate depth of documentation depends on the matter and the firm’s policies.',
  },
  {
    question: 'Can an RIA keep its existing archive when adding a supervisory workflow?',
    answer: 'Yes. The firm can retain its archive and add a review workflow that references the underlying records. Check that source links remain accessible, exports preserve enough context, permissions protect client information and missing channels remain visible. Adding a review tool does not establish that the archive meets every applicable retention obligation.',
  },
  {
    question: 'How should an outsourced CCO compare RIA compliance solutions?',
    answer: 'Ask each provider to demonstrate one matter from source capture through review, escalation, remediation and closure. Then inspect separation between client firms, open issues, overdue actions, known coverage gaps and an export another reviewer can understand. Confirm which capabilities are available today and which require integrations or manual work.',
  },
]

/** Article-specific editorial content, rendered on the server for readers and crawlers. */
export function ArchiveSupervisionQuestions() {
  return (
    <section className="mt-10 space-y-6" aria-labelledby="archive-supervision-questions">
      <h2 id="archive-supervision-questions" className="text-2xl font-bold font-display">
        Questions about archives and RIA compliance solutions
      </h2>
      <p className="text-muted-foreground leading-relaxed">
        Compare RIA compliance solutions against the gap you need to close: record retention,
        supervisory review or remediation tracking. Start with your firm’s obligations and
        review process, then test whether the software preserves the evidence behind each decision.
      </p>
      <div className="space-y-6">
        {questions.map(({ question, answer }) => (
          <div key={question}>
            <h3 className="text-lg font-semibold mb-2">{question}</h3>
            <p className="text-muted-foreground leading-relaxed">{answer}</p>
          </div>
        ))}
      </div>
      <p className="text-muted-foreground leading-relaxed">
        For a practical starting point, use the{' '}
        <Link href="/tools/ria-compliance-stack-assessment" className="text-vault-green-600 dark:text-vault-green-400 underline">
          RIA compliance stack assessment
        </Link>{' '}
        to identify workflow gaps, then compare the{' '}
        <Link href="/ria-compliance-software" className="text-vault-green-600 dark:text-vault-green-400 underline">
          supervisory evidence workflow
        </Link>{' '}
        with your current process.
      </p>
      <p className="text-sm text-muted-foreground leading-relaxed">
        Regulatory context: the SEC staff’s{' '}
        <a href="https://www.sec.gov/exams/adviser_compliance_questions" className="underline">
          compliance programme questions
        </a>{' '}
        discuss risk assessment, testing, exception follow-up and review documentation.
        The staff guidance is an evaluation aid; it does not prescribe a software product.
      </p>
    </section>
  )
}
