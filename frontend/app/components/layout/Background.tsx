'use client'

import {useEffect} from 'react'

export default function Background() {
  useEffect(() => {
    // Load Unicorn Studio script dynamically
    if (!window.UnicornStudio) {
      const script = document.createElement('script')
      script.src =
        'https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js'
      script.onload = () => {
        if (window.UnicornStudio && !window.UnicornStudio.isInitialized) {
          window.UnicornStudio.init()
          window.UnicornStudio.isInitialized = true
        }
      }
      document.head.appendChild(script)
    }
  }, [])

  return (
    <>
      {/* Unicorn Studio Canvas Background */}
      <div
        className="fixed top-0 w-full h-screen -z-10"
        style={{
          maskImage: 'linear-gradient(transparent, black 0%, black 80%, transparent)',
        }}
      >
        <div className="absolute w-full h-full left-0 top-0 -z-10">
          <div
            data-us-project="FixNvEwvWwbu3QX9qC3F"
            className="absolute w-full h-full left-0 top-0 -z-10"
          />
        </div>
      </div>

      {/* Grid Background with Radial Mask */}
      <div className="fixed inset-0 grid-bg pointer-events-none z-0" />
    </>
  )
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    UnicornStudio: {
      init: () => void
      isInitialized: boolean
    }
  }
}
