'use client'

import {type ButtonHTMLAttributes} from 'react'

interface ShinyButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export default function ShinyButton({children, className = '', ...props}: ShinyButtonProps) {
  return (
    <button
      className={`shiny-cta animate-border-spin focus:outline-none ${className}`}
      {...props}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '9999px',
        padding: '1.25rem 2.5rem',
        fontSize: '1rem',
        lineHeight: '1.2',
        fontWeight: '500',
        color: '#ffffff',
        background:
          'linear-gradient(#030303, #030303) padding-box, conic-gradient(from calc(var(--gradient-angle) - var(--gradient-angle-offset)), transparent 0%, #0ea5e9 5%, var(--gradient-shine) 15%, #0ea5e9 30%, transparent 40%, transparent 100%) border-box',
        border: '2px solid transparent',
        boxShadow: 'inset 0 0 0 1px #1a1818',
        outline: 'none',
        cursor: 'pointer',
        isolation: 'isolate',
        outlineOffset: '4px',
        fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
        zIndex: 0,
        // @ts-ignore - CSS custom properties
        '--gradient-angle': '0deg',
        '--gradient-angle-offset': '0deg',
        '--gradient-percent': '20%',
        '--gradient-shine': '#38BDF8',
        '--shadow-size': '2px',
      }}
    >
      {/* Grid pattern overlay */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-40 animate-breathe"
        style={{
          width: 'calc(100% - 6px)',
          height: 'calc(100% - 6px)',
          background:
            'radial-gradient(circle at 2px 2px, white 0.5px, transparent 0) padding-box',
          backgroundSize: '4px 4px',
          backgroundRepeat: 'space',
          maskImage:
            'conic-gradient(from calc(var(--gradient-angle) + 45deg), black, transparent 10% 90%, black)',
          borderRadius: 'inherit',
          pointerEvents: 'none',
        }}
      />

      {/* Shimmer effect */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full aspect-square opacity-60 animate-shimmer"
        style={{
          background: 'linear-gradient(-50deg, transparent, #0ea5e9, transparent)',
          maskImage: 'radial-gradient(circle at bottom, transparent 40%, black)',
          pointerEvents: 'none',
        }}
      />

      {/* Text with glow effect */}
      <span className="relative z-20 inline-block">
        <span
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[-1] opacity-0 transition-opacity duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] animate-breathe"
          style={{
            width: 'calc(100% + 1rem)',
            height: 'calc(100% + 1rem)',
            boxShadow: 'inset 0 -1ex 2rem 4px #0ea5e9',
            borderRadius: 'inherit',
          }}
        />
        {children}
      </span>
    </button>
  )
}
