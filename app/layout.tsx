import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Steve Wall — Agentic Systems Architect',
  description: 'One engineer. Every role. Agents all the way through. 20+ years building enterprise platforms, now designing agentic ecosystems that handle the full software lifecycle.',
  openGraph: {
    title: 'Steve Wall — Agentic Systems Architect',
    description: 'One engineer. Every role. Agents all the way through.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-background text-white antialiased">
        {children}
      </body>
    </html>
  )
}
