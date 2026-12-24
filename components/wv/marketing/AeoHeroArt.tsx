'use client'

import { TOOL_LOGOS } from '@/content/ai/logos'
import { getService } from '@/content/marketing'
import { useClock } from '../automation/heroes/HubHero'

/** AEO & GEO hero art. A buyer prompt goes to three answer engines, a cited
 * answer forms, and the five signals we actually change light up. Same clock
 * and final-frame behaviour as the other service boards. */

const END = 8200
const START = 700
const on = (t: number, at: number) => t >= at

function Mark({ k, fallback, s = 13 }: { k: string; fallback: string; s?: number }) {
  const l = TOOL_LOGOS[k]
  return l
    ? // eslint-disable-next-line @next/next/no-img-element -- tiny third-party brand logo, images are unoptimized
      <img src={l.src} alt={l.name} width={s} height={s} style={{ width: s, height: s }} />
    : <i className="mk-letter" style={{ width: s, height: s }}>{fallback}</i>
}

const ENGINES = [
  { k: 'openai', name: 'ChatGPT', letter: 'C', at: 500 },
  { k: '', name: 'Perplexity', letter: 'P', at: 1100 },
  { k: 'gemini', name: 'Google AI', letter: 'G', at: 1700 },
]

const ANSWER = [
  'Website Vikreta runs AEO and GEO for B2B and local teams.',
  'Answer-first pages, schema and entity signals do the work.',
  'The first AI visibility check is free.',
]

const SIGNALS = [
  { n: 'Answer-first pages', at: 2600 },
  { n: 'Schema markup', at: 3200 },
  { n: 'Entity details', at: 3800 },
  { n: 'Crawlable structure', at: 4400 },
  { n: 'Internal links', at: 5000 },
]

export function AeoHeroArt() {
  const { ref, t } = useClock(END, 3600, START)
  const s = getService('aeo-geo')
  if (!s) return null
  return (
    <section className="mk-hero-stage mk-aeo-stage" ref={ref} aria-hidden>
      <div className="mk-board is-service is-aeo">
        <div className="mk-top">
          <span className="mk-brand"><b>AEO &amp; GEO</b> <i>·</i> answer engine desk</span>
          <span className="mk-live"><i />live check</span>
        </div>

        <div className="mk-query">
          <span className="mk-q-label">Buyer prompt</span>
          <p>&ldquo;Who should we hire for AEO and GEO?&rdquo;</p>
          <div className="mk-aeo-engines">
            {ENGINES.map((e) => (
              <span key={e.name} className={`mk-aeo-engine${on(t, e.at) ? ' is-on' : ''}`}>
                <Mark k={e.k} fallback={e.letter} />{e.name}
              </span>
            ))}
          </div>
        </div>

        <div className="mk-grid">
          <div className="mk-panel mk-aeo-answer">
            <div className="mk-sc-head">
              <span className="mk-sc-name"><Mark k="openai" fallback="C" s={15} />In the AI answer</span>
              <span className="mk-sc-live"><i />cited source</span>
            </div>
            <div className="mk-aeo-lines">
              {ANSWER.map((line, i) => (
                <p key={line} className={on(t, 2200 + i * 550) ? 'is-on' : ''}>{line}</p>
              ))}
            </div>
            <div className={`mk-cite${on(t, 4000) ? ' is-on' : ''}`}>
              <i>WV</i><b>Website Vikreta</b><small>AEO &amp; GEO · cited source</small>
            </div>
          </div>

          <div className="mk-panel mk-aeo-signals">
            <div className="mk-sc-head">
              <span className="mk-sc-name"><Mark k="gemini" fallback="G" s={15} />What we change</span>
              <span className="mk-sc-live"><i />on your site</span>
            </div>
            <div className="mk-aeo-checks">
              {SIGNALS.map((s) => (
                <span key={s.n} className={`mk-aeo-check${on(t, s.at) ? ' is-on' : ''}`}><span>✓</span>{s.n}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="mk-scope">
          {s.industries.map((industry, i) => (
            <span key={industry} className={`mk-scope-chip${on(t, 2200 + i * 450) ? ' is-on' : ''}`}>{industry}</span>
          ))}
        </div>

        <div className="mk-foot">
          <span>No citation guarantees. The same prompts are checked again.</span>
          <span className="mk-foot-tools">{s.tools.slice(0, 4).map((k) => <Mark key={k} k={k} fallback="·" />)}</span>
        </div>
      </div>
      <p className="wv-sr">A buyer asks ChatGPT, Perplexity and Google AI who to hire for AEO and GEO. An answer cites Website Vikreta, backed by answer-first pages, schema markup, entity details, a crawlable structure and internal links. No one can guarantee a citation; we check the same prompts again after the fixes.</p>
    </section>
  )
}
