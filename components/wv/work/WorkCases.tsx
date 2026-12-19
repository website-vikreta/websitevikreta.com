'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { WORK } from '@/components/wv/data'
import { Arrow, KineticTitle, Photo, Reveal, ease } from '@/components/wv/ui'
import { CASE_STUDIES, type CaseStudy } from '@/lib/work-data'

type FilterId = 'all' | 'ai' | 'web' | 'uiux'

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI Automation' },
  { id: 'web', label: 'Websites' },
  { id: 'uiux', label: 'UI/UX & Systems' },
]

function matchesFilter(study: CaseStudy, filter: FilterId) {
  if (filter === 'all') return true
  const tags = study.tags.toLowerCase()
  if (filter === 'ai') return tags.includes('ai') || tags.includes('automation')
  if (filter === 'web') return tags.includes('website') || tags.includes('marketing')
  return tags.includes('ui/ux') || tags.includes('design system')
}

const workBySlug = new Map(WORK.filter((w) => w.slug).map((w) => [w.slug!, w]))

export function WorkCases() {
  const [filter, setFilter] = useState<FilterId>('all')
  const reduce = useReducedMotion()
  const items = CASE_STUDIES.filter((s) => matchesFilter(s, filter))

  return (
    <section className="wv-sec wv-wk-cases" id="case-studies" aria-label="Case Studies">
      <div className="wv-wrap">
        <div className="wv-sec-head">
          <KineticTitle lines={['Case', 'studies']} accent={1} className="wv-h2" />
          <Reveal className="wv-sec-aside">
            <p>Real client work with measurable outcomes. Not mockups, not concept decks.</p>
            <Link href="/work/case-studies" className="wv-link">
              All case studies <Arrow size={14} />
            </Link>
          </Reveal>
        </div>

        <div className="wv-wk-filter" role="tablist" aria-label="Filter case studies by discipline">
          {FILTERS.map((f) => {
            const count = CASE_STUDIES.filter((s) => matchesFilter(s, f.id)).length
            const active = filter === f.id
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                className="wv-wk-tab"
                onClick={() => setFilter(f.id)}
              >
                <span>{f.label}</span>
                <small aria-hidden>{count}</small>
              </button>
            )
          })}
          <span className="wv-sr" aria-live="polite">
            Showing {items.length} case {items.length === 1 ? 'study' : 'studies'}
          </span>
        </div>

        <div className="wv-wk-case-list">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((study, i) => {
              const homeWork = workBySlug.get(study.slug)
              const tags = study.tags.split('/').map((t) => t.trim())
              return (
                <motion.article
                  key={study.slug}
                  layout={!reduce}
                  className={`wv-card wv-wk-case${i === 0 && filter === 'all' ? ' is-lead' : ''}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.45, ease }}
                >
                  <Link href={`/work/${study.slug}`} className="wv-card-link" aria-label={`${study.company}: ${study.title}`}>
                    <div className="wv-card-img">
                      {homeWork?.image ? (
                        <div className="wv-card-shot">
                          <Photo
                            src={homeWork.image}
                            alt={homeWork.imageAlt ?? `${study.company} website preview`}
                            sizes="(min-width: 960px) 58vw, 100vw"
                          />
                        </div>
                      ) : (
                        <div className="wv-card-type" aria-hidden>
                          <span>{study.company}</span>
                          <strong>{study.metric?.value ?? study.company}</strong>
                          {study.metric?.label && <em>{study.metric.label}</em>}
                        </div>
                      )}
                    </div>
                    <div className="wv-card-body">
                      <div className="wv-card-top">
                        {/* eslint-disable-next-line @next/next/no-img-element -- SVG/PNG client logo */}
                        <img
                          src={study.logo}
                          alt={study.company}
                          className="wv-card-logo"
                          style={{ height: homeWork?.logoH ?? 32 }}
                        />
                        {homeWork?.year && <span className="wv-card-year">{homeWork.year}</span>}
                      </div>
                      <h3>{study.title}</h3>
                      <p className="wv-wk-case-sub">{study.excerpt}</p>
                      <div className="wv-card-tags">
                        {tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      {study.metric && (
                        <div className="wv-card-metric">
                          <strong>{study.metric.value}</strong>
                          <span>{study.metric.label}</span>
                        </div>
                      )}
                      <span className="wv-card-go">
                        Read case study <Arrow size={14} />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
