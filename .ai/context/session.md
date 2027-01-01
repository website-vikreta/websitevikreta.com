# Session State

> Live scratchpad. Update at the end of every task. Keep under 60 lines. History lives in git.

## Current Task
<!-- What are we building right now? -->
AI product pages redesign on `feat/ai-voice-product-pages` (committed; ready for PR against `releases/2027-01`). Nineteen product pages use the rich treatment, all gated by the `RICH` set in `page.tsx`: voice (receptionist, outbound), WhatsApp (lead follow-up, appointment reminders), commerce (abandoned cart, shopping assistant), the nine ops pages (CRM, document extraction, AI teammates, offer letter, onboarding, proposal, RFP, invoice, payment reminders), and the four AI Content Ads subpages (SEO blog content, social media content, AI UGC video ads, AI spokesperson videos). Branch pages keep the old blocks; the `/services/ai/ai-content-ads` pillar page was not touched.
- Hero: framed "Voice desk" for the two call pages; framed "Chat desk" for the four chat pages. The four content/UGC pages use page-specific art: `ContentHero` article for SEO, calendar for social, `UgcHero` ad wall for UGC, and the new `SpokespersonHero` portrait + script/render cards. The nine ops pages keep their existing product-specific branch hero art; shared heroes were not edited so branch pages stay untouched.
- Client band: rich pages reuse the branch-page hero foot exactly — "Trusted by founders at" plus the full `VelocityMarquee` over `CLIENT_LOGOS`. Other product pages keep the 3-logo `ProofBar`.
- Case study: yellow result card beside the brand/title, then numbered Problem / What we built / Flow cards (`flow` added to all 19 rich pages).
- How it runs: copy + four execution steps beside `VoiceCallSim`, `ChatPlayback`, `OpsPlayback` or the UGC `BeforeAfter` slider; unspoken lines stay dimmed, outcome and checklist reveal on completion, replay resets. `OpsPlayback` handles doc, timeline and flow demos with app marks and a run counter; app-less nodes use spark/person/globe marks, never a `?`.
- The nine ops pages and the four content/UGC pages each have their own `page.shifts` (Before and after) and a page-specific `how.foot`, so sibling products on the same branch no longer share the wrong copy. The content/UGC work stops after Before and after; include/exclude, related, reading, FAQ and CTA stay as they were.
- CRM detail: HubSpot on the receptionist demo, Salesforce on outbound. Every chat/doc/timeline/flow demo carries page-specific `outcome` / `exec` lines.
- Verification: `tsc --noEmit`, eslint clean, vitest 26/26. Webpack dev served all four content/UGC pages at 1440 and 390 with 0 horizontal overflow; hero, case, how and shifts screenshots inspected. Local toolchain is permanently pinned to webpack: `dev`/`build` scripts use `--webpack`, `middleware.ts` migrated to `proxy.ts`. Webpack build passed all 283 pages; production `next start` returned 200 and `X-Robots-Tag: noindex, nofollow` for all four pages and the parent. Placeholder case studies still need real results.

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
2027-01-01 — Four AI Content Ads subpages (SEO blog content, social media content, AI UGC video ads, AI spokesperson videos) moved onto the rich treatment through Before and after; new `SpokespersonHero`; parent pillar untouched. Nine ops pages were already on the same treatment. Committed on `feat/ai-voice-product-pages`; PR pending against `releases/2027-01`.

Previous: 2026-10-30 — Automation & Ops, AI Content Ads and AI Search Visibility pillar hero boards on `feat/automation-ops-pillar` (separate branch, untouched here).
