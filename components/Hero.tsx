import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { FadeUp } from '@/components/ui/FadeUp'

const stats = [
  { value: 20, suffix: '+', label: 'yrs IT experience' },
  { value: 180000, suffix: '', label: 'lines shipped solo' },
  { value: '∞', suffix: '', label: 'roles in one' },
]

const ctaLinks = [
  {
    label: 'View My Work',
    href: '#case-study',
    variant: 'primary' as const,
  },
  {
    label: 'Hiring? Start here →',
    href: '#contact',
    variant: 'secondary' as const,
  },
  {
    label: 'Just exploring? →',
    href: '#evolution',
    variant: 'ghost' as const,
  },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-16 px-6">
      {/* Ambient blobs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-accent-violet/8 rounded-full blur-3xl animate-pulse pointer-events-none" style={{ animationDelay: '2s' }} />

      <div className="relative max-w-6xl mx-auto w-full">
        <FadeUp>
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-accent mb-6">
            Agentic Systems Architect
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h1 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tight mb-6">
            Steve Wall
          </h1>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="text-lg md:text-xl text-text-muted max-w-lg leading-relaxed mb-10">
            One engineer. Every role. Agents all the way through.
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div className="flex flex-wrap gap-3 mb-16">
            {ctaLinks.map((cta) => (
              <a
                key={cta.href}
                href={cta.href}
                className={
                  cta.variant === 'primary'
                    ? 'bg-gradient-to-r from-accent to-accent-violet text-white text-sm font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity'
                    : cta.variant === 'secondary'
                    ? 'border border-border-strong text-text-body text-sm px-6 py-3 rounded-lg hover:border-accent/50 hover:text-white transition-all'
                    : 'border border-border text-text-muted text-sm px-6 py-3 rounded-lg hover:border-border-strong hover:text-text-body transition-all'
                }
              >
                {cta.label}
              </a>
            ))}
          </div>
        </FadeUp>

        {/* Stats bar */}
        <FadeUp delay={0.4}>
          <div className="flex max-w-lg border border-border rounded-xl overflow-hidden">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex-1 py-5 text-center ${i < stats.length - 1 ? 'border-r border-border' : ''}`}
              >
                <p className="text-accent-light text-2xl font-black mb-1">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-text-muted text-[10px]">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
