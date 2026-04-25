# Professional Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page professional portfolio site for Steve Wall, positioned as Agentic Systems Architect, using Next.js + Tailwind + Framer Motion, deployed to Vercel.

**Architecture:** Single-page scroll app with sticky nav and six content sections. All sections are React Server Components except those needing scroll/animation interactivity (`'use client'`). Framer Motion handles all scroll-triggered animations. Static export via `next build`.

**Tech Stack:** Next.js 14 (App Router, static export), TypeScript, Tailwind CSS, Framer Motion, Vercel

---

## File Map

```
professional-portfolio/
├── .gitignore
├── .env.local                          # (empty for now)
├── next.config.ts                      # static export config
├── tailwind.config.ts                  # custom design tokens
├── tsconfig.json                       # (generated, no changes)
├── package.json
├── public/
│   └── favicon.ico
├── app/
│   ├── layout.tsx                      # root layout: fonts, metadata, body bg
│   ├── page.tsx                        # composes all sections in order
│   └── globals.css                     # CSS reset + background + scrollbar
└── components/
    ├── ui/
    │   ├── SectionLabel.tsx            # eyebrow label (e.g. "WHAT I DO")
    │   ├── FadeUp.tsx                  # scroll-triggered fade-up wrapper
    │   └── AnimatedCounter.tsx         # number roll-up animation
    ├── Nav.tsx                         # sticky nav, transparent→blur on scroll
    ├── Hero.tsx                        # hero: title, tagline, CTAs, stats bar
    ├── WhatIDo.tsx                     # 6 agent capability cards in 3×2 grid
    ├── Evolution.tsx                   # animated SVG adoption curve + 4 phases
    ├── CaseStudy.tsx                   # property mgmt case study + metrics
    ├── Stack.tsx                       # 3-column tag clouds by layer
    └── Contact.tsx                     # audience CTAs + social links
```

---

## Task 1: Scaffold the Project

**Files:**
- Create: `package.json`, `next.config.ts`, `tailwind.config.ts`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `.gitignore`

- [ ] **Step 1: Scaffold Next.js app**

Run in `/Users/steve/dev/`:
```bash
npx create-next-app@14 professional-portfolio \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --no-src-dir \
  --import-alias "@/*"
cd professional-portfolio
```

- [ ] **Step 2: Install Framer Motion**

```bash
npm install framer-motion
```

- [ ] **Step 3: Configure static export**

Replace `next.config.ts` entirely:
```ts
import type { NextConfig } from 'next'

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
}

export default config
```

- [ ] **Step 4: Verify the scaffold builds**

```bash
npm run build
```
Expected: build completes, `.next/` and `out/` directories created, no errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: scaffold Next.js 14 portfolio with Tailwind and Framer Motion"
```

---

## Task 2: Design Tokens & Global Styles

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `app/globals.css`

- [ ] **Step 1: Set Tailwind design tokens**

Replace `tailwind.config.ts` entirely:
```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f0f1a',
        surface: 'rgba(255,255,255,0.04)',
        border: 'rgba(255,255,255,0.08)',
        'border-strong': 'rgba(255,255,255,0.15)',
        'text-muted': 'rgba(255,255,255,0.4)',
        'text-body': 'rgba(255,255,255,0.6)',
        accent: '#6366f1',
        'accent-violet': '#8b5cf6',
        'accent-light': '#a5b4fc',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.25em',
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 2: Write global CSS**

Replace `app/globals.css` entirely:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #0f0f1a;
  color: #ffffff;
  -webkit-font-smoothing: antialiased;
}

/* Subtle scrollbar */
::-webkit-scrollbar {
  width: 4px;
}
::-webkit-scrollbar-track {
  background: #0f0f1a;
}
::-webkit-scrollbar-thumb {
  background: rgba(99, 102, 241, 0.4);
  border-radius: 2px;
}
```

- [ ] **Step 3: Update root layout with metadata**

Replace `app/layout.tsx` entirely:
```tsx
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
```

- [ ] **Step 4: Replace page.tsx with a placeholder**

Replace `app/page.tsx` entirely:
```tsx
export default function Home() {
  return (
    <main>
      <p className="text-accent p-8">Portfolio — coming soon</p>
    </main>
  )
}
```

- [ ] **Step 5: Verify TypeScript and build**

```bash
npx tsc --noEmit && npm run build
```
Expected: no TypeScript errors, build succeeds.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: design tokens, global styles, root layout metadata"
```

---

## Task 3: Shared UI Primitives

**Files:**
- Create: `components/ui/SectionLabel.tsx`
- Create: `components/ui/FadeUp.tsx`
- Create: `components/ui/AnimatedCounter.tsx`

- [ ] **Step 1: Create `components/ui/` directory**

```bash
mkdir -p components/ui
```

- [ ] **Step 2: Write SectionLabel**

Create `components/ui/SectionLabel.tsx`:
```tsx
export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-accent mb-3">
      {children}
    </p>
  )
}
```

- [ ] **Step 3: Write FadeUp**

Create `components/ui/FadeUp.tsx`:
```tsx
'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface FadeUpProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export function FadeUp({ children, delay = 0, className }: FadeUpProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  )
}
```

- [ ] **Step 4: Write AnimatedCounter**

Create `components/ui/AnimatedCounter.tsx`:
```tsx
'use client'
import { useEffect, useRef } from 'react'
import { useInView, useMotionValue, useTransform, animate, motion } from 'framer-motion'

interface AnimatedCounterProps {
  value: number | string  // string for non-numeric like "∞"
  suffix?: string
  duration?: number
}

export function AnimatedCounter({ value, suffix = '', duration = 1.5 }: AnimatedCounterProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => {
    const n = Math.round(v)
    return n >= 1000 ? (n / 1000).toFixed(0) + 'k' : String(n)
  })

  useEffect(() => {
    if (!inView || typeof value !== 'number') return
    const controls = animate(count, value, { duration, ease: 'easeOut' })
    return controls.stop
  }, [inView, value, count, duration])

  if (typeof value === 'string') {
    return <span ref={ref}>{value}{suffix}</span>
  }

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>{suffix}
    </span>
  )
}
```

- [ ] **Step 5: Verify TypeScript**

```bash
npx tsc --noEmit
```
Expected: no errors.

- [ ] **Step 6: Commit**

```bash
git add components/
git commit -m "feat: shared UI primitives — SectionLabel, FadeUp, AnimatedCounter"
```

---

## Task 4: Nav Component

**Files:**
- Create: `components/Nav.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Write Nav**

Create `components/Nav.tsx`:
```tsx
'use client'
import { useEffect, useState } from 'react'

const links = [
  { label: 'What I Do', href: '#what-i-do' },
  { label: 'Evolution', href: '#evolution' },
  { label: 'Case Study', href: '#case-study' },
  { label: 'Stack', href: '#stack' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/80 backdrop-blur-md border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-white font-black text-sm tracking-[0.2em]">
          SW
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-text-muted hover:text-white text-xs transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-gradient-to-r from-accent to-accent-violet text-white text-xs font-bold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </nav>
  )
}
```

- [ ] **Step 2: Add Nav to page.tsx**

Replace `app/page.tsx`:
```tsx
import { Nav } from '@/components/Nav'

export default function Home() {
  return (
    <main>
      <Nav />
      <div className="h-screen flex items-center justify-center">
        <p className="text-accent">Sections coming...</p>
      </div>
    </main>
  )
}
```

- [ ] **Step 3: Start dev server and verify Nav renders**

```bash
npm run dev
```
Open http://localhost:3000. Verify:
- `SW` monogram top-left
- Nav links visible on desktop
- "Let's Talk" gradient button top-right
- Nav becomes frosted glass on scroll

Stop server with Ctrl+C when done.

- [ ] **Step 4: Commit**

```bash
git add components/Nav.tsx app/page.tsx
git commit -m "feat: sticky nav with backdrop blur on scroll"
```

---

## Task 5: Hero Section

**Files:**
- Create: `components/Hero.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Write Hero**

Create `components/Hero.tsx`:
```tsx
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
```

- [ ] **Step 2: Add Hero to page.tsx**

Replace `app/page.tsx`:
```tsx
import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
    </main>
  )
}
```

- [ ] **Step 3: Start dev server and verify**

```bash
npm run dev
```
Open http://localhost:3000. Verify:
- `AGENTIC SYSTEMS ARCHITECT` eyebrow label
- `Steve Wall` large headline with tight tracking
- Tagline in muted text
- Three CTA buttons with correct styling (gradient, outlined, ghost)
- Stats bar with three metrics; scroll to trigger counter roll-up (it fires on viewport entry so counter starts immediately on a tall screen — this is fine)
- Ambient blobs visible in background

Stop server with Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add components/Hero.tsx app/page.tsx
git commit -m "feat: hero section with animated stats counters and ambient blobs"
```

---

## Task 6: What I Do Section

**Files:**
- Create: `components/WhatIDo.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Write WhatIDo**

Create `components/WhatIDo.tsx`:
```tsx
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
```

- [ ] **Step 2: Add WhatIDo to page.tsx**

Replace `app/page.tsx`:
```tsx
import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { WhatIDo } from '@/components/WhatIDo'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <WhatIDo />
    </main>
  )
}
```

- [ ] **Step 3: Verify in dev server**

```bash
npm run dev
```
Scroll past the hero. Verify:
- Section label `WHAT I DO` in indigo
- Headline and subtext render correctly
- Six cards in 3-column grid (on desktop), 1-column on narrow viewport
- Cards have indigo tint background with border
- Hover state: brighter bg, stronger border, subtle glow

Stop server.

- [ ] **Step 4: Commit**

```bash
git add components/WhatIDo.tsx app/page.tsx
git commit -m "feat: What I Do section with 6 agent capability cards"
```

---

## Task 7: Evolution Section

**Files:**
- Create: `components/Evolution.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Write Evolution**

Create `components/Evolution.tsx`:
```tsx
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
```

- [ ] **Step 2: Add Evolution to page.tsx**

Replace `app/page.tsx`:
```tsx
import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { WhatIDo } from '@/components/WhatIDo'
import { Evolution } from '@/components/Evolution'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <WhatIDo />
      <Evolution />
    </main>
  )
}
```

- [ ] **Step 3: Verify in dev server**

```bash
npm run dev
```
Scroll to Evolution section. Verify:
- SVG curve animates drawing left-to-right when section enters viewport
- Steepest slope is Oct→Now (right third of chart)
- Inflection dots pop in after curve finishes drawing
- Four phase labels below, last one (`Now ↑`) in white
- Section does not re-animate on scroll back up (once: true)

Stop server.

- [ ] **Step 4: Commit**

```bash
git add components/Evolution.tsx app/page.tsx
git commit -m "feat: Evolution section with animated SVG adoption curve"
```

---

## Task 8: Case Study Section

**Files:**
- Create: `components/CaseStudy.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Write CaseStudy**

Create `components/CaseStudy.tsx`:
```tsx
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
```

- [ ] **Step 2: Add CaseStudy to page.tsx**

Replace `app/page.tsx`:
```tsx
import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { WhatIDo } from '@/components/WhatIDo'
import { Evolution } from '@/components/Evolution'
import { CaseStudy } from '@/components/CaseStudy'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <WhatIDo />
      <Evolution />
      <CaseStudy />
    </main>
  )
}
```

- [ ] **Step 3: Verify in dev server**

```bash
npm run dev
```
Scroll to Case Study. Verify:
- Headline, narrative text, and role tags render
- Four metric cards in a row; counters animate on scroll-into-view
- `180k` renders as "180k" (not "180000") — the AnimatedCounter transform handles this

Stop server.

- [ ] **Step 4: Commit**

```bash
git add components/CaseStudy.tsx app/page.tsx
git commit -m "feat: Case Study section with animated metrics and role tags"
```

---

## Task 9: Stack Section

**Files:**
- Create: `components/Stack.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Write Stack**

Create `components/Stack.tsx`:
```tsx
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
```

- [ ] **Step 2: Add Stack to page.tsx**

Replace `app/page.tsx`:
```tsx
import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { WhatIDo } from '@/components/WhatIDo'
import { Evolution } from '@/components/Evolution'
import { CaseStudy } from '@/components/CaseStudy'
import { Stack } from '@/components/Stack'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <WhatIDo />
      <Evolution />
      <CaseStudy />
      <Stack />
    </main>
  )
}
```

- [ ] **Step 3: Verify in dev server**

```bash
npm run dev
```
Scroll to Stack. Verify:
- Three columns render (Agentic, Platform, Languages)
- Agentic layer tags are visually distinct — indigo background and border vs. muted for others
- Education footnote appears below with border-top separator
- Staggered fade-in on scroll

Stop server.

- [ ] **Step 4: Commit**

```bash
git add components/Stack.tsx app/page.tsx
git commit -m "feat: Stack section with layered tag clouds"
```

---

## Task 10: Contact Section

**Files:**
- Create: `components/Contact.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Write Contact**

Create `components/Contact.tsx`:
```tsx
import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'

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
            Let's build something<br />with agents.
          </h2>
          <p className="text-text-muted text-base leading-relaxed max-w-md mb-10">
            Whether you're hiring, have a project, or just want to talk agentic engineering — reach out.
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
        <p className="text-text-muted text-xs">© {new Date().getFullYear()} Steve Wall</p>
        <p className="text-text-muted text-xs">Agentic Systems Architect</p>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Finalize page.tsx with all sections**

Replace `app/page.tsx`:
```tsx
import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { WhatIDo } from '@/components/WhatIDo'
import { Evolution } from '@/components/Evolution'
import { CaseStudy } from '@/components/CaseStudy'
import { Stack } from '@/components/Stack'
import { Contact } from '@/components/Contact'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <WhatIDo />
      <Evolution />
      <CaseStudy />
      <Stack />
      <Contact />
    </main>
  )
}
```

- [ ] **Step 3: Verify in dev server — full page walkthrough**

```bash
npm run dev
```
Do a full scroll from top to bottom. Verify:
- Nav: transparent at top, frosted on scroll, all links present
- Hero: headline, tagline, three CTAs, stats bar with animated counters
- What I Do: six cards with hover glow effects
- Evolution: SVG curve animates on scroll into view, four phases below
- Case Study: narrative, role tags, four metric cards with animated counters
- Stack: three-column tag clouds, agentic layer visually distinct
- Contact: three audience mailto buttons with correct subjects, footer
- Click each CTA button — "View My Work" → Case Study, "Hiring?" → Contact, "Just exploring?" → Evolution
- Click "I'm a recruiter" — should open mail client with correct subject

Stop server.

- [ ] **Step 4: Run TypeScript check and production build**

```bash
npx tsc --noEmit && npm run build
```
Expected: no TypeScript errors, build completes, `out/` directory populated.

- [ ] **Step 5: Commit**

```bash
git add components/Contact.tsx app/page.tsx
git commit -m "feat: contact section with audience-specific mailto CTAs and footer"
```

---

## Task 11: Deploy to Vercel

**Files:** No code changes — deployment configuration only.

- [ ] **Step 1: Install Vercel CLI**

```bash
npm install -g vercel
```

- [ ] **Step 2: Initialize git if not already done**

```bash
git status
```
If not a git repo: `git init && git add -A && git commit -m "initial"`

- [ ] **Step 3: Deploy to Vercel**

```bash
vercel
```
Follow prompts:
- Set up and deploy: `Y`
- Which scope: select your account
- Link to existing project: `N`
- Project name: `steve-wall-portfolio` (or preferred)
- Directory: `./` (default)
- Override settings: `N`

Vercel auto-detects Next.js and handles the static export.

- [ ] **Step 4: Verify production deployment**

Open the Vercel URL printed after deploy. Run the same full-page walkthrough from Task 10 Step 3, now against the live URL.

- [ ] **Step 5: Set up custom domain (optional)**

In Vercel dashboard → Settings → Domains, add your preferred domain (e.g. `stevewall.dev`).

- [ ] **Step 6: Commit deployment config**

```bash
git add -A
git commit -m "chore: add .vercel config after initial deployment"
```

---

## Self-Review

**Spec coverage check:**
- ✅ §1 Purpose/Audience — Contact section has 3 audience CTAs, Hero has audience-specific anchor links
- ✅ §2 Brand Identity — All contact info, LinkedIn, GitHub in Contact; title/tagline in Hero
- ✅ §3 Tech Stack — Next.js 14, Tailwind, Framer Motion, TypeScript, Vercel across all tasks
- ✅ §4 Visual Design — Color tokens in tailwind.config.ts Task 2; all components use these tokens
- ✅ §5.1 Nav — Task 4
- ✅ §5.2 Hero — Task 5: eyebrow, H1, tagline, 3 CTAs, stats bar with animated counters
- ✅ §5.3 What I Do — Task 6: 6 cards, hover glow
- ✅ §5.4 Evolution — Task 7: animated SVG, 4 phases, steepest slope Oct→Now
- ✅ §5.5 Case Study — Task 8: narrative, role tags, 4 metrics
- ✅ §5.6 Stack — Task 9: 3-column tag clouds, agentic layer visually distinct, education footnote
- ✅ §5.7 Contact — Task 10: 3 audience mailto CTAs, social links
- ✅ §6 Animations — FadeUp (all sections), AnimatedCounter (Hero+CaseStudy), SVG pathLength (Evolution), nav backdrop-blur (Nav)
- ✅ §7 Routing — Anchor IDs: `#what-i-do`, `#evolution`, `#case-study`, `#stack`, `#contact`
- ✅ §8 Out of scope — No blog, no CMS, no dark mode toggle; contact is mailto not form

**Placeholder scan:** No TBDs, no TODOs, no "implement later" — all code is complete.

**Type consistency check:**
- `AnimatedCounter` accepts `value: number | string` — used correctly in Hero (numbers), CaseStudy (numbers + string "100"), Evolution (n/a)
- `FadeUp` `delay` prop is optional with default 0 — consistent across all usages
- `SectionLabel` takes `children: React.ReactNode` — used identically everywhere
- All href anchors (`#what-i-do`, `#evolution`, `#case-study`, `#stack`, `#contact`) match the `id` attributes on section elements — verified
