'use client'

import {useRef} from 'react'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import ShinyButton from '../design-system/ShinyButton'

gsap.registerPlugin(ScrollTrigger)

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const phasesRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  const phases = [
    {
      phase: 'PHASE 01',
      title: 'Discovery & Mapping',
      description:
        'We audit your existing workflows, identify bottlenecks, and map out the neural architecture required to automate your specific business logic.',
      active: true,
    },
    {
      phase: 'PHASE 02',
      title: 'Agent Architecture',
      description:
        'Our engineers build custom LLM-based agents tailored to your data. We define tools, permissions, and guardrails to ensure accuracy.',
      active: false,
    },
    {
      phase: 'PHASE 03',
      title: 'Integration & Testing',
      description:
        'We connect the agents to your live stack (CRM, ERP, Database) and run extensive simulation loops to verify decision-making integrity.',
      active: false,
    },
    {
      phase: 'PHASE 04',
      title: 'Autonomous Evolution',
      description:
        'System deployment. We set up feedback loops where agents learn from edge cases, continuously improving their efficiency over time.',
      active: false,
    },
  ]

  useGSAP(
    () => {
      // Animate header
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

      // Animate timeline phases sequentially
      const phaseElements = phasesRef.current?.children
      if (phaseElements) {
        Array.from(phaseElements).forEach((phase, index) => {
          gsap.fromTo(
            phase,
            {
              opacity: 0,
              x: index % 2 === 0 ? -30 : 30,
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: phase,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
            },
          )
        })
      }

      // Animate CTA box
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          {
            opacity: 0,
            y: 40,
            scale: 0.95,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          },
        )
      }
    },
    {scope: sectionRef},
  )

  return (
    <section ref={sectionRef} className="relative py-32 w-full overflow-hidden">
      {/* Background Grid Fade */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)] pointer-events-none" />

      <div className="container lg:px-12 z-10 mr-auto ml-auto pr-6 pl-6 relative">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center text-center mb-24">
          <span className="text-xs font-mono text-brand-sky uppercase tracking-[0.2em] font-medium mb-4">
            The Methodology
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            From Chaos to <span className="italic text-brand-sky">Clarity</span>
          </h2>
          <p className="text-white/50 max-w-xl">
            Our four-step framework to transition your business from manual operations to autonomous
            efficiency.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-[28px] lg:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2">
            {/* Moving Beam */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-transparent via-brand-sky to-transparent animate-beam-vertical opacity-50" />
          </div>

          <div ref={phasesRef} className="flex flex-col gap-12 lg:gap-24">
            {phases.map((item, index) => (
              <div
                key={index}
                className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
              >
                {/* Dot */}
                <div
                  className={`absolute left-[28px] lg:left-1/2 -translate-x-1/2 z-10 rounded-full ${
                    item.active
                      ? 'w-4 h-4 bg-[#030303] border-2 border-brand-sky shadow-[0_0_15px_rgba(56,189,248,0.5)]'
                      : 'w-3 h-3 bg-[#030303] border border-white/30'
                  }`}
                />

                {/* Content (alternates left/right on desktop) */}
                {index % 2 === 0 ? (
                  <>
                    <div className="pl-16 lg:pl-0 lg:text-right">
                      <div
                        className={`font-mono text-sm mb-2 ${
                          item.active ? 'text-brand-sky' : 'text-white/40'
                        }`}
                      >
                        {item.phase}
                      </div>
                      <h3 className="text-2xl text-white font-medium mb-3">{item.title}</h3>
                      <p className="text-white/50 leading-relaxed text-sm">{item.description}</p>
                    </div>
                    <div className="hidden lg:block" />
                  </>
                ) : (
                  <>
                    <div className="hidden lg:block" />
                    <div className="pl-16 lg:pl-0">
                      <div className="text-white/40 font-mono text-sm mb-2">{item.phase}</div>
                      <h3 className="text-2xl text-white font-medium mb-3">{item.title}</h3>
                      <p className="text-white/50 leading-relaxed text-sm">{item.description}</p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* CTA Box */}
          <div
            ref={ctaRef}
            className="mt-32 relative rounded-3xl overflow-hidden border border-white/10 bg-white/[0.02]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(56,189,248,0.1),transparent_70%)]" />

            <div className="relative z-10 py-20 px-6 text-center flex flex-col items-center">
              <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">
                Ready to replace busywork?
              </h2>
              <p className="text-white/60 max-w-lg mr-auto mb-8 ml-auto">
                Join forward-thinking companies automating their operations with Neural Synthetics.
                Book a discovery call today.
              </p>

              <ShinyButton>Schedule Discovery</ShinyButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
