import SonarWaves from '../design-system/SonarWaves'

export default function OrchestratorCard() {
  return (
    <div className="relative flex flex-col p-[1px] rounded-[32px] overflow-hidden lg:-mt-8 lg:mb-8 z-20 group spotlight-card">
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent rounded-[32px]" />
      <div className="absolute inset-0 bg-[#050505] rounded-[31px] m-[1px] overflow-hidden">
        {/* Inner Spotlight Background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
          style={{
            background:
              'radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255, 255, 255, 0.06), transparent 40%)',
          }}
        />
      </div>

      {/* Spotlight Border Overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[32px] border border-brand-sky/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-50"
        style={{
          maskImage:
            'radial-gradient(300px circle at var(--mouse-x) var(--mouse-y), black, transparent)',
        }}
      />

      <div className="relative z-10 flex flex-col h-full p-10 group">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative">
            <div className="absolute inset-0 bg-brand-sky/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-brand-sky relative z-10"
            >
              <rect width="8" height="8" x="3" y="3" rx="2" />
              <rect width="8" height="8" x="13" y="13" rx="2" />
              <path d="M7 11v4a2 2 0 0 0 2 2h4" />
            </svg>
          </div>
          <h3 className="text-2xl font-semibold tracking-tight text-white group-hover:text-white transition-colors">
            Neural Orchestration
          </h3>
        </div>
        <p className="text-base text-white/50 leading-relaxed mb-12 font-light group-hover:text-white/70 transition-colors">
          End-to-end automation connecting your CRM, Database, and Payment gateways into a unified
          nervous system.
        </p>

        {/* Visual: Node Graph & Data Flow */}
        <div className="mt-auto relative w-full h-80 flex items-center justify-center">
          {/* Animated Background Noodles & Beams */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-0"
            viewBox="0 0 400 320"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="smart-beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Path 1: Top Right into Center */}
            <path
              d="M420,40 C320,40 280,160 200,160"
              fill="none"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="1"
            />
            <path
              d="M420,40 C320,40 280,160 200,160"
              fill="none"
              stroke="url(#smart-beam-grad)"
              strokeWidth="1.5"
              strokeDasharray="100 1000"
              strokeLinecap="round"
              className="animate-beam"
            />

            {/* Path 2: Bottom Left into Center */}
            <path
              d="M-20,280 C80,280 120,160 200,160"
              fill="none"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="1"
            />
            <path
              d="M-20,280 C80,280 120,160 200,160"
              fill="none"
              stroke="url(#smart-beam-grad)"
              strokeWidth="1.5"
              strokeDasharray="80 1000"
              strokeLinecap="round"
              className="animate-beam"
              style={{animationDuration: '4s'}}
            />

            {/* Path 3: Vertical Drop */}
            <path
              d="M200,0 L200,160"
              fill="none"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
          </svg>

          {/* Clean Sonar Rings */}
          <div className="absolute w-96 h-96 border border-brand-sky/5 rounded-full animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite] opacity-10" />
          <div className="absolute w-80 h-80 border border-white/5 rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] opacity-20 delay-700" />

          {/* Outer Rotating Ring with Detail */}
          <div className="absolute w-64 h-64 border border-white/5 rounded-full animate-[spin_40s_linear_infinite]">
            <div className="absolute top-1/2 -right-1 w-2 h-2 bg-white/10 rounded-full" />
            <div className="absolute top-1/2 -left-1 w-2 h-2 bg-white/10 rounded-full" />
          </div>

          {/* Inner Dashed Ring */}
          <div className="absolute w-44 h-44 border border-white/5 rounded-full animate-[spin_20s_linear_infinite_reverse] border-dashed" />

          {/* Active Glow Ring */}
          <div className="absolute w-36 h-36 border border-brand-sky/20 rounded-full animate-[spin_15s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-brand-sky mt-[-3px] rounded-full shadow-[0_0_10px_rgba(56,189,248,1)]" />
          </div>

          {/* Orbiting Elements */}
          <div className="absolute w-60 h-60 animate-[spin_30s_linear_infinite]">
            {/* Node: Database */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#050505] p-2.5 rounded-full border border-white/10 group-hover:border-brand-sky/30 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.1)] transition-all duration-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white/40 group-hover:text-brand-sky transition-colors"
              >
                <ellipse cx="12" cy="5" rx="9" ry="3" />
                <path d="M3 5V19A9 3 0 0 0 21 19V5" />
                <path d="M3 12A9 3 0 0 0 21 12" />
              </svg>
            </div>
            {/* Node: API */}
            <div className="absolute bottom-0 right-1/2 translate-x-1/2 translate-y-1/2 bg-[#050505] p-2.5 rounded-full border border-white/10 group-hover:border-brand-sky/30 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.1)] transition-all duration-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white/40 group-hover:text-brand-sky transition-colors"
              >
                <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.07.03-.13.05-.2 1.5-1.3 3-5.2 7-8.4s5.2-3.2 2.6-6.8c.9.2 1.8.7 2.5 1.6 .34.41.67.83 1 1.28" />
                <path d="M18 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
              </svg>
            </div>
          </div>

          {/* Central Hub */}
          <div className="z-10 flex group-hover:border-brand-sky/40 transition-colors duration-500 bg-[#0F110E] w-24 h-24 border-white/10 border rounded-3xl relative items-center justify-center overflow-hidden shadow-2xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white relative z-20 group-hover:text-brand-sky transition-colors duration-500"
            >
              <rect width="16" height="16" x="4" y="4" rx="2" />
              <rect width="6" height="6" x="9" y="9" rx="1" />
              <path d="M15 2v2" />
              <path d="M15 20v2" />
              <path d="M2 15h2" />
              <path d="M2 9h2" />
              <path d="M20 15h2" />
              <path d="M20 9h2" />
              <path d="M9 2v2" />
              <path d="M9 20v2" />
            </svg>
            {/* Scanner Effect */}
            <div className="animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite] absolute inset-0 bg-brand-sky/20 rounded-3xl z-0" />
          </div>
        </div>
      </div>
    </div>
  )
}
