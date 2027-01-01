import Link from 'next/link'
import type { Branch, CaseStudy as CaseT, Demo, Product, ProductPage } from '@/content/ai/types'
import { BASE, BRANCHES, PERSONAS, getProduct } from '@/content/ai'
import { CLIENTS } from '@/content/ai/logos'
import { blogList, readingFor, pairsWithOf } from '@/content/ai/links'
import { showPlaceholders } from '@/lib/ai-automations-seo'
import { DemoSlot } from './DemoSlot'
import { PrefillLink } from './LeadForm'
import { RichText } from './RichText'
import { Sec } from './Sections'
import { RelatedCards } from './RelatedCards'
import { ReadCards } from './closing'
import { Arrow, Star } from '../ui'
import './product.css'

export function CaseStudy({ cs, productName, rich }: { cs?: CaseT; productName: string; rich?: boolean }) {
  if (!cs) {
    return (
      <Sec title={['Be our next', 'case study']} accent={1}>
        <div className="wv-ax-cs is-next">
          <p>We are collecting results for {productName}. Run it first, and we will write up what it did for you.</p>
          <PrefillLink interest={`${productName} (case study)`} className="wv-btn wv-btn-primary">Start with {productName}</PrefillLink>
        </div>
      </Sec>
    )
  }
  const logo = CLIENTS[cs.client]
  const ph = cs.placeholder
  if (ph && !showPlaceholders()) return null
  if (!rich) {
    return (
      <Sec title={['Case', 'study']} accent={1}>
        <article className="wv-ax-cs">
          <header>
            {logo && (
              // eslint-disable-next-line @next/next/no-img-element -- client mark
              <img src={logo.src} alt={logo.alt} className="wv-ax-cs-logo" />
            )}
            <h3>{cs.title}</h3>
            {ph && <em className="wv-ax-ph">Placeholder, owner to confirm</em>}
          </header>
          <dl>
            <div><dt>The problem</dt><dd><RichText text={cs.problem} /></dd></div>
            <div><dt>What we built</dt><dd><RichText text={cs.built} /></dd></div>
            <div className="is-result"><dt>The result</dt><dd><RichText text={cs.result} /></dd></div>
          </dl>
        </article>
      </Sec>
    )
  }
  return (
    <Sec title={['Case', 'study']} accent={1}>
      <article className="wv-ax-cs is-rich">
        <header>
          <div className="wv-ax-cs-brand">
            <div className="wv-ax-cs-brand-row">
              {logo && (
                // eslint-disable-next-line @next/next/no-img-element -- client mark
                <img src={logo.src} alt={logo.alt} className="wv-ax-cs-logo" />
              )}
              <span className="wv-ax-cs-kicker">Client story <i aria-hidden>·</i> {productName}</span>
            </div>
            <h3>{cs.title}</h3>
            {ph && <em className="wv-ax-ph">Placeholder, owner to confirm</em>}
          </div>
          <div className="wv-ax-cs-result">
            <span className="wv-ax-cs-result-k">The result</span>
            <p><RichText text={cs.result} /></p>
            <Link href="#how-it-runs" className="wv-link">
              See how it runs <Arrow size={14} />
            </Link>
          </div>
        </header>
        <div className={`wv-ax-cs-grid${cs.flow?.length ? ' is-3' : ''}`}>
          <div className="wv-ax-cs-card">
            <span className="wv-ax-cs-n">01</span>
            <h4>The problem</h4>
            <p><RichText text={cs.problem} /></p>
          </div>
          <div className="wv-ax-cs-card">
            <span className="wv-ax-cs-n">02</span>
            <h4>What we built</h4>
            <p><RichText text={cs.built} /></p>
          </div>
          {cs.flow?.length ? (
            <div className="wv-ax-cs-card is-flow">
              <span className="wv-ax-cs-n">03</span>
              <h4>The flow</h4>
              <ol className="wv-ax-cs-flow">
                {cs.flow.map((f, i) => (
                  <li key={f}>
                    <span aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                    {f}
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </div>
      </article>
    </Sec>
  )
}

export function HowItRuns({ demo, how, rich }: { demo: Demo; how?: ProductPage['how']; rich?: boolean }) {
  return (
    <Sec title={['How it', 'runs']} accent={1} className="wv-ax-how-sec" id="how-it-runs">
      {rich && how ? (
        <div className="wv-ax-how is-rich">
          <div className="wv-ax-how-copy">
            <p className="wv-ax-how-lead">{how.lead}</p>
            <ol className="wv-ax-how-steps">
              {how.steps.map((s, i) => (
                <li key={s.t}>
                  <span className="wv-ax-how-n" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{s.t}</strong>
                    <p>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="wv-ax-how-foot"><Star /> {how.foot ?? 'Transcripts, outcomes and next steps land in your CRM.'}</p>
          </div>
          <div className="wv-ax-how-demo"><DemoSlot demo={demo} variant={demo.kind === 'call' ? 'voice' : 'rich'} /></div>
        </div>
      ) : (
        <div className="wv-ax-how"><DemoSlot demo={demo} /></div>
      )}
    </Sec>
  )
}

export function PairsWith({ branch }: { branch: Branch }) {
  const pair = pairsWithOf(branch.slug, branch.pairsWith)
  return (
    <Sec title={['Pairs well', 'with']} accent={1}>
      <RelatedCards
        label="Pairs well with"
        cards={pair.map((b) => ({
          id: b.slug,
          title: b.name,
          blurb: `${PERSONAS[b.persona].name}: ${b.usp}`,
          href: `${BASE}/${b.slug}`,
          cta: `Explore ${b.name}`,
          persona: PERSONAS[b.persona],
        }))}
      />
    </Sec>
  )
}

export function Reading({ hrefs, seed, title }: { hrefs?: string[]; seed: number; title?: string[] }) {
  return <ReadCards posts={readingFor(hrefs, seed)} title={title} />
}

/** 2 siblings + 1 cross-branch product; uses `page.related` first, tops up automatically. */
export function RelatedProducts({ branch, product, related }: { branch: Branch; product: Product; related: string[] }) {
  const seen = new Set([`${branch.slug}/${product.slug}`])
  const picks: { b: Branch; p: Product }[] = []
  const add = (b?: Branch, p?: Product) => {
    if (!b || !p || seen.has(`${b.slug}/${p.slug}`)) return
    seen.add(`${b.slug}/${p.slug}`)
    picks.push({ b, p })
  }
  related.forEach((r) => { const [bs, ps] = r.split('/'); add(BRANCHES.find((x) => x.slug === bs), getProduct(bs, ps)) })
  branch.products.forEach((p) => picks.filter((x) => x.b.slug === branch.slug).length < 2 && add(branch, p))
  if (!picks.some((x) => x.b.slug !== branch.slug)) {
    const other = BRANCHES.filter((b) => b.slug !== branch.slug)[BRANCHES.indexOf(branch) % (BRANCHES.length - 1)]
    add(other, other.products[0])
  }
  return (
    <Sec title={['Keep', 'exploring']} accent={1}>
      <RelatedCards
        label="Keep exploring"
        cards={picks.slice(0, 3).map(({ b, p }) => ({
          id: `${b.slug}/${p.slug}`,
          title: p.name,
          blurb: p.oneLiner,
          href: p.page ? `${BASE}/${b.slug}/${p.slug}` : undefined,
          prefill: p.page ? undefined : p.name,
          cta: `Explore ${p.name}`,
          persona: PERSONAS[p.persona],
        }))}
      />
      <p className="wv-ax-more">
        Part of <Link href={`${BASE}/${branch.slug}`} className="wv-ax-inl">{branch.name}</Link>. See the whole team on <Link href={BASE} className="wv-ax-inl">AI automations</Link>.
      </p>
    </Sec>
  )
}

export { blogList }
