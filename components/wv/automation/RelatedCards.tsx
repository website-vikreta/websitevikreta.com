import Link from 'next/link'
import type { Persona } from '@/content/ai/types'
import { Arrow } from '../ui'
import { Avatar } from './Persona'
import { PrefillLink } from './LeadForm'
import './explore.css'

export type RelatedCard = {
  id: string
  title: string
  blurb: string
  persona: Persona
  cta: string
  href?: string
  prefill?: string
}

/** "Pairs well with" / "Keep exploring": the same numbered card as ExploreCards, with the persona in the tile. */
export function RelatedCards({ cards, label }: { cards: RelatedCard[]; label: string }) {
  return (
    <ul className={`wv-xcs is-${Math.min(cards.length, 4)}`} aria-label={label}>
      {cards.map((c, i) => {
        const inner = (
          <>
            <span className="wv-xc-top">
              <span className="wv-xc-tile is-persona"><Avatar persona={c.persona} px={44} /></span>
              <span className="wv-xc-n">0{i + 1}</span>
            </span>
            <h3 className="wv-xc-h">{c.title}</h3>
            <p className="wv-xc-d">{c.blurb}</p>
            <span className="wv-xc-fill" />
            <span className="wv-btn wv-btn-ghost wv-xc-btn" aria-hidden><span>{c.cta}</span> <Arrow size={15} /></span>
          </>
        )
        return (
          <li key={c.id}>
            {c.href ? (
              <Link href={c.href} className="wv-xc">{inner}</Link>
            ) : (
              <PrefillLink interest={c.prefill ?? c.title} className="wv-xc">{inner}</PrefillLink>
            )}
          </li>
        )
      })}
    </ul>
  )
}
