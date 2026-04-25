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
