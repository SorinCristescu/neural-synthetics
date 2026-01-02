'use client'

import {type ButtonHTMLAttributes} from 'react'

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  icon?: React.ReactNode
}

export default function GradientButton({
  children,
  icon,
  className = '',
  ...props
}: GradientButtonProps) {
  return (
    <button
      className={`hover:bg-white/10 hover:text-white transition-all flex text-sm font-medium text-slate-300 bg-white/5 rounded-full pt-3 pr-6 pb-3 pl-6 gap-x-2 gap-y-2 items-center group relative ${className}`}
      style={{
        boxShadow:
          'rgba(0, 0, 0, 0.5) 0px 4px 20px, rgba(255, 255, 255, 0.05) 0px 0px 0px 1px',
        // @ts-ignore - CSS custom properties
        '--border-gradient':
          'linear-gradient(180deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.15))',
        '--border-radius-before': '9999px',
      }}
      {...props}
    >
      <span className="text-sm font-medium tracking-tight">{children}</span>
      {icon ? (
        icon
      ) : (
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
          className="opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
        >
          <path d="M5 12h14"></path>
          <path d="m12 5 7 7-7 7"></path>
        </svg>
      )}
    </button>
  )
}
