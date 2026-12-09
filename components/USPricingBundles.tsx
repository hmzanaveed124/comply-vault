import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { usPricingContent as content } from '@/src/content/us/pricing'
import { DemoForm } from '@/components/DemoForm'

export function USPricingBundles() {
  return (
    <>
      <section aria-label="Monthly pricing plans" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="bg-card border border-border shadow-xl rounded-3xl p-6 sm:p-8">
          <p className="text-center font-medium mb-8">Monthly billing · Standard setup included · Cancel before your next renewal</p>
          <div className="grid lg:grid-cols-3 gap-6">
            {content.plans.map(plan => (
              <article key={plan.id} className={`flex flex-col rounded-2xl border p-6 sm:p-8 ${plan.recommended ? 'border-primary bg-primary/5' : 'border-border'}`}>
                <div className="min-h-8 mb-3">
                  {plan.recommended && <span className="inline-block rounded-full bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold">Recommended for teams</span>}
                </div>
                <h2 className="text-2xl font-bold mb-3">{plan.name}</h2>
                <p className="text-muted-foreground min-h-20 mb-5">{plan.description}</p>
                <p className="mb-2"><span className="text-5xl font-bold tracking-tight">${plan.price}</span><span className="block text-muted-foreground mt-2">{plan.unit}</span></p>
                <p className="text-sm text-muted-foreground min-h-12 mb-5">{plan.billing}</p>
                <Link href="#pilot" className="block text-center rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary px-4 py-3 font-semibold mb-7">{plan.cta}</Link>
                <ul className="space-y-4">
                  {plan.features.map(feature => <li key={feature} className="flex gap-3"><CheckCircle2 aria-hidden="true" className="w-5 h-5 flex-shrink-0 mt-0.5 text-vault-green-500" /><span>{feature}</span></li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-7">Prices in USD, plus applicable taxes. Custom integration and migration work quoted separately.</p>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-labelledby="bundle-heading">
        <h2 id="bundle-heading" className="text-3xl font-bold text-center mb-4">One review &amp; evidence bundle. Included in every plan.</h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">Start with the whole workflow. Choose your plan by team size and meeting volume.</p>
        <div className="grid sm:grid-cols-2 gap-6">
          {content.bundle.map(item => <div key={item.title} className="rounded-2xl border border-border bg-card p-6"><h3 className="text-xl font-semibold mb-3">{item.title}</h3><p className="text-muted-foreground">{item.description}</p></div>)}
        </div>
        <div className="text-center mt-8"><Link href="/sample-audit-pack" className="text-primary underline underline-offset-4 font-medium">See a sample evidence pack</Link></div>
      </section>
      <section id="pilot" className="scroll-mt-24 bg-vault-green-900 py-16" aria-labelledby="pilot-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div className="text-white">
            <p className="text-vault-coral-300 font-semibold mb-4">Try the workflow before you subscribe</p>
            <h2 id="pilot-heading" className="text-3xl sm:text-4xl font-bold mb-5">Your first review cycle, on us.</h2>
            <p className="text-lg text-white/80 mb-6">A free, guided 14-day pilot for one firm, with up to 5 meetings processed. We help you set up, review findings and build your first evidence pack.</p>
            <p className="font-medium mb-4">No card required. No automatic subscription.</p>
            <p className="text-white/80">Request a pilot and we will arrange your start date. Mention Solo, Team or CCO Partner in your message so we can tailor the walkthrough.</p>
          </div>
          <DemoForm requestType="pilot" description="Tell us about your firm. We will contact you to arrange your free 14-day pilot." />
        </div>
      </section>
    </>
  )
}
