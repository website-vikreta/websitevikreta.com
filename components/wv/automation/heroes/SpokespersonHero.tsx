'use client'

import Image from 'next/image'
import type { Branch, Product } from '@/content/ai/types'
import { PERSONAS } from '@/content/ai/personas'
import { HeroCopy } from '../HeroCopy'
import { ToolIcon, heroCopyProps, useClock } from './UgcHero'
import './heroes-c.css'

const SCRIPT = [
  { k: 'Hook', t: 'Meet the new team plan.' },
  { k: 'Value', t: 'One place for briefs, files and approvals.' },
  { k: 'CTA', t: 'Start today. No new tools for your team.' },
]

/** Product-specific hero for the AI spokesperson page: one presenter, every update. */
export default function SpokespersonHero({ branch, product }: { branch: Branch; product?: Product }) {
  const ira = PERSONAS.ira
  const { ref, t } = useClock(6400, 60)
  const line = Math.min(SCRIPT.length, Math.floor(t / 1400))
  const approved = line >= SCRIPT.length
  const rendered = t >= 4800
  const labelled = t >= 5400
  const exported = t >= 6100

  return (
    <section ref={ref} className="wv-hc wv-hc-spokes" aria-label={product?.name ?? branch.name}>
      <div className="wv-grid-bg" aria-hidden />
      <div className="wv-wrap wv-hc-in">
        <HeroCopy {...heroCopyProps(branch, product, 'Ira reads your script on camera. Change a line and re-render, no shoot.')} />
        <div className="wv-hc-spokes-stage">
          <div className="wv-hc-spokes-portrait">
            <Image src={ira.img.threeQuarter} alt={ira.img.alt} fill sizes="(min-width: 960px) 24vw, (min-width: 600px) 40vw, 100vw" preload />
            <span className="wv-hc-spokes-ai">AI presenter</span>
            <span className="wv-hc-spokes-name">Ira · on camera</span>
            <span className="wv-hc-spokes-formats"><span>9:16</span><span>1:1</span></span>
          </div>
          <div className="wv-hc-spokes-side">
            <div className="wv-hc-spokes-card is-script">
              <div className="wv-hc-spokes-card-h">
                <ToolIcon k="slack" size={15} />
                <span>Script</span>
                <b>{approved ? 'Approved' : 'Draft'}</b>
              </div>
              <div className="wv-hc-spokes-lines">
                {SCRIPT.map((s, i) => (
                  <p key={s.t} className={`${i < line ? 'is-on' : ''}${!approved && i === line - 1 ? ' is-active' : ''}`}>
                    <em>{s.k}</em>
                    <span>{s.t}</span>
                  </p>
                ))}
              </div>
            </div>
            <div className="wv-hc-spokes-card is-render">
              <div className="wv-hc-spokes-card-h">
                <ToolIcon k="elevenlabs" size={15} />
                <span>Render</span>
                <b>{exported ? '2 files' : rendered ? 'Working' : 'Waiting'}</b>
              </div>
              <div className="wv-hc-spokes-bars" aria-hidden>
                {Array.from({ length: 18 }, (_, i) => (
                  <i key={i} className={rendered ? 'is-on' : ''} style={{ height: `${14 + ((i * 17) % 30)}px`, transitionDelay: rendered ? `${i * 35}ms` : '0ms' }} />
                ))}
              </div>
              <div className="wv-hc-spokes-chips">
                <span className={labelled ? 'is-on' : ''}>AI label</span>
                <span className={exported ? 'is-on' : ''}>9:16 + 1:1</span>
                <span className={exported ? 'is-on' : ''}>Captions</span>
              </div>
            </div>
            <div className="wv-hc-spokes-update">
              <ToolIcon k="notion" size={15} />
              <span>Change line 2</span>
              <b>Re-render, no shoot</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
