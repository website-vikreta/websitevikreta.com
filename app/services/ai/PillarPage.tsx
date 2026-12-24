import { AutomationShell, Crumbs, CtaBlock, ExploreCards, type ExploreCard, type ExploreRow, Faq, HeroCopy, JsonLd, Reading, Sec } from '@/components/wv/automation'
import ConversationalAiHeroArt from '@/components/wv/automation/ConversationalAiHeroArt'
import AutomationOpsHeroArt from '@/components/wv/automation/heroes/AutomationOpsHeroArt'
import AiContentAdsHeroArt from '@/components/wv/automation/heroes/AiContentAdsHeroArt'
import AiSearchVisibilityHeroArt from '@/components/wv/automation/heroes/AiSearchVisibilityHeroArt'
import { Reveal, ScrollWords, VelocityMarquee } from '@/components/wv/ui'
import { CLIENT_LOGOS } from '@/components/wv/data'
import { BASE, getBranch, type Pillar } from '@/content/ai'
import { pillarSchema, showPlaceholders } from '@/lib/ai-automations-seo'
import './pillar.css'

function Band({ rows, label }: { rows: Pillar['band']; label: string }) {
  return (
    <div className="wv-band" role="group" aria-label={label}>
      <VelocityMarquee items={rows[0]} baseVelocity={-4} className="is-band" />
      <VelocityMarquee items={rows[1]} baseVelocity={3} className="is-band is-outline" />
    </div>
  )
}

function Friction({ pl }: { pl: Pillar }) {
  return (
    <section className="wv-sec axpl-friction" id="friction" aria-label={`${pl.name} problems`}>
      <div className="axpl-cols" aria-hidden>
        <div className="wv-wrap">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div>
      </div>
      <div className="wv-wrap" style={{ position: 'relative', zIndex: 1 }}>
        <ScrollWords text={pl.friction.statement} className="wv-big-p" />
        <ul className="axpl-pains">
          {pl.friction.items.map((f, i) => (
            <li key={f.t}>
              <Reveal delay={0.04 * i}>
                <span className="axpl-pain-n">0{i + 1}</span>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function PillarPage({ 
  pillar: pl, 
  rated = false 
}: { pillar: Pillar; rated?: boolean }) {
  const branches = pl.branches.flatMap((s) => getBranch(s) ?? [])
  const wa = `Hi, I'm interested in ${pl.name}`
  const cards: ExploreCard[] = [
    ...branches.map((b) => {
      const kpi = b.stats.find((s) => s.source || (s.placeholder && showPlaceholders()))
      const rows: ExploreRow[] = b.products.filter((p) => p.page).map((p) => ({
        id: p.slug,
        title: p.name,
        blurb: p.oneLiner,
        href: `${BASE}/${b.slug}/${p.slug}`,
      }))
      return {
        id: b.slug,
        title: b.name,
        blurb: b.usp,
        href: `${BASE}/${b.slug}`,
        cta: `Explore ${b.name}`,
        glyph: b.slug,
        rows,
        stat: kpi ? { value: kpi.value, label: kpi.label } : undefined,
      }
    }),
    ...(pl.links ?? []).map((l) => ({
      id: l.href,
      title: l.label,
      blurb: l.blurb,
      href: l.href,
      cta: 'See SEO & GEO',
      glyph: pl.slug,
      rows: [],
    })),
  ]
  return (
    <AutomationShell>
      <JsonLd data={pillarSchema(pl)} />
      <main className="wv-axp-main wv-ax-glow">
        <section className="axpl-hero">
          <div className="wv-grid-bg" aria-hidden />
          <div className="wv-wrap axpl-hero-in">
            <div className="axpl-hero-copy">
              <HeroCopy h1={pl.h1} sub={pl.lead} interest={pl.name} waText={wa} rated={rated} />
            </div>
            {pl.slug === 'automation-ops' ? <AutomationOpsHeroArt />
              : pl.slug === 'ai-content-ads' ? <AiContentAdsHeroArt />
              : pl.slug === 'ai-search-visibility' ? <AiSearchVisibilityHeroArt />
              : <ConversationalAiHeroArt />}
          </div>
        </section>
        <div className="wv-wrap axpl-logos wv-hero-foot">
          <span>Trusted by founders at</span>
          <VelocityMarquee items={CLIENT_LOGOS} baseVelocity={-2} className="is-logos" />
        </div>
        <Band rows={pl.band} label={`${pl.name} services and tools`} />
        <Friction pl={pl} />
        <Sec title={['Pick your', 'starting point']}>
          <ExploreCards cards={cards} label={`Explore ${pl.name}`} />
        </Sec>
        <Reading hrefs={pl.reading} seed={pl.slug.length} />
        <Faq faqs={pl.faqs} />
        <Crumbs items={[{ label: 'Home', href: '/' }, { label: 'Applied AI', href: BASE }, { label: pl.name, href: `${BASE}/${pl.slug}` }]} />
        <CtaBlock title={['Get my', pl.name, 'plan']} interest={pl.name} source={`ai-automations/${pl.slug}`} waText={wa} />
      </main>
    </AutomationShell>
  )
}
