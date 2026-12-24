'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Arrow, KineticTitle, Reveal, ease } from '@/components/wv/ui'
import { WORK_FAQS } from '@/lib/work-data'

export function WorkFaq() {
  const [openId, setOpenId] = useState<string | null>(null)
  const reduce = useReducedMotion()

  return (
    <section className="wv-sec wv-wk-faq" id="faq" aria-label="Work FAQs">
      <div className="wv-wrap">
        <div className="wv-sec-head">
          <KineticTitle lines={['Frequently asked', 'questions']} accent={1} className="wv-h2" />
          <Reveal className="wv-sec-aside">
            <p>Quick answers on timelines, industries, stacks and handover.</p>
            <Link href="/faq" className="wv-link">
              Read all FAQs <Arrow size={14} />
            </Link>
          </Reveal>
        </div>

        <div className="wv-wk-acc">
          {WORK_FAQS.map((item) => {
            const open = openId === item.id
            const btnId = `wk-faq-btn-${item.id}`
            const panelId = `wk-faq-panel-${item.id}`
            return (
              <div key={item.id} className="wv-acc">
                <button
                  id={btnId}
                  type="button"
                  className="wv-acc-btn wv-wk-acc-btn"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenId(open ? null : item.id)}
                >
                  <span>{item.question}</span>
                  <span className={`wv-plus${open ? ' is-open' : ''}`} aria-hidden />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="wv-acc-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.3, ease }}
                    >
                      <p className="wv-wk-acc-a">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
