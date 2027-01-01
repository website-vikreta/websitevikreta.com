'use client'

import type { Demo } from '@/content/ai/types'
import { initials, useSim } from './useSim'

type D = Extract<Demo, { kind: 'chat' }>
const P: Record<string, string> = { meher: 'Meher', ira: 'Ira', arjun: 'Arjun' }
const CH: Record<D['channel'], string> = { whatsapp: 'WhatsApp', sms: 'SMS', web: 'Website chat', team: 'Team channel' }

/** Rich chat playback for the "How it runs" section: full conversation, outcome and execution strip. */
export function ChatPlayback({ demo }: { demo: D }) {
  const m = demo.messages
  const team = demo.channel === 'team'
  const end = m.length + (demo.outcome ? 1 : 0)
  const { ref, step, done, reduce, replay } = useSim(end, 1200)
  const live = !done && !reduce
  const isAi = (f: string) => f in P
  const side = (f: string) => (team || f !== 'user' ? 'in' : 'out')
  const name = (f: string) => (isAi(f) ? `${P[f]} · AI` : f === 'user' ? 'Customer' : f)
  const avatar = (f: string) =>
    isAi(f) ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="wv-sim-av" src={`/wv/personas/${f}-front.webp`} alt="" width={32} height={32} />
    ) : (
      <span className="wv-sim-av wv-sim-av-i" aria-hidden>{f === 'user' ? 'U' : initials(f)}</span>
    )

  return (
    <div ref={ref} className={`wv-csim is-${demo.channel}`}>
      <div className="wv-csim-top">
        <span className={`wv-csim-live${live ? ' is-live' : ''}`}>
          <i aria-hidden /> {CH[demo.channel]}
        </span>
        <span className="wv-csim-title">{demo.title}</span>
        <span className="wv-csim-tag">{done ? 'Chat complete' : 'Live chat'}</span>
      </div>
      <div className="wv-csim-body">
        <div className="wv-csim-thread" role="log" aria-label={demo.title}>
          {m.map((x, i) => (
            <div key={i} className={`wv-csim-msg is-${side(x.from)}${i < step ? ' is-on' : ''}`}>
              {team || x.from !== 'user' ? avatar(x.from) : null}
              <div className="wv-csim-col">
                {team && <span className="wv-csim-who">{name(x.from)}</span>}
                <p className="wv-csim-bub">{x.text}</p>
                {x.attachment && (
                  <div className={`wv-sim-att is-${x.attachment.kind}`}>
                    <span className="wv-sim-att-ic" aria-hidden>{x.attachment.kind === 'pdf' ? 'PDF' : x.attachment.kind === 'image' ? 'IMG' : '+'}</span>
                    <span className="wv-sim-att-t"><b>{x.attachment.label}</b>{x.attachment.meta && <i>{x.attachment.meta}</i>}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className={`wv-csim-outcome${step > m.length ? ' is-on' : ''}`}>
          <span aria-hidden>✓</span> {demo.outcome ?? 'Chat complete'}
        </div>
        <ul className={`wv-csim-exec${done ? ' is-on' : ''}`} aria-label="What the automation did">
          {(demo.exec ?? ['Reply sent', 'Details captured', 'CRM updated']).map((x) => (
            <li key={x}><span aria-hidden>✓</span>{x}</li>
          ))}
        </ul>
        <div className="wv-csim-foot">
          <span className="wv-csim-note">Sample chat · fictional details</span>
          <button type="button" className="wv-csim-replay" onClick={replay}>Replay</button>
        </div>
      </div>
    </div>
  )
}
