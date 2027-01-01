import { notFound } from 'next/navigation'
import { AutomationShell, BranchHero, CaseStudy, Crumbs, CtaBlock, Faq, HowItRuns, IncludeExclude, JsonLd, ProofBar, Reading, RelatedProducts, Shifts } from '@/components/wv/automation'
import { BASE, BRANCHES, pillarOf, getBranch, getProduct, productParams } from '@/content/ai'
import { CLIENT_LOGOS } from '@/components/wv/data'
import { VelocityMarquee } from '@/components/wv/ui'
import { productMetadata, productSchema } from '@/lib/ai-automations-seo'
import '../../pages.css'

export const dynamicParams = true
export const generateStaticParams = productParams

/** Product pages that use the rich case study and How it runs treatment. */
const RICH = new Set([
  'ai-receptionist',
  'outbound-lead-qualification',
  'whatsapp-lead-follow-up',
  'appointment-reminders',
  'abandoned-cart-recovery',
  'ai-shopping-assistant',
  'crm-automation',
  'document-data-extraction',
  'ai-teammates',
  'offer-letter-automation',
  'employee-onboarding-automation',
  'proposal-generation',
  'rfp-response-automation',
  'invoice-automation',
  'payment-reminder-automation',
  'seo-blog-content',
  'social-media-content',
  'ai-ugc-video-ads',
  'ai-spokesperson-videos',
])

type P = { params: Promise<{ branch: string; product: string }> }

export async function generateMetadata({ params }: P) {
  const { branch, product } = await params
  const b = getBranch(branch)
  const p = getProduct(branch, product)
  return b && p?.page ? productMetadata(b, p) : {}
}

export default async function Page({ params }: P) {
  const { branch, product } = await params
  const b = getBranch(branch)
  const p = getProduct(branch, product)
  if (!b || !p?.page) notFound()
  const pg = p.page
  const pl = pillarOf(b.slug)
  const wa = `Hi, I'm interested in ${p.name}`
  const rich = RICH.has(p.slug)

  return (
    <AutomationShell>
      <JsonLd data={productSchema(b, p)} />
      <main className="wv-axp-main wv-ax-glow">
        <BranchHero branch={b} product={p} />
        {rich ? (
          <div className="wv-wrap axh-logos wv-hero-foot">
            <span>Trusted by founders at</span>
            <VelocityMarquee items={CLIENT_LOGOS} baseVelocity={-2} className="is-logos" />
          </div>
        ) : (
          <ProofBar clients={b.clients} />
        )}
        <CaseStudy cs={p.caseStudy} productName={p.name} rich={rich} />
        <HowItRuns demo={pg.demo} how={rich ? pg.how : undefined} rich={rich} />
        <Shifts shifts={pg.shifts ?? b.shifts} />
        <IncludeExclude product={p} />
        <RelatedProducts branch={b} product={p} related={pg.related} />
        <Reading hrefs={p.reading ?? b.reading} seed={BRANCHES.indexOf(b) + 1} title={['Further', 'reading']} />
        <Faq faqs={pg.faqs} />
        <Crumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Applied AI', href: BASE },
            ...(pl ? [{ label: pl.name, href: `${BASE}/${pl.slug}` }] : []),
            { label: b.name, href: `${BASE}/${b.slug}` },
            { label: p.name, href: `${BASE}/${b.slug}/${p.slug}` },
          ]}
        />
        <CtaBlock title={['Get', p.name]} interest={p.name} source={`ai-automations/${b.slug}/${p.slug}`} waText={wa} />
      </main>
    </AutomationShell>
  )
}
