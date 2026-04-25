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
