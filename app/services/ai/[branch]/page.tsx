import { notFound } from 'next/navigation'
import { AutomationShell, BranchHero, Crumbs, CtaBlock, Faq, JsonLd, LogoRail, PairsWith, ProductList, Reading, ScenarioCards, Shifts, VideoSlot } from '@/components/wv/automation'
import { BranchSignature } from '@/components/wv/automation/signatures'
import { BASE, BRANCHES, pillarOf, branchParams, getBranch, PERSONAS, TOOL_LOGOS } from '@/content/ai'
import { CLIENT_LOGOS } from '@/components/wv/data'
import { branchMetadata, branchSchema } from '@/lib/ai-automations-seo'
import { VelocityMarquee } from '@/components/wv/ui'
import '../pages.css'

export const dynamicParams = true
export const generateStaticParams = branchParams

type P = { params: Promise<{ branch: string }> }

export async function generateMetadata({ params }: P) {
  const b = getBranch((await params).branch)
  return b ? branchMetadata(b) : {}
}

export default async function Page({ params }: P) {
  const b = getBranch((await params).branch)
  if (!b) notFound()
  const persona = PERSONAS[b.persona]
  const pl = pillarOf(b.slug)
  const wa = `Hi, I'm interested in ${b.name}`
  const band: [string[], string[]] = [
    b.products.map((p) => p.name),
    b.tools.flatMap((k) => (TOOL_LOGOS[k] ? [TOOL_LOGOS[k].name] : [])),
  ]
  return (
    <AutomationShell>
      <JsonLd data={branchSchema(b)} />
      <main className="wv-axp-main wv-ax-glow">
        <BranchHero branch={b} />
        <div className="wv-wrap axh-logos wv-hero-foot">
          <span>Trusted by founders at</span>
          <VelocityMarquee items={CLIENT_LOGOS} baseVelocity={-2} className="is-logos" />
        </div>
        <div className="wv-band" role="group" aria-label={`${b.name} services and tools`}>
          <VelocityMarquee items={band[0]} baseVelocity={-4} className="is-band" />
          <VelocityMarquee items={band[1]} baseVelocity={3} className="is-band is-outline" />
        </div>
        <BranchSignature branch={b} />
        <ProductList branch={b} persona={persona} />
        <Shifts shifts={b.shifts} />
        <ScenarioCards scenarios={b.scenarios} />
        <VideoSlot video={b.video} />
        <LogoRail keys={b.tools} />
        <PairsWith branch={b} />
        <Reading hrefs={b.reading} seed={BRANCHES.indexOf(b)} />
        <Faq faqs={b.faqs} />
        <Crumbs items={[{ label: 'Home', href: '/' }, { label: 'Applied AI', href: BASE }, ...(pl ? [{ label: pl.name, href: `${BASE}/${pl.slug}` }] : []), { label: b.name, href: `${BASE}/${b.slug}` }]} />
        <CtaBlock title={['Get my', b.name, 'plan']} interest={b.name} source={`ai-automations/${b.slug}`} waText={wa} />
      </main>
    </AutomationShell>
  )
}
