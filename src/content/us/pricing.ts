export const usPricingContent = {
  hero: {
    title: 'A clearer review process. A smaller monthly bill.',
    description: 'RIA compliance review from $59 per firm, per month. Meeting notes, policy-linked findings and evidence exports in one bundle.',
  },
  plans: [
    {
      id: 'starter', name: 'Solo', price: 59, unit: '/firm/month',
      description: 'For an independent advisor getting a repeatable review process in place.',
      billing: 'One firm · billed monthly', recommended: false,
      cta: 'Request Solo pilot',
      features: ['1 user', '10 meetings processed per month', 'Zoom connection & automatic import', 'The complete review & evidence bundle', 'Standard onboarding included', 'Email support'],
    },
    {
      id: 'team', name: 'Team', price: 199, unit: '/firm/month',
      description: 'For an RIA team sharing review, follow-up and oversight.',
      billing: 'One firm · billed monthly', recommended: true,
      cta: 'Request Team pilot',
      features: ['Up to 10 users included', '50 meetings processed per month', 'Everything in Solo', 'Team roles & permissions', 'Priority email support'],
    },
    {
      id: 'partner', name: 'CCO Partner', price: 149, unit: '/client firm/month',
      description: 'For outsourced CCOs bringing three or more client firms.',
      billing: '3-firm minimum · $447/month total to start', recommended: false,
      cta: 'Discuss a partner pilot',
      features: ['Team bundle for each client firm', 'Up to 10 users per client firm', '50 meetings processed per client firm/month', 'Separate workspace for each firm', 'Coordinated onboarding for your portfolio'],
    },
  ],
  bundle: [
    { title: 'Connect Zoom. Capture automatically.', description: 'Connect your Zoom account securely with OAuth to import available cloud recordings automatically. Manual audio, video or transcript upload is also supported for meetings from any platform.' },
    { title: 'Review what needs attention', description: 'Use a priority review queue and findings linked to your firm’s policies.' },
    { title: 'Document the follow-through', description: 'Track remediation and keep review decisions connected to their supporting evidence.' },
    { title: 'Find and share the evidence', description: 'Ask ComplyVault questions about indexed records and export evidence packs for review.' },
  ],
  faqs: [
    {
      question: 'How does the free 14-day pilot work?',
      answer: 'Request a pilot using the form below. We will arrange a guided setup for one firm, with up to 5 meetings processed over 14 days, so you can test the review and evidence workflow. No card is required and the pilot does not automatically become a paid subscription. You choose a paid plan only if you want to continue.',
    },
    {
      question: 'Is the price per user or per firm?',
      answer: 'Solo is $59 per firm per month for 1 user and 10 meetings processed. Team is $199 per firm per month for up to 10 users and 50 meetings processed. There is no additional seat charge within those limits. All prices are in USD; applicable taxes are additional.',
    },
    {
      question: 'Can I connect Zoom instead of uploading meetings?',
      answer: 'Yes. Zoom OAuth connection and automatic import of available cloud recordings are included in every plan. A workspace owner connects Zoom in the app’s Integrations page and authorizes the required permissions. Your Zoom account must support cloud recording and recording must be enabled for the meetings you want imported. This connection imports recorded meetings; it does not send a bot into calls. You can also upload audio, video or transcripts manually from any meeting platform. Both import methods use the same meeting allowance.',
    },
    {
      question: 'What is included in the review & evidence bundle?',
      answer: 'Every plan includes meeting transcripts and source-linked notes, the priority review queue, policy-linked findings, remediation tracking, Ask ComplyVault over indexed records, and evidence exports. Team adds shared access and roles. Your team makes the final review decisions.',
    },
    {
      question: 'How does CCO Partner pricing work?',
      answer: 'CCO Partner costs $149 per client firm per month with a minimum of 3 paid client firms, so the starting monthly total is $447. Each firm receives the Team bundle, up to 10 users and 50 meetings processed per month in its own workspace. For example, 5 firms cost $745 per month. We agree the participating firms and setup with you before billing begins.',
    },
    {
      question: 'Are there setup fees or a long-term commitment?',
      answer: 'Standard onboarding is included in all plans. Paid plans are billed monthly with no annual commitment. Cancel before your next renewal; access continues to the end of the paid period. Custom integrations or migration work are scoped and quoted separately before you agree to them.',
    },
    {
      question: 'What counts towards my meeting allowance, and what if I need more?',
      answer: 'Meetings imported from Zoom and meetings uploaded manually both count towards your monthly processing allowance. Manual uploads support audio, video or transcripts; media formats include MP3, MP4, WAV and M4A, up to 500MB per file. Monthly meeting allowances do not roll over. If you need more capacity, contact us to agree a larger allowance before processing additional meetings; we do not automatically charge overage fees.',
    },
    {
      question: 'Does this replace our archive or compliance officer?',
      answer: 'ComplyVault supports your review and evidence workflow alongside your existing systems. It does not replace your required books-and-records archive, legal advice or your compliance officer’s judgment. Coverage depends on the sources connected and indexed; unindexed channels are not treated as reviewed.',
    },
  ],
  enterprise: {
    title: 'Need more capacity or a custom integration?',
    description: 'Tell us your firm count, meeting volume and integration requirements. We will agree the scope and price with you before work begins.',
  },
}
