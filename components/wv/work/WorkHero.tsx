'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { CLIENT_LOGOS } from '@/components/wv/data'
import { Arrow, KineticTitle, Magnetic, Reveal, VelocityMarquee } from '@/components/wv/ui'

export function WorkHero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.25])
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60])

  return (
    <section className="wv-page wv-wk-hero" ref={ref} aria-label="Work hero">
      <div className="wv-grid-bg" aria-hidden />
      <motion.div className="wv-wrap wv-wk-hero-in" style={{ opacity, y }}>
        <nav className="wv-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden>/</span>
          <span>Work</span>
        </nav>
        <h1 className="wv-h1 wv-page-h1">
          <KineticTitle as="span" lines={['Proof over', 'promises.']} accent={1} delay={0.1} />
        </h1>
        <Reveal delay={0.45}>
          <p className="wv-page-lead">
            We don&apos;t pitch what we might do. Here&apos;s what we&apos;ve already shipped: websites, automation systems, and product design. And what changed for the businesses behind them.
          </p>
          <div className="wv-cta-row">
            <Magnetic>
              <Link href="#case-studies" className="wv-btn wv-btn-y">
                See case studies <Arrow size={15} />
              </Link>
            </Magnetic>
            <Link href="#selected-websites" className="wv-btn wv-btn-ghost">
              Selected websites
            </Link>
          </div>
        </Reveal>
      </motion.div>
      <div className="wv-hero-foot wv-wrap wv-wk-hero-foot">
        <span>Trusted by founders at</span>
        <VelocityMarquee items={CLIENT_LOGOS} baseVelocity={-2} className="is-logos" />
      </div>
    </section>
  )
}
