import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'

const cards = [
  {
    icon: '⚙',
    title: 'Dev Agents',
    description: 'Code generation guided by custom harnesses. Consistent, testable, reviewable output every time.',
  },
  {
    icon: '🚀',
    title: 'CI/CD Agents',
    description: 'Automated pipelines that test, build, and deploy without human intervention.',
  },
  {
    icon: '📡',
    title: 'Ops Agents',
    description: 'Monitor production, detect anomalies, self-heal. Eyes on the system 24/7.',
  },
  {
    icon: '🎧',
    title: 'Support Agents',
    description: 'Handle inbound requests, triage issues, escalate with context already gathered.',
  },
  {
    icon: '🔍',
    title: 'Feature Agents',
    description: 'Watch for new requests, prioritize, and queue work automatically.',
  },
  {
    icon: '🏗',
    title: 'The Harness',
    description: 'The environment I build that guides all agents to produce work the right way.',
  },
]

export function WhatIDo() {
  return (
    <section id="what-i-do" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeUp>
          <SectionLabel>What I Do</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-4">
            I build the environment.<br />Agents run the rest.
          </h2>
          <p className="text-text-muted text-base leading-relaxed max-w-xl mb-12">
            I design and deploy agentic ecosystems where AI handles the full software lifecycle — writing code, running tests, shipping to production, monitoring systems, responding to support, and watching for new work.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cards.map((card, i) => (
            <FadeUp key={card.title} delay={i * 0.08}>
              <div className="group bg-accent/5 border border-accent/20 rounded-xl p-6 hover:bg-accent/10 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300 h-full">
                <span className="text-2xl mb-4 block">{card.icon}</span>
                <h3 className="text-white font-bold text-sm mb-2">{card.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{card.description}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
