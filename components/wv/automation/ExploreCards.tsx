import Link from 'next/link'
import type { ReactNode } from 'react'
import { Arrow } from '../ui'
import './explore.css'

export type ExploreRow = {
  id: string
  title: string
  blurb?: string
  href: string
  tag?: string
}

export type ExploreCard = {
  id: string
  title: string
  blurb: string
  href: string
  cta: string
  glyph?: string
  tag?: string
  rows?: ExploreRow[]
  stat?: { value: string; label: string }
}

const GLYPHS: Record<string, ReactNode> = {
  'conversational-ai': <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12h5" /></>,
  'automation-ops': <><rect x="3" y="4" width="6" height="6" rx="1.5" /><rect x="15" y="14" width="6" height="6" rx="1.5" /><path d="M9 7h4a2 2 0 0 1 2 2v8" /></>,
  'ai-content-ads': <><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" /></>,
  'ai-search-visibility': <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5M8 10.5h5M10.5 8v5" /></>,
  'workflow-automation': <><rect x="3" y="4" width="6" height="6" rx="1.5" /><rect x="15" y="14" width="6" height="6" rx="1.5" /><path d="M9 7h4a2 2 0 0 1 2 2v8" /></>,
  'hr-automation': <><circle cx="9" cy="8" r="3" /><path d="M4 19a5 5 0 0 1 10 0M17 8h4M17 12h4M17 16h3" /></>,
  'proposal-automation': <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="m9 13 2 2 4-4" /></>,
  'finance-automation': <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 9h18M7 15h3" /></>,
  'ai-voice-agents': <><path d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" /></>,
  'whatsapp-automation': <><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" /><path d="M8.5 9.5c.5 3 2 4.5 5 5l1-2 2 1c-.5 1.5-1.5 2-3 1.5-3.5-1-5.5-3-6-6-.3-1 .3-2 1.5-2.5l1 2z" /></>,
  'conversational-commerce': <><path d="M3 4h2l2 11h11l2-8H6" /><circle cx="9" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" /></>,
  'content-automation': <><path d="M4 20l4-1 10-10a2.1 2.1 0 0 0-3-3L5 16z" /><path d="M14 6l4 4M4 4h6M4 8h4" /></>,
  'ai-ugc-ads': <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m10 9 5 3-5 3z" /></>,
}

function Glyph({ name }: { name?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      {name && GLYPHS[name] ? GLYPHS[name] : <path d="M4 7h16M4 12h10M4 17h5" />}
    </svg>
  )
}

/** Numbered service cards: group, its child pages and one clear way in. Shared by the AI hub and pillar pages. */
export function ExploreCards({ cards, label, className = '' }: { cards: ExploreCard[]; label: string; className?: string }) {
  return (
    <ul className={`wv-xcs is-${Math.min(cards.length, 4)}${className ? ` ${className}` : ''}`} aria-label={label}>
      {cards.map((c, i) => (
        <li key={c.id}>
          <article className="wv-xc">
            <div className="wv-xc-top">
              <span className="wv-xc-tile"><Glyph name={c.glyph} /></span>
              <span className="wv-xc-n">0{i + 1}</span>
            </div>
            <h3 className="wv-xc-h">
              {c.title}
              {c.tag && <em className="wv-chip">{c.tag}</em>}
            </h3>
            <p className="wv-xc-d">{c.blurb}</p>
            {c.stat && (
              <p className="wv-xc-stat">
                <b>{c.stat.value}</b>
                <span>{c.stat.label}</span>
              </p>
            )}
            {c.rows?.length ? (
              <ul className="wv-xc-rows">
                {c.rows.map((r) => (
                  <li key={r.id}>
                    <Link href={r.href}>
                      <span>
                        <b>
                          {r.title}
                          {r.tag && <em className="wv-chip">{r.tag}</em>}
                        </b>
                        {r.blurb && <small>{r.blurb}</small>}
                      </span>
                      <Arrow size={16} />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : <span className="wv-xc-fill" />}
            <Link href={c.href} className="wv-btn wv-btn-ghost wv-xc-btn">
              <span>{c.cta}</span> <Arrow size={15} />
            </Link>
          </article>
        </li>
      ))}
    </ul>
  )
}
