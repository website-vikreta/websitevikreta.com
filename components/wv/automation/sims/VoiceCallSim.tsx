'use client'

import { useRef, useState } from 'react'
import type { Demo } from '@/content/ai/types'
import { useSim } from './useSim'

type D = Extract<Demo, { kind: 'call' }>

export function VoiceCallSim({ demo }: { demo: D }) {
  const L = demo.lines
  const outbound = demo.direction === 'outbound'
  const { ref, step, done, reduce, replay } = useSim(L.length + 1, 1300)
  const au = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const live = !done && !reduce
  const callerFirst = demo.caller.split('·')[1]?.trim().split(' ')[0] ?? (outbound ? 'Lead' : 'Caller')
  const toggleAudio = () => {
    const a = au.current
    if (!a) return
    if (a.paused) { a.play().then(() => setPlaying(true)).catch(() => {}) } else { a.pause(); setPlaying(false) }
  }
  return (
    <div ref={ref} className="wv-vsim">
      <div className="wv-vsim-top">
        <span className={`wv-vsim-live${live ? ' is-live' : ''}`}>
          <i aria-hidden /> {outbound ? 'Outbound call' : 'Inbound call'}
        </span>
        <span className="wv-vsim-title">{demo.title}</span>
        <span className="wv-vsim-tag">{demo.caller}</span>
      </div>
      <div className="wv-vsim-body">
        <div className="wv-vsim-player">
          <button
            type="button"
            className="wv-vsim-play"
            onClick={demo.audio ? toggleAudio : replay}
            aria-label={demo.audio ? (playing ? 'Pause sample call' : 'Play sample call') : 'Replay the call'}
          >
            {demo.audio && playing ? (
              <svg viewBox="0 0 24 24" aria-hidden><path d="M8 5v14M16 5v14" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden><path d="M8 5v14l11-7z" /></svg>
            )}
          </button>
          <span className={`wv-vsim-wave${live ? ' is-live' : ''}`} aria-hidden>
            {Array.from({ length: 34 }, (_, i) => (
              <span key={i} style={{ ['--i' as string]: i, ['--h' as string]: 0.25 + ((i * 37) % 10) / 13 }} />
            ))}
          </span>
          <span className="wv-vsim-state">{done ? 'Call complete' : 'On call'}</span>
        </div>
        <div className="wv-vsim-lines" role="log" aria-label="Call transcript">
          {L.map((l, i) => (
            <p key={i} className={`wv-vsim-line is-${l.who}${i < step ? ' is-on' : ''}`}>
              <span className="wv-vsim-who">{l.who === 'agent' ? 'AI agent' : outbound ? callerFirst : 'Caller'}</span>
              <span className="wv-vsim-text">{l.text}</span>
            </p>
          ))}
        </div>
        <div className={`wv-vsim-outcome${step > L.length ? ' is-on' : ''}`}>
          <span aria-hidden>✓</span> {demo.outcome}
        </div>
        <ul className={`wv-vsim-exec${done ? ' is-on' : ''}`} aria-label="What the automation did">
          <li><span aria-hidden>✓</span> Transcript saved</li>
          <li><span aria-hidden>✓</span>{outbound ? 'Lead scored in CRM' : 'Calendar updated'}</li>
          <li><span aria-hidden>✓</span>{outbound ? 'Sales call booked' : 'Confirmation text sent'}</li>
        </ul>
        <div className="wv-vsim-foot">
          <span className="wv-vsim-note">Sample call · fictional details</span>
          {demo.audio ? (
            <>
              <audio ref={au} src={demo.audio} preload="none" onEnded={() => setPlaying(false)} />
              <button type="button" className="wv-vsim-replay" onClick={toggleAudio} aria-pressed={playing}>
                {playing ? 'Pause' : 'Play audio'}
              </button>
            </>
          ) : (
            <button type="button" className="wv-vsim-replay" onClick={replay}>Replay</button>
          )}
        </div>
      </div>
    </div>
  )
}
