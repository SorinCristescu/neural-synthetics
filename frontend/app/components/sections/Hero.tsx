'use client'

import {useRef} from 'react'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import StatusIndicator from '../design-system/StatusIndicator'
import ShinyButton from '../design-system/ShinyButton'
import GradientButton from '../design-system/GradientButton'
import SonarWaves from '../design-system/SonarWaves'
import BeamLine from '../design-system/BeamLine'
import LogoMarquee from './LogoMarquee'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const leftColumnRef = useRef<HTMLDivElement>(null)
  const rightColumnRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      // Animate left column content
      const leftElements = leftColumnRef.current?.children
      if (leftElements) {
        gsap.fromTo(
          Array.from(leftElements),
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          },
        )
      }

      // Animate right column SVG
      if (rightColumnRef.current) {
        gsap.fromTo(
          rightColumnRef.current,
          {
            opacity: 0,
            scale: 0.9,
          },
          {
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          },
        )
      }
    },
    {scope: containerRef},
  )

  return (
    <main
      ref={containerRef}
      className="container lg:px-12 min-h-[1100px] flex flex-col lg:flex-row z-10 mr-auto ml-auto pt-0 pr-6 pl-6 relative items-center"
    >
      {/* Left Column: Copy */}
      <div
        ref={leftColumnRef}
        className="lg:w-1/2 flex flex-col lg:py-0 lg:mt-0 w-full mt-36 pt-12 pb-20 justify-center"
      >
        <StatusIndicator text="Agentic System Online" className="mb-8" />

        <h1 className="lg:text-7xl leading-[1.1] text-brand-sky text-glow text-5xl italic tracking-tight font-serif mb-6">
          Architect your autonomous workforce
        </h1>

        <p className="font-sans text-xl lg:text-2xl font-light text-white/70 leading-relaxed tracking-tight max-w-xl mb-12">
          We build custom AI agents and SaaS infrastructure to replace manual operations with
          intelligent, self-evolving workflows.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 gap-x-6 gap-y-6 items-start sm:items-center">
          <ShinyButton>Start Automation</ShinyButton>
          <GradientButton>View Case Studies</GradientButton>
        </div>
      </div>

      {/* Right Column: Abstract UI Visualization with Sonar */}
      <div
        ref={rightColumnRef}
        className="lg:w-1/2 lg:h-[800px] flex w-full h-[500px] relative items-center justify-center"
      >
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
          viewBox="0 0 600 600"
        >
          <defs>
            <linearGradient id="center-glow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Connecting Beams */}
          {/* Group 1 */}
          <BeamLine d="M -50 150 C 100 150, 100 300, 300 300" />
          {/* Group 2 */}
          <BeamLine d="M -50 450 C 100 450, 100 300, 300 300" delay="-1s" />
          {/* Group 3 */}
          <BeamLine d="M 650 100 C 500 100, 500 300, 300 300" delay="-2s" />
          {/* Group 4 */}
          <BeamLine d="M 650 500 C 500 500, 500 300, 300 300" delay="-1.5s" />

          {/* CENTRAL NODE DETAIL */}
          <g transform="translate(300, 300)">
            {/* Ambient Glow */}
            <circle r="120" fill="url(#center-glow)" className="animate-pulse" />

            {/* Sonar Waves */}
            <SonarWaves count={3} />

            {/* Technical Rings */}
            {/* Outer Dashed Ring Slow */}
            <circle
              r="65"
              fill="none"
              stroke="white"
              strokeOpacity="0.1"
              strokeWidth="1"
              strokeDasharray="10 20"
              className="animate-spin-slow"
            />

            {/* Inner Dashed Ring Reverse */}
            <circle
              r="45"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.2"
              strokeWidth="1"
              strokeDasharray="4 6"
              className="animate-spin-slow-reverse"
            />

            {/* Crosshair Markers */}
            <g className="animate-spin-slow" style={{animationDuration: '20s'}}>
              <path d="M -80 0 L -70 0" stroke="white" strokeOpacity="0.2" />
              <path d="M 80 0 L 70 0" stroke="white" strokeOpacity="0.2" />
              <path d="M 0 -80 L 0 -70" stroke="white" strokeOpacity="0.2" />
              <path d="M 0 80 L 0 70" stroke="white" strokeOpacity="0.2" />
            </g>

            {/* Core */}
            <circle r="8" fill="#0A0A0A" stroke="#38BDF8" strokeWidth="2" />
            <circle r="4" fill="#38BDF8" className="animate-pulse-fast" />
          </g>
        </svg>

        {/* Floating Labels */}
        <div className="absolute top-[20%] lg:top-[25%] left-[10%] lg:left-[15%] flex flex-col items-end">
          <span className="text-brand-sky text-xs tracking-widest font-mono opacity-80 mb-1">
            AI AGENT
          </span>
          <div className="h-[1px] w-12 bg-gradient-to-l from-brand-sky to-transparent" />
        </div>

        <div className="absolute bottom-[20%] lg:bottom-[25%] right-[10%] lg:right-[15%] flex flex-col items-start">
          <span className="text-brand-sky text-xs tracking-widest font-mono opacity-80 mb-1">
            DATA-WORKFLOW
          </span>
          <div className="h-[1px] w-12 bg-gradient-to-r from-brand-sky to-transparent" />
        </div>

        {/* Extra Data Decoration */}
        <div className="absolute top-[50%] right-[15%] hidden lg:flex flex-col gap-1">
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-white/20" />
            <div className="w-1 h-1 bg-white/20" />
            <div className="w-1 h-1 bg-brand-sky animate-pulse" />
          </div>
        </div>
      </div>

      {/* Logo Marquee at bottom */}
      <div className="absolute bottom-0 w-[95%]">
        <LogoMarquee />
      </div>
    </main>
  )
}
