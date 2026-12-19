'use client'

import Link from 'next/link'
import { WORK } from '@/components/wv/data'
import { Arrow, Chevron, KineticTitle, Photo, Reveal } from '@/components/wv/ui'
import { CASE_STUDIES } from '@/lib/work-data'

const workBySlug = new Map(WORK.filter((w) => w.slug).map((w) => [w.slug!, w]))

export function CaseStudiesPageContent() {
  return (
    <main>
      <section className="wv-page wv-ws-hero" aria-label="Case Studies Hero">
        <div className="wv-grid-bg" aria-hidden />
        <div className="wv-wrap">
          <Link href="/work" className="wv-ws-back">
            <Chevron />
            Back to work
          </Link>
          <h1 className="wv-h1 wv-page-h1">
            <KineticTitle as="span" lines={['Case', 'studies']} accent={1} delay={0.08} />
          </h1>
          <Reveal delay={0.3}>
            <p className="wv-page-lead">
              Before-and-after stories from real engagements: what was broken, what we built, and what changed for the client.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="wv-ws-list" aria-label="All Case Studies">
        <div className="wv-wrap">
          <div className="wv-ws-grid">
            {CASE_STUDIES.map((study, index) => {
              const homeWork = workBySlug.get(study.slug)
              const tags = study.tags.split('/').map((t) => t.trim())
              return (
                <Reveal key={study.slug} delay={(index % 2) * 0.06}>
                  <Link href={`/work/${study.slug}`} className="wv-ws-card">
                    <div className="wv-ws-card-media">
                      {homeWork?.image ? (
                        <div className="wv-ws-card-shot">
                          <Photo
                            src={homeWork.image}
                            alt={homeWork.imageAlt ?? `${study.company} website preview`}
                            sizes="(min-width: 720px) 46vw, 100vw"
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

                    <div className="wv-ws-card-body">
                      <div className="wv-ws-card-top">
                        {/* eslint-disable-next-line @next/next/no-img-element -- SVG/PNG client logo */}
                        <img
                          src={study.logo}
                          alt={study.company}
                          className="wv-card-logo"
                          style={{ height: homeWork?.logoH ?? 30 }}
                        />
                        {homeWork?.year && <span className="wv-card-year">{homeWork.year}</span>}
                      </div>

                      <h2>{study.title}</h2>
                      <p>{study.excerpt}</p>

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
                        Read full case study <Arrow size={14} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>

          <div className="wv-ws-foot">
            <Link href="/work" className="wv-btn wv-btn-ghost">
              View all work <Arrow size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
