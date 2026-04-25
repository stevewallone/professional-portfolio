import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'

const metrics = [
  { value: 180000, suffix: '', label: 'lines of code' },
  { value: 1, suffix: '', label: 'engineer' },
  { value: 7, suffix: '', label: 'IT roles covered' },
  { value: '100', suffix: '%', label: 'CI/CD automated' },
]

const roles = [
  'Requirements Gathering',
  'Architecture',
  'Development',
  'DevOps',
  'CI/CD',
  'Operations',
  'Support',
]

export function CaseStudy() {
  return (
    <section id="case-study" className="py-24 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <FadeUp>
          <SectionLabel>Case Study</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-4">
            The Entire IT Department.<br />One Person. AI-Powered.
          </h2>
          <p className="text-text-muted text-base leading-relaxed max-w-2xl mb-8">
            Architected and delivered a full property management workflow system using an agentic engineering approach. Implemented a complete CI/CD pipeline and rich automated test harness. Operated every IT function from initial requirements through post-production support — sole technical contributor.
          </p>
        </FadeUp>

        {/* Role tags */}
        <FadeUp delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-12">
            {roles.map((role) => (
              <span
                key={role}
                className="text-xs text-text-body border border-border rounded-full px-3 py-1"
              >
                {role}
              </span>
            ))}
          </div>
        </FadeUp>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.map((metric, i) => (
            <FadeUp key={metric.label} delay={i * 0.1}>
              <div className="bg-surface border border-border rounded-xl p-6 text-center">
                <p className="text-accent-light text-3xl font-black mb-2">
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                </p>
                <p className="text-text-muted text-xs">{metric.label}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
