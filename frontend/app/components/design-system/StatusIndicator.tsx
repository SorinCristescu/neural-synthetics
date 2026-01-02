interface StatusIndicatorProps {
  text: string
  className?: string
}

export default function StatusIndicator({text, className = ''}: StatusIndicatorProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-sky opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-sky" />
      </span>
      <span className="uppercase text-xs text-white/40 tracking-[0.2em] font-mono">{text}</span>
    </div>
  )
}
