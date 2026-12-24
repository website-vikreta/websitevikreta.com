'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import type { Step } from '@/content/marketing'
import { KineticTitle, Reveal } from '../ui'

/** The web leaf-page process treatment, rebuilt for AEO & GEO: an aside, a
 * yellow scroll rail and four numbered cards that wake up in sequence. */

function RailStep({ step, i, progress }: { step: Step; i: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const from = i * 0.2
  const opacity = useTransform(progress, [from, from + 0.25], [reduce ? 1 : 0.35, 1])
  const y = useTransform(progress, [from, from + 0.25], [reduce ? 0 : 28, 0])
  return (
    <motion.li className="wv-step" style={{ opacity, y }}>
      <span className="wv-step-n">{String(i + 1).padStart(2, '0')}</span>
      <div>
        <h3>{step.title}</h3>
        <p>{step.body}</p>
      </div>
    </motion.li>
  )
}

export function AeoProcess({ steps, aside }: { steps: Step[]; aside: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <section className="wv-sec mk-rail" id="process" aria-label="How it runs">
      <div className="wv-wrap">
        <div className="wv-sec-head">
          <KineticTitle lines={['How it', 'runs']} accent={1} className="wv-h2" />
          <Reveal className="wv-sec-aside"><p>{aside}</p></Reveal>
        </div>
        <div ref={ref}>
          <div className="mk-rail-dim" aria-hidden>
            <span>01</span>
            <i><motion.b style={{ scaleX: fill }} /></i>
            <span>04</span>
          </div>
          <ol className="mk-rail-steps">
            {steps.map((step, i) => <RailStep key={step.title} step={step} i={i} progress={scrollYProgress} />)}
          </ol>
        </div>
      </div>
    </section>
  )
}
