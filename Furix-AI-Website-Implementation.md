# Furix AI — Marketing Website Implementation Plan

## Overview

Single-page marketing website for Furix AI (AI-powered cybersecurity platform). Dark-themed, Three.js hero animation, deployed on Vercel. No pricing page yet — focus on product positioning, features, and waitlist/contact CTA.

---

## Tech Stack

```
Framework:    Next.js 14 (App Router)
Styling:      Tailwind CSS 4
3D:           Three.js + React Three Fiber (R3F) + Drei
Animation:    Framer Motion (scroll-triggered reveals)
Fonts:        Google Fonts (self-hosted via next/font)
Deployment:   Vercel (free tier is sufficient)
Domain:       furix.ai or furixai.com (check availability)
```

**Why Next.js over plain React:**
- Vercel-native (zero-config deploy)
- SSG for marketing pages = fast, free, no server costs
- next/font eliminates layout shift from custom fonts
- Built-in image optimization
- SEO metadata API built in

---

## Vercel Deployment Requirements

```bash
# Project setup
npx create-next-app@latest furix-website --typescript --tailwind --app --src-dir
cd furix-website

# Dependencies
npm install three @react-three/fiber @react-three/drei framer-motion
npm install -D @types/three
```

**Vercel config (vercel.json) — usually not needed, but if required:**
```json
{
  "framework": "nextjs",
  "buildCommand": "next build",
  "outputDirectory": ".next"
}
```

**Deploy:**
```bash
# Option 1: Connect GitHub repo to Vercel dashboard (recommended)
# Push to main → auto deploys

# Option 2: CLI
npx vercel --prod
```

**Vercel free tier limits (more than enough for marketing site):**
- 100 GB bandwidth/month
- Serverless function execution: 100 GB-hours
- Builds: 6000 min/month
- No cold start issues for static pages

---

## Site Structure

```
/
├── Hero Section          — 3D animation + tagline + CTA
├── Problem Section       — Why existing tools fail (2-3 pain points)
├── How It Works          — Agentless scan → AI analysis → Action (3-step visual)
├── Features Grid         — 6 core capabilities (cards)
├── Architecture Diagram  — Simplified visual of dual-layer architecture
├── Differentiators       — 3 key points (Agentless, AI Beyond CVSS, Governed AI)
├── Compliance Badges     — Framework logos (CIS, PCI-DSS, ISO 27001, RBI, SEBI)
├── CTA Section           — Waitlist form / "Request Early Access"
└── Footer                — Links, socials, legal
```

Single page. No routing needed. Smooth scroll between sections.

---

## Design Direction

### Theme: Cyber-Noir

Dark background, not pure black — use `#0a0a0f` base with subtle blue undertones. Accent color: electric cyan `#00f0ff` with warm amber `#f59e0b` as secondary. Think Bloomberg Terminal meets sci-fi control room.

### Typography

```css
--font-display: "Instrument Sans", sans-serif;  /* Headings — geometric, modern */
--font-body: "IBM Plex Sans", sans-serif;        /* Body — technical, readable */
--font-mono: "JetBrains Mono", monospace;        /* Code/data elements */
```

### Color Palette

```css
:root {
  --bg-primary: #0a0a0f;
  --bg-secondary: #111118;
  --bg-card: #16161f;
  --border: #1e1e2e;
  --text-primary: #e4e4e7;
  --text-secondary: #71717a;
  --accent-cyan: #00f0ff;
  --accent-cyan-dim: #00f0ff20;
  --accent-amber: #f59e0b;
  --accent-red: #ef4444;       /* For "threat" visual elements */
  --accent-green: #22c55e;     /* For "secure" visual elements */
}
```

### Visual Language

- Thin `1px` borders with low-opacity accent colors
- Subtle grid/dot pattern on backgrounds (CSS, not image)
- Glassmorphism cards with `backdrop-blur` and low-opacity backgrounds
- Terminal-style text animations for technical credibility
- Scan-line / radar sweep effects in the 3D scene

---

## Three.js Hero Animation — "Threat Sphere"

### Concept

A slowly rotating wireframe sphere (representing a network/attack surface) with particle nodes on its surface. Periodically, a "threat" particle lights up red, then gets neutralized (turns green) with a pulse wave — visualizing real-time threat detection.

### Why This Works for Performance

- Wireframe geometry = minimal polygons
- Point particles = GPU-instanced, extremely lightweight
- No textures, no shadows, no post-processing
- Runs smooth on mobile at 30fps

### Implementation

```
src/components/ThreatSphere.tsx

Scene:
├── IcosahedronGeometry (wireframe, radius 3, detail 2)  — ~1200 vertices
├── Points (200 particles on sphere surface)             — instanced
├── Pulse rings (on threat detection)                    — simple torus geometry
├── Ambient particles (floating background dust)         — 500 points, slow drift
└── Subtle bloom via custom shader (not postprocessing)  — keeps it lightweight
```

```typescript
// Performance targets
const PERFORMANCE_CONFIG = {
  maxPixelRatio: 1.5,        // Cap DPR — no need for 3x on retina
  particleCount: 200,         // Sphere surface nodes
  ambientParticles: 500,      // Background dust
  threatInterval: 3000,       // New threat every 3s
  targetFPS: 60,              // Desktop
  mobileParticleCount: 100,   // Halve on mobile
  mobileAmbient: 200,         // Reduce background particles
};
```

### Performance Safeguards

```typescript
// In ThreatSphere.tsx
import { useThree } from '@react-three/fiber';

// 1. Cap pixel ratio
<Canvas dpr={[1, 1.5]} gl={{ antialias: false, alpha: true }}>

// 2. Lazy load the 3D scene (don't block page render)
const ThreatSphere = dynamic(() => import('./ThreatSphere'), {
  ssr: false,
  loading: () => <div className="hero-fallback" />  // CSS gradient fallback
});

// 3. Pause when not visible
const { visible } = useInView({ threshold: 0.1 });
useFrame(() => { if (!visible) return; /* ...animate */ });

// 4. Reduce on mobile
const isMobile = useMediaQuery('(max-width: 768px)');
const count = isMobile ? 100 : 200;
```

### Fallback

If WebGL is not available (rare, but possible), show a CSS-only animated gradient with floating dots using CSS keyframes. Check with:
```typescript
const hasWebGL = typeof window !== 'undefined' &&
  !!document.createElement('canvas').getContext('webgl2');
```

---

## Section Breakdown

### 1. Hero

```
┌─────────────────────────────────────────────┐
│                                             │
│  [3D Threat Sphere — left/center]           │
│                                             │
│         FURIX AI                            │
│         AI-Powered Cybersecurity            │
│         That Thinks Like an Attacker        │
│                                             │
│         Agentless scanning. Autonomous AI.  │
│         From first scan to full protection  │
│         in minutes, not months.             │
│                                             │
│         [Request Early Access]  [See How]   │
│                                             │
└─────────────────────────────────────────────┘
```

### 2. Problem Statement (Keep Sharp)

Three pain points, one line each:
- "Legacy scanners dump 10,000 CVEs on your team. No context. No priority."
- "Compliance mapping is still a manual spreadsheet nightmare."
- "Deploying agents on every endpoint takes weeks and breaks things."

### 3. How It Works (3 Steps)

```
[1. Connect]          →    [2. Analyze]         →    [3. Act]
Read-only creds,           AI agents reason           Auto-remediation
no agents installed.       over findings,             with human-in-the-loop
Scan starts in             prioritize by real         for critical actions.
minutes.                   business risk.
```

Animated: steps reveal left-to-right on scroll. Subtle connecting line between them with a traveling pulse dot.

### 4. Features Grid (6 Cards)

```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ 🔍 Agentless │  │ 🧠 AI Risk   │  │ 📋 Compliance│
│ Scanning     │  │ Scoring      │  │ Mapping      │
│              │  │              │  │              │
│ 2-line desc  │  │ 2-line desc  │  │ 2-line desc  │
└──────────────┘  └──────────────┘  └──────────────┘
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ 🛡️ Auto      │  │ 📊 SIEM      │  │ 🏛️ Governed  │
│ Remediation  │  │ & Anomaly    │  │ AI Actions   │
│              │  │              │  │              │
│ 2-line desc  │  │ 2-line desc  │  │ 2-line desc  │
└──────────────┘  └──────────────┘  └──────────────┘
```

Use icons from Lucide (already in the Next.js ecosystem). Cards with glassmorphism styling, subtle glow on hover.

### 5. Differentiators

Three horizontal blocks with a bold metric/statement on the left and explanation on the right:

```
[0 agents]        Zero software on your endpoints. Deploy with read-only
                  credentials in under 5 minutes.

[Beyond CVSS]     A CVSS 7.0 on your payment gateway ranks above a CVSS 9.8
                  on an isolated dev box. Context matters.

[4-tier AI]       Auto-execute low-risk. Approve standard. Escalate critical.
                  Hard-block dangerous. You stay in control.
```

### 6. Compliance Badges

Horizontal scroll of framework logos/names the product maps to:
`CIS v8.1 · PCI-DSS 4.0 · ISO 27001 · NIST CSF 2.0 · RBI CSCRF · SEBI · SOC 2`

Simple, monochrome logo-style badges. Subtle infinite scroll animation.

### 7. CTA

```
Ready to see Furix AI in action?

[Your work email]  [Request Early Access →]

No credit card. No agents. First scan in 5 minutes.
```

Form submits to a serverless API route (`/api/waitlist`) that stores in a simple database (Supabase free tier, or even a Google Sheet via API for prototype).

### 8. Footer

Minimal. Company name, "Built by Exargen", email contact, Twitter/LinkedIn links.

---

## File Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Single landing page
│   ├── globals.css         # Tailwind + custom CSS variables
│   └── api/
│       └── waitlist/
│           └── route.ts    # Waitlist form handler
├── components/
│   ├── Hero.tsx
│   ├── ThreatSphere.tsx    # R3F 3D scene (dynamic import, ssr: false)
│   ├── ProblemSection.tsx
│   ├── HowItWorks.tsx
│   ├── FeaturesGrid.tsx
│   ├── Differentiators.tsx
│   ├── ComplianceBadges.tsx
│   ├── CTASection.tsx
│   ├── Footer.tsx
│   └── ui/
│       ├── GlassCard.tsx
│       ├── AnimatedText.tsx # Terminal-style text reveal
│       └── ScrollReveal.tsx # Framer Motion scroll trigger wrapper
├── lib/
│   └── constants.ts        # Product copy, feature descriptions
└── public/
    ├── og-image.png         # OpenGraph preview image (1200x630)
    └── favicon.ico
```

---

## Performance Budget

| Metric | Target | How |
|--------|--------|-----|
| First Contentful Paint | < 1.2s | SSG, self-hosted fonts, no render-blocking JS |
| Largest Contentful Paint | < 2.0s | Hero text renders before 3D loads (dynamic import) |
| Total JS bundle | < 150 KB gzipped | Tree-shake Three.js via R3F, code-split 3D scene |
| Three.js scene memory | < 50 MB GPU | Wireframes + points only, no textures |
| Lighthouse score | > 90 | SSG + lazy 3D + optimized images |
| Mobile frame rate | > 30 fps | Reduced particle count, capped DPR |

### Key Performance Decisions

1. **Dynamic import the entire 3D scene** — page renders instantly with CSS fallback, Three.js loads async
2. **No post-processing** (bloom, SSAO, etc.) — fake it with CSS `box-shadow` glow and emissive materials
3. **Self-host fonts via `next/font`** — eliminates Google Fonts network request
4. **No heavy animation library for scroll** — Framer Motion is ~30KB and handles everything
5. **SSG the entire page** — `export const dynamic = 'force-static'` — zero server cost on Vercel

---

## SEO & Meta

```typescript
// app/layout.tsx
export const metadata: Metadata = {
  title: 'Furix AI — AI-Powered Cybersecurity Platform',
  description: 'Agentless vulnerability scanning with autonomous AI agents. Deploy in minutes. Context-aware risk scoring. Automated compliance mapping.',
  openGraph: {
    title: 'Furix AI',
    description: 'AI-Powered Cybersecurity That Thinks Like an Attacker',
    images: ['/og-image.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};
```

---

## Copy Guidelines

- **No jargon walls.** One sentence per idea. If a section needs more than 3 sentences, cut it.
- **Lead with outcomes, not features.** "First scan in 5 minutes" not "agentless architecture reduces deployment time."
- **Use specific numbers.** "Maps to 25+ compliance frameworks" not "comprehensive compliance support."
- **No pricing, no "contact sales" language.** Just "Request Early Access" — keeps it aspirational.
- **Avoid:** "cutting-edge", "revolutionary", "next-generation", "state-of-the-art". These are dead words in cybersecurity marketing. Be specific instead.

---

## Build Order

### Day 1: Foundation
- [ ] Next.js project setup with Tailwind, fonts, color system
- [ ] Layout with dark theme, navigation, footer
- [ ] Hero section with static content (no 3D yet)
- [ ] Deploy to Vercel (get CI/CD working immediately)

### Day 2: Content Sections
- [ ] Problem section with scroll reveal animations
- [ ] How It Works 3-step flow
- [ ] Features grid with glass cards
- [ ] Differentiators section
- [ ] Compliance badges marquee
- [ ] CTA with waitlist form + API route

### Day 3: 3D & Polish
- [ ] ThreatSphere Three.js scene
- [ ] Dynamic import + WebGL fallback
- [ ] Mobile responsiveness pass
- [ ] Performance audit (Lighthouse)
- [ ] OG image, favicon, final meta tags

### Day 4: Launch
- [ ] Custom domain setup on Vercel
- [ ] Final copy review
- [ ] Test waitlist form end-to-end
- [ ] Share link

---

## Costs

| Item | Cost |
|------|------|
| Vercel (Hobby plan) | Free |
| Domain (.ai) | ~$50-80/year |
| Domain (.com fallback) | ~$12/year |
| Waitlist backend (Supabase free) | Free |
| **Total launch cost** | **~$50-80** |
