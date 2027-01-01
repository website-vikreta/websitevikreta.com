'use client'

import type { Demo } from '@/content/ai/types'
import { TOOL_LOGOS } from '@/content/ai/logos'
import { useSim } from './useSim'

type D = Extract<Demo, { kind: 'doc' | 'timeline' | 'flow' }>
type Kind = D['kind']

const LABEL: Record<Kind, string> = { doc: 'Document run', timeline: 'Schedule run', flow: 'Workflow run' }

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
    </svg>
  )
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 20c.8-3.6 3.2-5.4 6.5-5.4s5.7 1.8 6.5 5.4" strokeLinecap="round" />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9" />
      <path d="M3 12h18" />
    </svg>
  )
}

function AppMark({ app, actor }: { app?: string; actor?: 'ai' | 'person' }) {
  if (actor === 'person') {
    return <span className="wv-osim-logo is-icon" aria-hidden><PersonIcon /></span>
  }
  const key = (app ?? '').toLowerCase().replace(/[^a-z0-9]/g, '')
  const logo = TOOL_LOGOS[key]
  if (logo) {
    // eslint-disable-next-line @next/next/no-img-element -- small svg marks
    return <img className="wv-osim-logo" src={logo.src} alt="" width={20} height={20} />
  }
  if (key === 'website') {
    return <span className="wv-osim-logo is-icon" aria-hidden><GlobeIcon /></span>
  }
  if (!app || actor === 'ai') {
    return <span className="wv-osim-logo is-icon" aria-hidden><SparkIcon /></span>
  }
  return <span className="wv-osim-logo is-txt" aria-hidden>{app.slice(0, 1)}</span>
}

function DocBody({ demo, step }: { demo: Extract<D, { kind: 'doc' }>; step: number }) {
  const f = demo.fields
  return (
    <>
      <div className="wv-osim-paper">
        <h3>{demo.docTitle}</h3>
        <dl>
          {f.map((x, i) => (
            <div key={x.label} className={i < step ? 'is-on' : ''}>
              <dt>{x.label}</dt>
              <dd>{x.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ul className="wv-osim-checks" aria-label="Document steps">
        {demo.status.map((x, i) => (
          <li key={x} className={f.length + i < step ? 'is-on' : ''}>
            <span aria-hidden>✓</span>
            {x}
          </li>
        ))}
      </ul>
    </>
  )
}

function TimelineBody({ demo, step }: { demo: Extract<D, { kind: 'timeline' }>; step: number }) {
  return (
    <ol className="wv-osim-tl" aria-label={demo.title}>
      {demo.events.map((e, i) => (
        <li key={e.at + e.label} className={`is-${e.state}${i < step ? ' is-on' : ''}`}>
          <span className="wv-osim-dot" aria-hidden />
          <span className="wv-osim-at">{e.at}</span>
          <span className="wv-osim-lbl">{e.label}</span>
        </li>
      ))}
    </ol>
  )
}

function FlowBody({ demo, step }: { demo: Extract<D, { kind: 'flow' }>; step: number }) {
  return (
    <ol className="wv-osim-flow" aria-label={demo.title}>
      {demo.nodes.map((n, i) => (
        <li key={n.id} className={i < step ? 'is-on' : ''}>
          <span className="wv-osim-node">
            <AppMark app={n.app} actor={n.actor} />
            <b>{n.label}</b>
            {n.app && <i>{n.app}</i>}
          </span>
          {i < demo.nodes.length - 1 && <span className="wv-osim-edge" aria-hidden />}
        </li>
      ))}
    </ol>
  )
}

/** Rich playback for the automation-ops product pages: doc, timeline and flow demos in the How it runs slot. */
export function OpsPlayback({ demo }: { demo: D }) {
  const total =
    demo.kind === 'doc' ? demo.fields.length + demo.status.length : demo.kind === 'timeline' ? demo.events.length : demo.nodes.length
  const { ref, step, done, reduce, replay } = useSim(total, demo.kind === 'flow' ? 850 : 700)
  const live = !done && !reduce
  const exec = demo.exec ?? ['Run started', 'Steps checked', 'Result saved']
  return (
    <div ref={ref} className={`wv-osim is-${demo.kind}`}>
      <div className="wv-osim-top">
        <span className={`wv-osim-live${live ? ' is-live' : ''}`}>
          <i aria-hidden /> {LABEL[demo.kind]}
        </span>
        <span className="wv-osim-title">{demo.title}</span>
        <span className="wv-osim-tag">
          {done ? 'Run complete' : `${Math.min(step, total)} of ${total}`}
        </span>
      </div>
      <div className="wv-osim-body">
        {demo.kind === 'doc' ? <DocBody demo={demo} step={step} /> : null}
        {demo.kind === 'timeline' ? <TimelineBody demo={demo} step={step} /> : null}
        {demo.kind === 'flow' ? <FlowBody demo={demo} step={step} /> : null}
        <div className={`wv-osim-outcome${done ? ' is-on' : ''}`}>
          <span aria-hidden>✓</span> {demo.outcome ?? 'Run complete'}
        </div>
        <ul className={`wv-osim-exec${done ? ' is-on' : ''}`} aria-label="What the automation did">
          {exec.map((x) => (
            <li key={x}><span aria-hidden>✓</span>{x}</li>
          ))}
        </ul>
        <div className="wv-osim-foot">
          <span className="wv-osim-note">Sample run · fictional details</span>
          <button type="button" className="wv-osim-replay" onClick={replay}>Replay</button>
        </div>
      </div>
    </div>
  )
}
