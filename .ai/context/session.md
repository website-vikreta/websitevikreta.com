# Session State

> Live scratchpad. Update at the end of every task. Keep under 60 lines. History lives in git.

## Current Task
<!-- What are we building right now? -->
Home (`/`) mobile responsiveness, the Applied AI explore cards and the AEO & GEO service page are now committed on `feat/ai-explore-cards` (based on `releases/2026-11` @ `5987b8f`). Pushed for review against `releases/2026-11`. No merge until the PR is reviewed.

Scope: `app/wv.css` for <960px (`/* wv: mobile responsiveness */`), `components/wv/Home.tsx` (`Process()` pinning), and `e2e/specs/marketing/home.spec.ts`. Copy unchanged; >=960px desktop rules untouched.
- 320/390: header logo, `.wv-link`, hero Upwork badge, quote dots, footer links, CTA meta and Ask-AI pills now get >=44px hit areas; hero spinner moved to `top:32%` so it clears the badge; stats numbers use `clamp(38px,10vw,52px)` with full-width labels; CTA gap is 16px.
- Section headers: fixed a duplicate `.wv-sec-head` rule that forced the desktop `1fr auto` grid at every width, stacking "What we build" / "Featured projects" one letter per line on phones. Below 960px the head is one column and `.wv-sec-aside` is left-aligned; desktop keeps the two-column right-aligned layout.
- Process: the same pinned, scroll-driven horizontal flow now runs at 320/390/768 as well as desktop. Below 960px the header is one column, cards are `78vw` (`82vw` image), the section is `400vh` (`350vh` at 720-959px), and the track end gap is 16px so the final image is fully visible; >=960px keeps `300vh`, 380/520px cards and the 48px gap. Reduced motion still gets the vertical stack.
- 720-959: service rows become a compact text/image grid (row height 576px -> 292px at 768px). Marquee logos capped at 38px globally with `width:auto` (tallest 44px mark used to spill).
- World-map CTA is hidden on `/` by `HideOnHome`, so there is no home instance to fix. Verified 0 horizontal overflow and 0 visible overlaps at 320/390/768/1024/1440.
- Verification: `npm run typecheck`, `npm run lint` (0 errors, 35 pre-existing warnings), `npm test` (26/26), `npm run build` (275 static pages) and home e2e (22/22, incl. heading-stacking + mobile process-flow regression tests) all pass. Reduced-motion 390px check: unpinned, grid track, 0 overflow.
- Still needed: real iOS Safari + Android Chrome device QA (only headless Chromium emulation was available).

AI explore cards: new `components/wv/automation/{ExploreCards,RelatedCards}.tsx` + `explore.css`, adopted on the AI hub, pillars and branch/product closers; pillar pages also get the friction block and yellow band. AEO & GEO: new `AeoHeroArt` + `AeoProcess` on `/services/digital-marketing/aeo-geo`, plus audience cards and the no-shortcuts card. See learning.md entries dated 2026-12-07 and 2026-12-08.

## Locked Decisions

- Design language: `wv` only (`app/wv.css`, `components/wv/*`). Spec: `.ai/standards/design-system.md`.
- Palette: canvas `#f6f4ee`, ink `#121212`, yellow `#fac800` (fill only on light), gold `#8a6d00` (yellow text), dark footer `#161616`.
- Type: Anton (display, uppercase) + Inter Tight (text). No other faces.
- Motion: `motion/react` + Lenis, primitives in `components/wv/ui.tsx`, ease `[0.16, 1, 0.3, 1]`. No new GSAP.
- Header/footer: `components/wv/SiteChrome.tsx`, mounted in `app/layout.tsx`.
- Homepage: `WvPage` -> `components/wv/Home.tsx`, copy in `components/wv/data.ts`.
- Target emotion: relieved. Proof is real only, never invented.

## Legacy (still live, do not extend)

Inner pages (`/services/*`, `/work`, `/about`, `/blog`, `/contact`, ...) use the old system: `components/sections/*`, `components/ui/*`, GSAP, `Reveal.tsx`, Utile font, `--color-*` tokens, global `CTASection`. `components/home/*` + `.home-*` CSS are an abandoned homepage draft, unused.

## Open

- Inner-page migration order.
- Real photography to replace Unsplash `IMG` placeholders.
- Real-device responsive QA for home (iOS Safari, Android Chrome).

## Last Updated
2026-12-08 — home responsive pass, AI explore cards and AEO & GEO page committed on `feat/ai-explore-cards`; PR pending against `releases/2026-11`. See learning.md's `[Responsive]`, `[Component]` and AEO entries for exact rules.

Previous: 2026-10-30 — Automation & Ops, AI Content Ads and AI Search Visibility pillar hero boards on `feat/automation-ops-pillar` (separate branch, untouched here).
