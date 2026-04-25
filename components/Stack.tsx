import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'

const layers = [
  {
    label: 'Agentic Layer',
    accent: true,
    tags: ['Claude Code', 'Claude API', 'Agent Harnesses', 'MCP', 'Superpowers'],
  },
  {
    label: 'Platform & Infrastructure',
    accent: false,
    tags: ['Kubernetes', 'Terraform', 'AWS', 'GCP', 'Azure', 'VMware/VCF', 'Docker', 'Jenkins', 'Concourse', 'Vault', 'BOSH', 'Helm', 'Cloud Foundry'],
  },
  {
    label: 'Languages',
    accent: false,
    tags: ['Go', 'Java/Spring', 'Groovy/Grails', 'Python', 'JavaScript', 'Shell (bash/zsh)', 'PowerShell', 'SQL'],
  },
]

export function Stack() {
  return (
    <section id="stack" className="py-24 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <FadeUp>
          <SectionLabel>Stack</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-12">
            Deep roots. Agentic edge.
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {layers.map((layer, layerIdx) => (
            <FadeUp key={layer.label} delay={layerIdx * 0.1}>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-text-muted mb-4 font-semibold">
                  {layer.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {layer.tags.map((tag) => (
                    <span
                      key={tag}
                      className={
                        layer.accent
                          ? 'text-xs text-accent-light bg-accent/15 border border-accent/30 rounded-full px-3 py-1'
                          : 'text-xs text-text-muted bg-surface border border-border rounded-full px-3 py-1'
                      }
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.4}>
          <p className="text-text-muted text-xs mt-12 border-t border-border pt-6">
            B.S. Computer Science — Colorado State University
          </p>
        </FadeUp>
      </div>
    </section>
  )
}
