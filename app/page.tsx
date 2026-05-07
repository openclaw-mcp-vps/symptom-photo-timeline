export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          Health Tracking
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Track Visual Health Symptoms<br />with a Photo Timeline
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Upload photos with notes to build a visual record of skin conditions, injuries, or chronic symptoms. Share with your doctor or keep it private.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Tracking — $9/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No credit card stored.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-6 mb-20 text-center">
        {[
          { icon: '📷', label: 'Secure Photo Upload', desc: 'End-to-end encrypted storage' },
          { icon: '📅', label: 'Visual Timeline', desc: 'See progression at a glance' },
          { icon: '🩺', label: 'Doctor Sharing', desc: 'Generate shareable reports' }
        ].map((f) => (
          <div key={f.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl mb-2">{f.icon}</div>
            <div className="text-white font-semibold text-sm mb-1">{f.label}</div>
            <div className="text-[#8b949e] text-xs">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$9</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited photo uploads',
              'Visual symptom timeline',
              'Add notes & tags per entry',
              'Shareable doctor reports',
              'Private & encrypted storage',
              'Export to PDF'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Is my health data private?',
              a: 'Yes. All photos and notes are encrypted at rest and in transit. Only you can access your data unless you choose to share a report.'
            },
            {
              q: 'Can I share my timeline with my doctor?',
              a: 'Absolutely. You can generate a shareable link or export a PDF report to bring to appointments.'
            },
            {
              q: 'What types of conditions can I track?',
              a: 'Any visual symptom — rashes, eczema, psoriasis, wound healing, bruising, swelling, and more. If you can photograph it, you can track it.'
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-white font-semibold mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-[#8b949e] text-xs">
        <p>© {new Date().getFullYear()} Symptom Photo Timeline. All rights reserved.</p>
      </footer>
    </main>
  )
}
