'use client'

import { useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Arrow, KineticTitle, Magnetic, Reveal, Star } from '@/components/wv/ui'

interface Opening {
  _id: string
  title: string
  slug: string
  type: string
  stipend: string
  positions: number
  flag?: string[] | string
  isActive: boolean
  shortDescription: string
  prerequisites: string[]
  skills: string[]
}

interface Props {
  openings: Opening[]
}

const ALL_FILTER = 'All'
const ACTIVE_FILTER = 'Active Roles'
const MAX_VISIBLE_SKILLS = 4

const HOW_WE_WORK = [
  { t: 'Real client work', d: 'Ship websites, products and automations that real businesses actually use.' },
  { t: 'Hybrid or remote', d: 'Flexible setups out of Pune or wherever you do your best work.' },
  { t: 'Direct feedback', d: 'A small team and weekly sprints, with no layers of approval in the way.' },
  { t: 'AI-first habits', d: 'Build hands-on experience across modern design, dev and automation tools.' },
]

// Older Sanity docs pre-date the array migration and still store `flag` as a plain string.
function flagsOf(flag: Opening['flag']): string[] {
  if (!flag) return []
  return Array.isArray(flag) ? flag : [flag]
}

// A closed role cannot be "Hiring Urgently", so drop that flag once isActive is false.
function visibleFlagsOf(opening: Opening): string[] {
  const flags = flagsOf(opening.flag)
  return opening.isActive ? flags : flags.filter((f) => f !== 'Hiring Urgently')
}

export default function CareersClient({ openings }: Props) {
  const heroRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.25])
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60])

  const filters = useMemo(() => {
    const flags = Array.from(new Set(openings.flatMap((o) => flagsOf(o.flag))))
    const hasClosedRoles = openings.some((o) => !o.isActive)
    return [...(hasClosedRoles ? [ACTIVE_FILTER] : []), ...flags, ALL_FILTER]
  }, [openings])

  const [activeFilter, setActiveFilter] = useState(
    filters.includes(ACTIVE_FILTER) ? ACTIVE_FILTER : ALL_FILTER,
  )

  const filteredOpenings = useMemo(() => {
    if (activeFilter === ALL_FILTER) return openings
    if (activeFilter === ACTIVE_FILTER) return openings.filter((o) => o.isActive)
    return openings.filter((o) => visibleFlagsOf(o).includes(activeFilter))
  }, [openings, activeFilter])

  return (
    <main>
      <section className="wv-page wv-cr-hero" ref={heroRef} aria-label="Careers hero">
        <div className="wv-grid-bg" aria-hidden />
        <motion.div className="wv-wrap" style={{ opacity, y }}>
          <nav className="wv-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden>/</span>
            <span>Careers</span>
          </nav>
          <h1 className="wv-h1 wv-page-h1">
            <KineticTitle as="span" lines={['Build things', 'that ship.']} accent={1} delay={0.1} />
          </h1>
          <Reveal delay={0.45}>
            <p className="wv-page-lead">
              Join Website Vikreta in Pune or remotely. We design, build and automate websites, products and AI systems for businesses around the world.
            </p>
            <div className="wv-cta-row">
              <Magnetic>
                <Link href="#openings" className="wv-btn wv-btn-y">
                  See open roles <Arrow size={15} />
                </Link>
              </Magnetic>
              <Link href="/about" className="wv-btn wv-btn-ghost">
                Meet the team
              </Link>
            </div>
          </Reveal>
        </motion.div>
      </section>

      <section id="openings" className="wv-sec wv-cr-roles" aria-label="Open roles">
        <div className="wv-wrap">
          <div className="wv-sec-head">
            <KineticTitle lines={['Open', 'roles']} accent={1} className="wv-h2" />
            <Reveal className="wv-sec-aside">
              <p>All roles are flexible and available in hybrid and remote formats.</p>
            </Reveal>
          </div>

          {filters.length > 1 && (
            <div role="group" aria-label="Filter openings" className="wv-cr-filters">
              {filters.map((filter) => {
                const isActive = filter === activeFilter
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className="wv-cr-tab"
                  >
                    {filter}
                  </button>
                )
              })}
            </div>
          )}

          {filteredOpenings.length === 0 ? (
            <p className="wv-cr-empty">No openings in this category right now.</p>
          ) : (
            <div className="wv-cr-grid">
              {filteredOpenings.map((opening, i) => {
                const openingFlags = visibleFlagsOf(opening)
                const shownSkills = opening.skills.slice(0, MAX_VISIBLE_SKILLS)
                const extraSkills = Math.max(0, opening.skills.length - MAX_VISIBLE_SKILLS)
                return (
                  <Reveal key={opening.slug} delay={(i % 3) * 0.06}>
                    <Link
                      href={`/careers/${opening.slug}`}
                      className={`wv-cr-card${opening.isActive ? '' : ' is-closed'}`}
                    >
                      <div className="wv-cr-top">
                        <span className="wv-cr-meta">
                          {opening.type} · {opening.positions}{' '}
                          {opening.positions === 1 ? 'opening' : 'openings'}
                          {!opening.isActive && ' · Closed'}
                        </span>
                        {openingFlags.length > 0 && (
                          <div className="wv-cr-flags">
                            {openingFlags.map((f) => (
                              <span
                                key={f}
                                className={`wv-chip${f === 'Hiring Urgently' ? ' is-urgent' : ''}`}
                              >
                                {f}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <h3>{opening.title}</h3>
                      <p className="wv-cr-desc">{opening.shortDescription}</p>

                      {shownSkills.length > 0 && (
                        <div className="wv-card-tags wv-cr-skills">
                          {shownSkills.map((skill) => (
                            <span key={skill}>{skill}</span>
                          ))}
                          {extraSkills > 0 && <span className="is-more">+{extraSkills}</span>}
                        </div>
                      )}

                      <div className="wv-cr-foot">
                        <span className="wv-cr-pay">
                          ₹{opening.stipend}
                          <small>per month</small>
                        </span>
                        <span className="wv-cr-go">
                          <span>View &amp; Apply</span>
                          <span className="wv-cr-go-ic" aria-hidden>
                            <Arrow size={16} />
                          </span>
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                )
              })}
            </div>
          )}
        </div>
      </section>

      <section className="wv-sec wv-cr-why" aria-label="Working with us">
        <div className="wv-wrap">
          <div className="wv-sec-head">
            <KineticTitle lines={['How it', 'works here']} accent={1} className="wv-h2" />
            <Reveal className="wv-sec-aside">
              <p>Simple setup, real responsibility from week one.</p>
              <Link href="/work" className="wv-link">
                See the work <Arrow size={14} />
              </Link>
            </Reveal>
          </div>
          <div className="wv-ab-cards">
            {HOW_WE_WORK.map((item, i) => (
              <Reveal key={item.t} delay={0.05 * i} className="wv-ab-card">
                <Star />
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
