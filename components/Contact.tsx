import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CurrentYear } from '@/components/ui/CurrentYear'

const audienceCTAs = [
  {
    label: "I'm a recruiter",
    subject: 'Recruiting Inquiry — Agentic Systems Architect',
    variant: 'primary' as const,
  },
  {
    label: 'I have a project',
    subject: 'Project Inquiry',
    variant: 'secondary' as const,
  },
  {
    label: 'Just want to connect',
    subject: 'Hello',
    variant: 'ghost' as const,
  },
]

const EMAIL = 'steve.wall@primetimesoftware.com'

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <FadeUp>
          <SectionLabel>Contact</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-4">
            Let&apos;s build something<br />with agents.
          </h2>
          <p className="text-text-muted text-base leading-relaxed max-w-md mb-10">
            Whether you&apos;re hiring, have a project, or just want to talk agentic engineering — reach out.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="flex flex-wrap gap-3 mb-12">
            {audienceCTAs.map((cta) => (
              <a
                key={cta.label}
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(cta.subject)}`}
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

        <FadeUp delay={0.2}>
          <div className="flex flex-wrap gap-6 text-text-muted text-sm border-t border-border pt-8">
            <a href={`mailto:${EMAIL}`} className="hover:text-white transition-colors">
              {EMAIL}
            </a>
            <a
              href="https://www.linkedin.com/in/steve-wall-1639a2"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/stevewallone"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
        </FadeUp>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto mt-24 pt-8 border-t border-border flex justify-between items-center">
        <p className="text-text-muted text-xs">© <CurrentYear /> Steve Wall</p>
        <p className="text-text-muted text-xs">Agentic Systems Architect</p>
      </div>
    </section>
  )
}
