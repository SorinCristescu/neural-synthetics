'use client'

import {useRef} from 'react'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import StatusIndicator from '../design-system/StatusIndicator'
import TerminalCard from '../cards/TerminalCard'
import OrchestratorCard from '../cards/OrchestratorCard'
import PipelineCard from '../cards/PipelineCard'

gsap.registerPlugin(ScrollTrigger)

export default function ServicesCards() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      // Animate header content
      const headerElements = headerRef.current?.children
      if (headerElements) {
        gsap.fromTo(
          Array.from(headerElements),
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          },
        )
      }

      // Stagger animate cards
      const cards = cardsRef.current?.children
      if (cards) {
        gsap.fromTo(
          Array.from(cards),
          {
            opacity: 0,
            y: 40,
            scale: 0.95,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          },
        )
      }
    },
    {scope: sectionRef},
  )

  return (
    <section
      ref={sectionRef}
      className="flex flex-col overflow-hidden lg:px-12 bg-black/50 w-full z-10 border-white/5 border-t pt-32 pr-6 pb-20 pl-6 relative backdrop-blur-3xl items-center"
    >
      {/* Clean Background Line */}
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Section Header */}
      <div
        ref={headerRef}
        className="flex flex-col z-10 text-center max-w-3xl mb-24 relative items-center"
      >
        {/* Hero-Inspired Vertical Beam Animation */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-48 w-6 overflow-hidden flex justify-center">
          <svg className="h-full w-full" viewBox="0 0 6 192" fill="none">
            <path
              d="M3 0V192"
              stroke="url(#header-beam)"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="beam-line animate-beam opacity-70"
            />
            <defs>
              <linearGradient id="header-beam" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="flex items-center gap-3 mb-8 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <StatusIndicator text="Core Services" />
        </div>

        <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium tracking-tight text-white mb-8">
          The Operating System for{' '}
          <span className="text-6xl md:text-7xl lg:text-8xl italic text-sky-500/60 font-serif">
            Modern Business.
          </span>
        </h2>

        <p className="text-xl text-white/60 leading-relaxed max-w-2xl font-light tracking-tight">
          Deploy custom AI agents, orchestrate complex workflows, and build scalable SaaS products
          with our full-stack engineering studio.
        </p>
      </div>

      {/* Feature Cards Grid */}
      <div
        ref={cardsRef}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 z-10 w-full max-w-7xl relative gap-x-6 gap-y-6"
      >
        <TerminalCard />
        <OrchestratorCard />
        <PipelineCard />
      </div>
    </section>
  )
}
