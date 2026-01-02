interface SonarWavesProps {
  count?: number
  className?: string
}

export default function SonarWaves({count = 3, className = ''}: SonarWavesProps) {
  const waves = Array.from({length: count}, (_, i) => i)

  return (
    <>
      {waves.map((index) => (
        <circle
          key={index}
          r="20"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1"
          opacity="0.5"
          className={`animate-sonar ${
            index === 1 ? 'delay-1000' : index === 2 ? 'delay-2000' : ''
          } ${className}`}
        />
      ))}
    </>
  )
}
