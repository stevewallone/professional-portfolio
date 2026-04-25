# Professional Portfolio — Design Spec
**Date:** 2026-04-25  
**Status:** Approved for implementation

---

## 1. Purpose & Audience

A professional portfolio site for Steve Wall that serves as a living resume, replacing the static PDF. Primary positioning: **Agentic Systems Architect** — the person who designs and deploys full agentic ecosystems where AI handles the entire software lifecycle.

**Audiences (broad, with audience-specific CTAs):**
- Recruiters / hiring managers — seeking an agentic engineering leader
- Clients / companies — looking to hire an independent consultant/contractor
- Peers / meetup contacts — curious about who Steve is. They met Steve at an
  event and want to know more about his professional profile.

---

## 2. Brand Identity

**Title:** Agentic Systems Architect  
**Tagline:** *One engineer. Every role. Agents all the way through.*  
**Name:** Steve Wall  
**Email:** steve.wall@primetimesoftware.com  
**Phone:** 303-947-2301  
**LinkedIn:** https://www.linkedin.com/in/steve-wall-agentic-engineer/  
**GitHub:** https://github.com/stevewallone  

**Positioning statement:**  
20+ years of deep platform and infrastructure engineering — IaC at scale, Fortune 500 consulting, full-stack development — now operating as a force multiplier by designing agentic systems that handle the full software lifecycle: development, CI/CD, operations, support, and feature intake. One engineer. Every role. Agents all the way through.

---

## 3. Tech Stack (Site)

| Layer | Choice |
|-------|--------|
| Framework | Next.js 14 (App Router, static export) |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Deployment | Vercel |
| Language | TypeScript |

**Rationale:** Next.js + Framer Motion enables the smooth scroll animations, counter roll-ups, and entrance effects central to the dark premium aesthetic. Static export keeps it fast and free to host.

---

## 4. Visual Design

**Aesthetic:** Dark premium — deep navy/indigo background, indigo-to-purple gradient accents, refined typography, generous whitespace.

**Color palette:**
- Background: `#0f0f1a` (deep near-black with blue tint)
- Surface: `rgba(255,255,255,0.03–0.08)` (subtle card backgrounds)
- Border: `rgba(255,255,255,0.06–0.15)`
- Primary accent: `#6366f1` (indigo)
- Secondary accent: `#8b5cf6` (violet)
- Accent text: `#a5b4fc` (light indigo)
- Body text: `rgba(255,255,255,0.4–0.6)`
- Headings: `#ffffff`
- Gradient CTA: `linear-gradient(135deg, #6366f1, #8b5cf6)`

**Typography:**
- Headings: System UI, weight 800–900, tight letter-spacing (-1 to -2px)
- Body: System UI, weight 400, generous line-height (1.6–1.7)
- Labels: 10px, uppercase, letter-spacing 3–4px, indigo

**Ambient effects:**
- Radial gradient glows (indigo/violet, low opacity) in hero background
- Subtle grid or noise texture overlay on background (optional)
- Backdrop blur on sticky nav

---

## 5. Page Structure & Sections

Single-page scroll with sticky nav. Six sections:

### 5.1 Navigation
Sticky, backdrop-blur. Left: `SW` monogram. Right: section links + primary CTA button ("Let's Talk").  
Mobile: hamburger collapse.

### 5.2 Hero
**Content:**
- Eyebrow label: `AGENTIC SYSTEMS ARCHITECT`
- H1: `Steve Wall`
- Subhead: *One engineer. Every role. Agents all the way through.*
- Three audience CTAs:
  - Primary (gradient button): "View My Work" → scrolls to Case Study
  - Secondary (outlined): "Hiring? Start here →" → scrolls to Contact with recruiter context
  - Tertiary (ghost): "Just exploring? →" → scrolls to Evolution section
- Stats bar (animated counter roll-up on scroll-into-view):
  - `20+` — yrs IT experience
  - `180k` — lines shipped solo
  - `∞` — roles in one

**Ambient:** Two radial gradient blobs (indigo + violet), subtle animation drift.

### 5.3 What I Do
**Headline:** *I build the environment. Agents run the rest.*  
**Subtext:** Brief explanation of the agentic systems philosophy — design and deploy ecosystems where AI handles the full software lifecycle.

**Six agent capability cards (2×3 grid, hover glow):**
| Card | Description |
|------|-------------|
| Dev Agents | Code generation guided by custom harnesses. Consistent, testable, reviewable. |
| CI/CD Agents | Automated pipelines that test, build, and deploy without human intervention. |
| Ops Agents | Monitor production, detect anomalies, self-heal. Eyes on the system 24/7. |
| Support Agents | Handle inbound requests, triage issues, escalate with context already gathered. |
| Feature Agents | Watch for new requests, prioritize, and queue work automatically. |
| The Harness | The environment I build that guides all agents to produce work the right way. |

### 5.4 The Evolution (Journey)
**Headline:** *From AI-assisted to AI-native*  
**Subhead:** Not a tool adoption story — a transformation in how engineering gets done.

**Animated adoption curve** (SVG, draws on scroll-into-view) with four labeled phases below:

| Phase | Label | Details |
|-------|-------|---------|
| Early | AI-Assisted | Logic blocks, simple implementations. AI as autocomplete. GPT-3.5 era. |
| Jun '25 | AI-Native | Full apps. Human-in-the-loop workflow. Claude Code adopted. Windsurf, Cursor explored. |
| Oct '25 | No-Code | Senior engineer + AI junior. 180k lines. Entire IT dept in one person. |
| Now ↑ | Full Agentic | Harness-driven codegen. Monitoring agents. Support agents. Feature-watching agents. Superpowers. |

Curve shape: flat early, mild rise to Jun, step at Oct, then steepest slope Oct→Now (this is the key visual — the biggest acceleration is the most recent period).

### 5.5 Case Study
**Headline:** *The Entire IT Department. One Person. AI-Powered.*  
**Context:** Property management workflow system. Sole technical contributor across all IT roles.

**Roles covered (displayed as tags or list):**
Requirements Gathering · Architecture · Development · DevOps · CI/CD · Operations · Support

**Stats (four metric cards):**
- `180k` — lines of code
- `1` — engineer
- `7` — IT roles covered
- `100%` — CI/CD automated

**Brief narrative:** Architected and delivered a full property management workflow system using an agentic engineering approach. Implemented a complete CI/CD pipeline and rich automated test harness. Operated every IT function from initial requirements through post-production support.

### 5.6 Stack
**Headline:** *Deep roots. Agentic edge.*  
**Layout:** Three-column tag cloud, ordered by layer:

**Agentic Layer** (indigo accent tags — visually distinct as the differentiator):
Claude Code · Claude API · Agent Harnesses · MCP · Superpowers

**Platform & Infrastructure** (muted tags):
Kubernetes · Terraform · AWS · GCP · Azure · VMware/VCF · Docker · Jenkins · Concourse · Vault · BOSH · Helm · Cloud Foundry

**Languages** (muted tags):
Go · Java/Spring · Groovy/Grails · Python · JavaScript · Shell (bash/zsh) · PowerShell · SQL

**Education footnote:** B.S. Computer Science — Colorado State University

### 5.7 Contact
**Headline:** *Let's build something with agents.*

**Three audience-specific CTAs** (buttons that open a mailto or contact form pre-populated with context):
- "I'm a recruiter" → mailto with subject "Recruiting inquiry"
- "I have a project" → mailto with subject "Project inquiry"  
- "Just want to connect" → mailto with subject "Hello"

**Social links:** LinkedIn · GitHub  
**Direct:** steve.wall@primetimesoftware.com · 303-947-2301

---

## 6. Animations & Interactions

| Element | Animation |
|---------|-----------|
| Section entrance | Fade up + slight Y translate, triggered by scroll intersection |
| Stats counters | Roll-up from 0 on first scroll-into-view (Framer Motion) |
| SVG curve | Draws path progressively on scroll-into-view |
| Agent cards | Fade-in stagger, hover lifts with indigo glow |
| Nav | Transparent → backdrop-blur on scroll |
| CTA buttons | Subtle gradient shift on hover |
| Hero blobs | Slow drift animation (CSS keyframes) |

---

## 7. Routing & URLs

Single-page app with anchor-based navigation:
- `/` — full page
- `/#what-i-do`
- `/#evolution`
- `/#case-study`
- `/#stack`
- `/#contact`

No additional pages required for v1. PDF resume downloadable from contact section (optional, link to existing PDF).

---

## 8. Out of Scope (v1)

- Blog / writing section
- Testimonials
- Dark/light mode toggle
- CMS / editable content
- Analytics (can add Vercel Analytics post-launch trivially)
- Contact form (mailto links sufficient for v1)
