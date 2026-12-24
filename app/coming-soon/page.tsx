import type { Metadata } from 'next'
import Link from 'next/link'
import '@/app/wv.css'
import { wvFonts } from '@/components/wv/fonts'
import { Arrow, KineticTitle, Magnetic, Reveal } from '@/components/wv/ui'

export const metadata: Metadata = {
  title: 'Coming Soon | Website Vikreta',
  description: 'This page is being built. Check back soon or explore our latest work.',
  robots: { index: false, follow: true },
}

export default function ComingSoon() {
  return (
    <div className={`wv wv-shell ${wvFonts}`}>
      <main>
        <section className="wv-page" aria-label="Coming soon">
          <div className="wv-grid-bg" aria-hidden />
          <div className="wv-wrap" style={{ position: 'relative', zIndex: 1 }}>
            <span className="wv-pill">
              <i className="wv-dot" /> In progress
            </span>
            <h1 className="wv-h1 wv-page-h1" style={{ marginTop: 24 }}>
              <KineticTitle as="span" lines={['Coming', 'soon.']} accent={1} delay={0.08} />
            </h1>
            <Reveal delay={0.3}>
              <p className="wv-page-lead">
                We&apos;re putting the finishing touches on this page. Check back soon, or take a look at what we&apos;ve already shipped.
              </p>
              <div className="wv-cta-row">
                <Magnetic>
                  <Link href="/" className="wv-btn wv-btn-y">
                    Back to home <Arrow size={15} />
                  </Link>
                </Magnetic>
                <Link href="/work" className="wv-btn wv-btn-ghost">
                  Explore our work
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  )
}
