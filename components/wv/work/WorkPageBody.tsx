'use client'

import { STATS } from '@/components/wv/data'
import { CountUp, KineticTitle, Reveal } from '@/components/wv/ui'
import { WorkHero } from './WorkHero'
import { WorkCases } from './WorkCases'
import { ProjectArchive } from './ProjectArchive'
import { WorkQuotes } from './WorkQuotes'
import { WorkFaq } from './WorkFaq'

function WorkStats() {
  return (
    <section className="wv-stats" aria-label="The Numbers So Far">
      <div className="wv-wrap wv-stats-in">
        <KineticTitle lines={['The numbers', 'so far']} className="wv-h2 is-dark" />
        <div className="wv-stats-grid">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={0.06 * i} className="wv-stat">
              <strong>
                <CountUp to={s.n} suffix={s.suffix} />
              </strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function WorkPageBody() {
  return (
    <main>
      <WorkHero />
      <WorkCases />
      <ProjectArchive />
      <WorkStats />
      <WorkQuotes />
      <WorkFaq />
    </main>
  )
}
