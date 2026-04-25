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
