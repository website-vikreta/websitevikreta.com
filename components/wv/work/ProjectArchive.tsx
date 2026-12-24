'use client'

import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { Arrow, HoverLetters, KineticTitle, Photo, Reveal, ease } from '@/components/wv/ui'
import { WEB_PROJECTS, type WebProject } from '@/lib/work-data'

type ViewMode = 'grid' | 'index'

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

function GridView({ items }: { items: WebProject[] }) {
  return (
    <div className="wv-wk-grid">
      {items.map((project, i) => {
        const skills = project.skills.split('/').map((s) => s.trim())
        return (
          <Reveal key={project.slug} delay={0.05 * i}>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="wv-wk-proj"
              aria-label={`${project.title}: visit live site (opens in a new tab)`}
            >
              <div className="wv-wk-proj-frame">
                <div className="wv-wk-browser" aria-hidden>
                  <i />
                  <i />
                  <i />
                  <span>{hostOf(project.href)}</span>
                </div>
                <div className="wv-wk-proj-shot">
                  {project.image && (
                    <Photo
                      src={project.image}
                      alt={project.imageAlt ?? `${project.title} website preview`}
                      sizes="(min-width: 960px) 46vw, (min-width: 720px) 48vw, 100vw"
                    />
                  )}
                </div>
              </div>
              <div className="wv-wk-proj-body">
                <div className="wv-wk-proj-top">
                  {/* eslint-disable-next-line @next/next/no-img-element -- SVG/PNG client logo */}
                  <img src={project.logo} alt={project.title} className="wv-card-logo" style={{ height: 26 }} />
                  <span className="wv-wk-proj-go" aria-hidden>
                    <Arrow size={18} />
                  </span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="wv-card-tags">
                  {skills.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            </a>
          </Reveal>
        )
      })}
    </div>
  )
}

function IndexView({ items }: { items: WebProject[] }) {
  const reduce = useReducedMotion()
  const [hover, setHover] = useState<number | null>(null)
  const list = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 350, damping: 30 })
  const y = useSpring(my, { stiffness: 350, damping: 30 })

  return (
    <div
      ref={list}
      className="wv-svc-list wv-wk-index"
      onPointerMove={(e) => {
        if (!list.current || e.pointerType !== 'mouse') return
        const r = list.current.getBoundingClientRect()
        mx.set(e.clientX - r.left)
        my.set(e.clientY - r.top)
      }}
      onPointerLeave={() => setHover(null)}
    >
      {items.map((project, i) => (
        <Reveal key={project.slug} delay={0.04 * i}>
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="wv-svc-row wv-wk-row"
            onPointerEnter={() => setHover(i)}
            aria-label={`${project.title}: visit live site (opens in a new tab)`}
          >
            <span className="wv-svc-n">0{i + 1}</span>
            <span className="wv-svc-t">
              <HoverLetters text={project.title} />
            </span>
            <span className="wv-svc-d">
              <span className="wv-wk-row-host">{hostOf(project.href)}</span>
              {project.description}
            </span>
            <span className="wv-svc-go">
              <Arrow size={22} />
            </span>
            {project.image && (
              <span className="wv-svc-mobile-img">
                <Photo src={project.image} alt="" sizes="100vw" />
              </span>
            )}
          </a>
        </Reveal>
      ))}
      <AnimatePresence>
        {hover !== null && !reduce && items[hover]?.image && (
          <motion.div
            className="wv-svc-float"
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0.6, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.25, ease }}
            aria-hidden
          >
            <AnimatePresence mode="popLayout">
              <motion.div
                key={hover}
                className="wv-svc-float-in"
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.35, ease }}
              >
                <Photo src={items[hover].image!} alt="" sizes="320px" />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function ProjectArchive() {
  const [mode, setMode] = useState<ViewMode>('grid')

  return (
    <section className="wv-sec wv-wk-archive" id="selected-websites" aria-label="Selected Websites">
      <div className="wv-wrap">
        <div className="wv-sec-head">
          <KineticTitle lines={['Selected', 'websites']} accent={1} className="wv-h2" />
          <Reveal className="wv-sec-aside">
            <p>Live production builds shipped for founders and product teams across industries.</p>
            <div className="wv-wk-toggle" role="group" aria-label="View mode">
              <button
                type="button"
                aria-pressed={mode === 'grid'}
                className={mode === 'grid' ? 'is-on' : ''}
                onClick={() => setMode('grid')}
              >
                Grid
              </button>
              <button
                type="button"
                aria-pressed={mode === 'index'}
                className={mode === 'index' ? 'is-on' : ''}
                onClick={() => setMode('index')}
              >
                Index
              </button>
            </div>
          </Reveal>
        </div>

        {mode === 'grid' ? <GridView items={WEB_PROJECTS} /> : <IndexView items={WEB_PROJECTS} />}
      </div>
    </section>
  )
}
