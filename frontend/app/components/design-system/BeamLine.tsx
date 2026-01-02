interface BeamLineProps {
  d: string
  delay?: string
  className?: string
}

export default function BeamLine({d, delay = '0s', className = ''}: BeamLineProps) {
  return (
    <g>
      {/* Base path */}
      <path d={d} fill="none" stroke="white" strokeWidth="1" className="opacity-[0.08]" />
      {/* Animated beam */}
      <path
        d={d}
        fill="none"
        stroke="#38BDF8"
        strokeWidth="1.5"
        strokeDasharray="80 1000"
        strokeDashoffset="1000"
        strokeLinecap="round"
        className={`animate-beam opacity-60 ${className}`}
        style={{animationDelay: delay}}
      />
    </g>
  )
}
