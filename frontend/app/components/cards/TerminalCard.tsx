import SpotlightCard from '../design-system/SpotlightCard'

export default function TerminalCard() {
  return (
    <SpotlightCard>
      <h3 className="text-2xl font-semibold tracking-tight text-white mb-4 relative z-10">
        Autonomous Agents
      </h3>
      <p className="text-base text-white/50 leading-relaxed mb-12 relative z-10 font-light">
        Deploy intelligent workers that navigate your software stack to execute complex tasks
        without human intervention.
      </p>

      {/* Visual: Agent Terminal UI */}
      <div className="relative z-10 mt-auto w-full h-72 rounded-2xl border border-white/10 bg-[#0A0A0A] overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-2 opacity-50">
            <div className="w-2 h-2 rounded-full bg-red-500/40" />
            <div className="w-2 h-2 rounded-full bg-yellow-500/40" />
            <div className="w-2 h-2 rounded-full bg-green-500/40" />
          </div>
          <span className="text-xs text-white/30 font-mono">AGENT_CLI v3.0</span>
        </div>
        {/* Body */}
        <div className="p-6 flex flex-col gap-4 relative h-full font-mono text-[11px]">
          <div className="absolute top-0 right-0 bottom-0 left-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />

          {/* User Command */}
          <div className="flex gap-2 items-center text-white/60 relative z-10">
            <span className="text-brand-sky">➜</span>
            <span>Analyze lead quality for "Acme Corp"</span>
          </div>

          {/* System Output */}
          <div className="flex flex-col gap-2 mt-2 relative z-10">
            <div className="text-white/40">&gt; Scraping LinkedIn profiles...</div>
            <div className="text-white/40">&gt; Checking revenue data via Clearbit...</div>
            <div className="text-emerald-500/80">&gt; Revenue: $10M-50M (Qualified)</div>
            <div className="text-emerald-500/80">&gt; Tech Stack: HubSpot, AWS, Stripe</div>
          </div>

          <div className="mt-2 p-3 bg-white/5 border border-white/10 rounded border-l-2 border-l-brand-sky relative z-10">
            <div className="flex justify-between items-center mb-1">
              <span className="text-brand-sky font-semibold">High Priority Lead (94/100)</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-sky/20 text-brand-sky">
                AUTO-ENROLLED
              </span>
            </div>
            <span className="text-white/40">Added to "Enterprise Sequence" in HubSpot.</span>
          </div>
        </div>
      </div>
    </SpotlightCard>
  )
}
