export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Browser Privacy
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Block Unwanted{" "}
          <span className="text-[#58a6ff]">AI Model</span> Installations
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Browsers silently download gigabytes of AI models without your consent.
          Chrome AI Blocker stops them cold and shows you exactly what was blocked.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors"
          >
            Get Started — $5/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <p className="mt-4 text-sm text-[#8b949e]">
          Works on Chrome, Edge, and Brave. Cancel anytime.
        </p>
      </section>

      {/* Stats bar */}
      <section className="border-y border-[#21262d] bg-[#161b22]">
        <div className="max-w-3xl mx-auto px-6 py-6 grid grid-cols-3 gap-4 text-center">
          {[
            ["12+", "AI Models Blocked"],
            ["4.2 GB", "Avg Data Saved/mo"],
            ["100%", "Open Audit Log"]
          ].map(([val, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-[#58a6ff]">{val}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10">One plan. Everything included.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-3">
            Pro
          </div>
          <div className="text-5xl font-bold text-white mb-1">
            $5
            <span className="text-xl font-normal text-[#8b949e]">/mo</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">per user, billed monthly</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Browser extension for Chrome, Edge & Brave",
              "Real-time AI download blocking",
              "Bandwidth usage dashboard",
              "Detailed block audit log",
              "Email alerts for blocked attempts",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Start Blocking Now
          </a>
          <p className="text-xs text-[#8b949e] mt-3">No contracts. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "Which AI models does it block?",
              a: "Chrome AI Blocker intercepts downloads from Chrome's built-in Gemini Nano, Edge's Phi models, and other browser-bundled AI runtimes — stopping them before they consume your bandwidth."
            },
            {
              q: "Will it break my browser?",
              a: "No. The extension only blocks background AI model downloads. All normal browsing, streaming, and web app functionality remains completely unaffected."
            },
            {
              q: "Is my data private?",
              a: "Yes. The extension runs locally in your browser. Only anonymized block counts are sent to your dashboard — no URLs, no page content, no personal data."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Chrome AI Blocker. All rights reserved.
      </footer>
    </main>
  );
}
