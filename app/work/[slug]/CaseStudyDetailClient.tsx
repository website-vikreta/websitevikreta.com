'use client'

import Link from 'next/link'
import { WORK } from '@/components/wv/data'
import { Arrow, Chevron, KineticTitle, Photo, Reveal } from '@/components/wv/ui'
import type { CaseStudy } from '@/lib/work-data'

interface Props {
  study: CaseStudy
}

const workBySlug = new Map(WORK.filter((w) => w.slug).map((w) => [w.slug!, w]))

export function CaseStudyDetailClient({ study }: Props) {
  const homeWork = workBySlug.get(study.slug)
  const tags = study.tags.split('/').map((t) => t.trim())
  const beats = [
    { n: '01', title: 'The problem', body: study.challenge },
    { n: '02', title: 'What we did', body: study.approach },
    { n: '03', title: 'What changed', body: study.result },
  ]

  return (
    <main>
      <section className="wv-page wv-ws-hero" aria-label="Case Study Hero">
        <div className="wv-grid-bg" aria-hidden />
        <div className="wv-wrap">
          <Link href="/work" className="wv-ws-back">
            <Chevron />
            Back to work
          </Link>

          <div className="wv-ws-detail-hero">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element -- SVG/PNG client logo */}
              <img src={study.logo} alt={study.company} className="wv-ws-detail-logo" />

              <h1 className="wv-h1 wv-page-h1">
                <KineticTitle as="span" lines={[study.title]} delay={0.08} />
              </h1>

              <Reveal delay={0.25}>
                <p className="wv-page-lead">{study.subtitle}</p>
                <div className="wv-ws-detail-meta">
                  <div className="wv-card-tags">
                    {tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  {homeWork?.year && <span className="wv-card-year">{homeWork.year}</span>}
                </div>

                {study.metric && (
                  <div className="wv-ws-detail-metric">
                    <strong>{study.metric.value}</strong>
                    <span>{study.metric.label}</span>
                  </div>
                )}
              </Reveal>
            </div>

            <Reveal delay={0.18}>
              {homeWork?.image ? (
                <div className="wv-ws-detail-shot">
                  <Photo
                    src={homeWork.image}
                    alt={homeWork.imageAlt ?? `${study.company} website preview`}
                    priority
                    sizes="(min-width: 960px) 44vw, 100vw"
                  />
                </div>
              ) : (
                <div className="wv-card-type" aria-hidden>
                  <span>{study.company}</span>
                  <strong>{study.metric?.value ?? study.company}</strong>
                  {study.metric?.label && <em>{study.metric.label}</em>}
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="wv-ws-story" aria-label="Case Study Details">
        <div className="wv-wrap">
          <div className="wv-ws-beats">
            {beats.map((beat, i) => (
              <Reveal key={beat.n} delay={0.05 * i} className="wv-ws-beat">
                <span className="wv-ws-beat-n" aria-hidden>{beat.n}</span>
                <h2>{beat.title}</h2>
                <p>{beat.body}</p>
              </Reveal>
            ))}
          </div>

          {study.testimonial && (
            <Reveal delay={0.15} className="wv-ws-quote">
              <blockquote>&ldquo;{study.testimonial.quote}&rdquo;</blockquote>
              <p>{study.testimonial.role}</p>
            </Reveal>
          )}

          <div className="wv-ws-actions">
            {study.externalUrl && (
              <a
                href={study.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wv-btn wv-btn-y"
              >
                Visit live site <Arrow size={15} />
              </a>
            )}
            <Link href="/work/case-studies" className="wv-btn wv-btn-ghost">
              All case studies <Arrow size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
