'use client'
import Image from 'next/image'
import type { Branch, Product } from '@/content/ai/types'
import { PERSONAS } from '@/content/ai/personas'
import { HeroCopy } from '../HeroCopy'
import { ToolIcon, heroCopyProps, useClock } from './UgcHero'
import './heroes-c.css'

const BRIEF = 'Launch of Blancora fall line, tone: warm, 3x/week'
const SOCIAL_BRIEF = 'Ira, schedule a LinkedIn post tomorrow 10am about our new AI HR page.'
const CH = ['linkedin', 'instagram', 'x', 'wordpress', 'mailchimp']
const SOCIAL_CH = ['linkedin', 'instagram', 'x']
const TITLES = ['Fall line is here', '3 ways to style it', 'Why we made it warm', 'Fall line: what changed', 'Fall letter #1', 'Behind the fabric', 'Customer picks', 'Meet the maker', 'Fall care guide', 'Early access', 'The warm edit', 'Last call: fall', 'Fall recap']
const SOCIAL_TITLES = ['AI HR page is live', 'Less hiring busywork', '3 tasks to automate', 'Onboarding, simplified', 'Calmer Mondays', 'Ask HR, get an answer', 'The 20-hour week', 'PTO without pings', 'HR stack, connected', 'Policies in one place', 'Meet your teammate', 'Shipped this week', 'HR tools: keep or cut']
const DAYS = [2, 4, 6, 9, 11, 13, 16, 18, 20, 23, 25, 27, 30]
const SEED = 8, STEP = 500
const TOTAL = STEP * (DAYS.length - SEED) + 1200

const SECTIONS = [
  {
    h: "What's new this fall",
    p: 'Two new knits, a brushed flannel shirt and the same relaxed cuts. The palette comes from late light: clay, moss and warm cream.',
  },
  {
    h: 'Who it is for',
    p: 'Anyone building a small fall wardrobe that works on repeat. Pieces layer without bulk, in sizes XS to XXL.',
  },
  {
    h: 'How to style it',
    p: 'Wear the flannel open over the rib knit with straight denim. Add the wool scarf after dark. Keep the rest simple.',
  },
]

function Article({ t, sources, words }: { t: number; sources?: string; words?: string }) {
  const ira = PERSONAS.ira
  const s = Math.floor(t / 900) // 0..7
  return (
    <div className="wv-hc-art">
      <div className="wv-hc-art-bar">
        <ToolIcon k="wordpress" size={18} />
        <span className={`wv-hc-pub${s >= 7 ? ' is-on' : ''}`}>Published</span>
      </div>
      <h2 className="wv-hc-art-h1">Blancora fall line: what changed this season</h2>
      {(sources || words) && (
        <p className="wv-hc-art-meta">
          <Image className="wv-hc-av" src={ira.img.front} alt="" width={20} height={20} sizes="20px" />
          <b>Ira</b>
          {sources && <><span className="wv-hc-art-dot" aria-hidden>·</span><span className={`wv-hc-art-src${s >= 7 ? ' is-on' : ''}`}>Sources: {sources}</span></>}
          {words && <><span className="wv-hc-art-dot" aria-hidden>·</span><span>{words}</span></>}
        </p>
      )}
      {SECTIONS.map(({ h, p }, i) => (
        <div key={h} className={`wv-hc-art-sec${s >= i * 2 + 1 ? ' is-on' : ''}`}>
          <h3>{h}</h3>
          <p>{p}</p>
        </div>
      ))}
    </div>
  )
}

export default function ContentHero({ branch, product }: { branch: Branch; product?: Product }) {
  const ira = PERSONAS.ira
  const { ref, t, done, played, replay } = useClock(TOTAL, 50)
  const blog = product?.slug === 'seo-blog-content'
  const social = product?.slug === 'social-media-content'
  const brief = social ? SOCIAL_BRIEF : BRIEF
  const chars = Math.min(brief.length, 24 + Math.floor(t / (social ? 32 : 40)))
  const posted = Math.min(DAYS.length, SEED + Math.floor(t / STEP))
  const titles = social ? SOCIAL_TITLES : TITLES
  const posts = DAYS.map((d, i) => ({ d, ch: (social ? SOCIAL_CH : CH)[i % (social ? SOCIAL_CH.length : CH.length)], title: titles[i] }))
  const demo = product?.page?.demo
  const doc = demo?.kind === 'doc' ? demo : null
  const sources = doc?.fields.find((f) => f.label === 'Sources')?.value
  const words = doc?.fields.find((f) => f.label === 'Length')?.value
  return (
    <section ref={ref} className="wv-hc wv-hc-content" aria-label={product?.name ?? branch.name}>
      <div className="wv-grid-bg" aria-hidden />
      <div className="wv-wrap wv-hc-in">
        <HeroCopy {...heroCopyProps(branch, product, 'Ira turns one brief into a month of scheduled posts.')} />
        <div className="wv-hc-stage">
          <div className="wv-hc-brief">
            <Image className="wv-hc-av is-lg" src={ira.img.front} alt={ira.img.alt} width={32} height={32} sizes="32px" preload />
            <p>
              <strong>Content brief</strong>
              <span>{brief.slice(0, chars)}<i className={`wv-hc-caret${chars >= brief.length ? ' is-done' : ''}`} /></span>
            </p>
            {!blog && <b className="wv-hc-count">{posted} posts scheduled</b>}
          </div>
          {blog ? <Article t={t + 3000} sources={sources} words={words} /> : (
            <div className="wv-hc-cal">
              <div className="wv-hc-cal-h">
                <strong>November</strong>
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((w, i) => <span key={i}>{w}</span>)}
              </div>
              <div className="wv-hc-days">
                {Array.from({ length: 35 }, (_, i) => {
                  const d = i + 1
                  const k = posts.findIndex((p) => p.d === d)
                  const p = posts[k]
                  return (
                    <div key={i} className={`wv-hc-day${d > 30 ? ' is-off' : ''}`}>
                      {d <= 30 && <em>{d}</em>}
                      {p && (
                        <div className={`wv-hc-post${k < posted ? ' is-on' : ''}`}>
                          <span className="wv-hc-post-top">
                            <ToolIcon k={p.ch} size={16} />
                            <span className="wv-hc-time">10:00</span>
                          </span>
                          <span className="wv-hc-post-t">{p.title}</span>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}
          {done && played && <button type="button" className="wv-hc-replay" onClick={replay}>Replay</button>}
        </div>
      </div>
    </section>
  )
}
