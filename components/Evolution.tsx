'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { FadeUp } from '@/components/ui/FadeUp'

const phases = [
  {
    label: 'Early',
    period: 'GPT-3.5 era',
    description: 'Logic blocks, simple implementations. AI as autocomplete.',
    color: 'rgba(165,180,252,0.3)',
  },
  {
    label: "Jun '25",
    period: 'HITL · Full Apps',
    description: 'Full apps. Human-in-the-loop workflow. Claude Code adopted.',
    color: 'rgba(165,180,252,0.6)',
  },
  {
    label: "Oct '25",
    period: 'No-Code',
    description: 'Senior engineer + AI junior. 180k lines. Entire IT dept.',
    color: '#a5b4fc',
  },
  {
    label: 'Now ↑',
    period: 'Full Agentic',
    description: 'Harness-driven codegen. Monitoring, support, and feature agents. Superpowers.',
    color: '#ffffff',
  },
]

// SVG path: flat → mild rise to Jun → step at Oct → steep climb to Now
const CURVE_PATH =
  'M 0 120 C 50 119, 80 115, 120 110 C 155 106, 175 95, 210 82 C 235 73, 265 62, 295 52 C 330 38, 370 16, 500 6'

export function Evolution() {
  const svgRef = useRef(null)
  const inView = useInView(svgRef, { once: true, margin: '-100px' })

  return (
    <section id="evolution" className="py-24 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <FadeUp>
          <SectionLabel>The Journey</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-2">
            From AI-assisted to AI-native
          </h2>
          <p className="text-text-muted text-base mb-12">
            Not a tool adoption story — a transformation in how engineering gets done.
          </p>
        </FadeUp>

        {/* Animated curve */}
        <FadeUp delay={0.1}>
          <div className="bg-accent/3 border border-border rounded-2xl p-8 mb-8">
            <svg
              ref={svgRef}
              viewBox="0 0 500 130"
              className="w-full"
              style={{ height: 160 }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="curveGrad" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                  <stop offset="60%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#a5b4fc" />
                </linearGradient>
                <linearGradient id="fillGrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Baseline */}
              <line x1="0" y1="126" x2="500" y2="126" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

              {/* Fill under curve */}
              <motion.path
                d={`${CURVE_PATH} L 500 126 L 0 126 Z`}
                fill="url(#fillGrad)"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 1, delay: 0.3 }}
              />

              {/* Animated curve line */}
              <motion.path
                d={CURVE_PATH}
                fill="none"
                stroke="url(#curveGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                filter="url(#glow)"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.1 }}
              />

              {/* Inflection dots */}
              {[
                { cx: 210, cy: 82, label: "Jun '25" },
                { cx: 295, cy: 52, label: "Oct '25" },
              ].map((dot) => (
                <motion.circle
                  key={dot.label}
                  cx={dot.cx}
                  cy={dot.cy}
                  r={4}
                  fill="#6366f1"
                  stroke="#a5b4fc"
                  strokeWidth={1.5}
                  filter="url(#glow)"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={inView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.4, delay: 1.2 }}
                />
              ))}

              {/* Now dot */}
              <motion.circle
                cx={500}
                cy={6}
                r={5}
                fill="#a5b4fc"
                stroke="#fff"
                strokeWidth={1.5}
                filter="url(#glow)"
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 1.6 }}
              />
            </svg>
          </div>
        </FadeUp>

        {/* Phase labels */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {phases.map((phase, i) => (
            <FadeUp key={phase.label} delay={0.2 + i * 0.1}>
              <div
                className={`border-l-2 pl-4 ${i === phases.length - 1 ? 'border-white' : 'border-accent/40'}`}
              >
                <p style={{ color: phase.color }} className="text-xs font-bold uppercase tracking-widest mb-1">
                  {phase.label}
                </p>
                <p className="text-text-muted text-[10px] uppercase tracking-wider mb-2">{phase.period}</p>
                <p className="text-text-body text-sm leading-relaxed">{phase.description}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
