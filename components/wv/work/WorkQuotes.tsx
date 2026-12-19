'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Chevron, KineticTitle, Photo, Reveal, ease } from '@/components/wv/ui'
import { WORK_TESTIMONIALS } from '@/lib/work-data'

export function WorkQuotes() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = WORK_TESTIMONIALS.length

  useEffect(() => {
    if (reduce || paused) return
    const t = setInterval(() => setIndex((v) => (v + 1) % total), 6500)
    return () => clearInterval(t)
  }, [reduce, paused, index, total])

  const prev = () => setIndex((v) => (v - 1 + total) % total)
  const next = () => setIndex((v) => (v + 1) % total)
  const active = WORK_TESTIMONIALS[index]

  return (
    <section
      className="wv-sec wv-wk-quotes"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="wv-wrap">
        <div className="wv-sec-head">
          <KineticTitle lines={['What clients', 'say']} accent={1} className="wv-h2" />
          <Reveal className="wv-sec-aside">
            <div className="wv-wk-qnav">
              <span className="wv-wk-qcount" aria-live="polite">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <button type="button" className="wv-wk-qbtn is-prev" onClick={prev} aria-label="Previous testimonial">
                <Chevron />
              </button>
              <button type="button" className="wv-wk-qbtn is-next" onClick={next} aria-label="Next testimonial">
                <Chevron />
              </button>
            </div>
          </Reveal>
        </div>

        <div className="wv-wk-qstage">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={active.slug}
              className="wv-quote wv-wk-quote"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={reduce ? { duration: 0 } : { duration: 0.35, ease }}
            >
              <p>{active.quote}</p>
              <footer>
                <span className="wv-quote-av">
                  <Photo src={active.image} alt="" sizes="56px" />
                </span>
                <span>
                  <strong>{active.name}</strong>
                  <em>
                    {active.designation}
                    {active.company ? `, ${active.company}` : ''}
                  </em>
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="wv-quote-nav wv-wk-qdots" role="tablist" aria-label="Choose testimonial">
            {WORK_TESTIMONIALS.map((t, i) => (
              <button
                key={t.slug}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={t.name}
                className={i === index ? 'is-on' : ''}
                onClick={() => setIndex(i)}
              >
                <i />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
