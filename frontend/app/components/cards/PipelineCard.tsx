import SpotlightCard from '../design-system/SpotlightCard'

export default function PipelineCard() {
  return (
    <SpotlightCard>
      <h3 className="text-2xl font-semibold tracking-tight text-white mb-4 relative z-10">
        Full-Stack SaaS
      </h3>
      <p className="text-base text-white/50 leading-relaxed mb-12 relative z-10 font-light">
        Launch production-ready applications with robust backends, real-time data, and modern
        frontend frameworks.
      </p>

      {/* Visual: Sequential Pipeline */}
      <div className="relative z-10 mt-auto w-full h-72 rounded-2xl border border-white/10 bg-[#0A0A0A] overflow-hidden flex flex-col items-center justify-center shadow-2xl">
        {/* Grid Background */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* Pipeline Container */}
        <div className="relative w-full max-w-[320px] h-32 animate-float-subtle">
          {/* Connection Line (Track) */}
          <div className="absolute top-1/2 left-[16%] right-[16%] h-[2px] bg-white/10 -translate-y-1/2" />

          {/* Animated Beam */}
          <div className="absolute top-1/2 h-[2px] bg-brand-sky shadow-[0_0_12px_#38BDF8] -translate-y-1/2 animate-pipeline-beam rounded-full z-10" />

          {/* Step 1: Design */}
          <div className="absolute top-1/2 left-[16%] -translate-x-1/2 -translate-y-[35%] flex flex-col items-center gap-3 z-20">
            <div className="w-12 h-12 rounded-xl bg-brand-panel border border-white/10 flex items-center justify-center transition-all duration-300 animate-step-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z" />
              </svg>
            </div>
            <span className="text-[10px] font-mono tracking-widest uppercase text-white/40">
              Design
            </span>
          </div>

          {/* Step 2: Code */}
          <div className="absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-[35%] flex flex-col items-center gap-3 z-20">
            <div className="w-12 h-12 rounded-xl bg-[#0F110E] border border-white/10 flex items-center justify-center transition-all duration-300 animate-step-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <span className="text-[10px] font-mono tracking-widest uppercase text-white/40">
              Build
            </span>
          </div>

          {/* Step 3: Deploy */}
          <div className="absolute top-1/2 left-[84%] -translate-x-1/2 -translate-y-[35%] flex flex-col items-center gap-3 z-20">
            <div className="w-12 h-12 rounded-xl bg-[#0F110E] border border-white/10 flex items-center justify-center transition-all duration-300 animate-step-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white/60"
              >
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
              </svg>
            </div>
            <span className="text-[10px] font-mono tracking-widest uppercase text-white/40">
              Launch
            </span>
          </div>
        </div>
      </div>
    </SpotlightCard>
  )
}
