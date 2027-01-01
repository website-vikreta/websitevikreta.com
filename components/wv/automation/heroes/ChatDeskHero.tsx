'use client'

import { AnimatePresence, motion } from 'motion/react'
import type { Demo } from '@/content/ai/types'
import { ease } from '../../ui'
import { HeroCopy } from '../HeroCopy'
import { Lg, heroCopy, useStage, type HeroProps } from './VoiceHero'
import './heroes-b.css'

type D = Extract<Demo, { kind: 'chat' }>

type Cfg = {
  biz: string
  channel: D['channel']
  channelLabel: string
  state: string
  done: string
  tag: string
  attachIcon: string
  keep?: number
  source: { k: string; label: string; title: string; meta: string; badge: string }
  outcome: { k: string; label: string; title: string; meta: string; badge: string }
  summary: { label: string; text: string; meta: string }
  exec: [string, string, string]
}

const CFG: Record<string, Cfg> = {
  'whatsapp-lead-follow-up': {
    biz: 'Brightside Dental',
    channel: 'whatsapp',
    channelLabel: 'WhatsApp',
    state: 'Replying now',
    done: 'Booked',
    tag: 'New lead',
    attachIcon: 'googlecalendar',
    source: { k: 'meta', label: 'New lead · whitening', title: 'Lena', meta: 'Meta ad · just now', badge: 'New' },
    outcome: { k: 'googlecalendar', label: 'Consult booked', title: 'Tue 5:00 PM', meta: 'Brightside Dental', badge: 'Synced' },
    summary: { label: 'Lead summary', text: 'Whitening · first visit · Tue 5 PM', meta: 'Added to HubSpot' },
    exec: ['Replied in 9s', 'Qualified + booked', 'Synced to HubSpot'],
  },
  'appointment-reminders': {
    biz: 'Peak Physio',
    channel: 'sms',
    channelLabel: 'SMS',
    state: 'Reminder due',
    done: 'Refilled',
    tag: 'Tomorrow · 4 PM',
    attachIcon: 'googlecalendar',
    keep: 5,
    source: { k: 'googlecalendar', label: 'Appointment', title: 'Thu 4:00 PM', meta: 'Jordan · Peak Physio', badge: 'Tomorrow' },
    outcome: { k: 'googlecalendar', label: 'Rescheduled', title: 'Fri 9:30 AM', meta: 'Old slot offered to waitlist', badge: 'Confirmed' },
    summary: { label: 'Slot summary', text: 'Moved to Fri 9:30 AM · waitlist notified', meta: 'Calendar updated' },
    exec: ['Reminder sent', 'Reply handled', 'Waitlist refilled'],
  },
  'abandoned-cart-recovery': {
    biz: 'Fieldhouse Skin',
    channel: 'whatsapp',
    channelLabel: 'WhatsApp',
    state: 'Cart open',
    done: 'Recovered',
    tag: '1 item',
    attachIcon: 'stripe',
    source: { k: 'shopify', label: 'Cart left', title: 'Overnight Barrier Cream', meta: 'Maya · 1 hour ago', badge: '1 item' },
    outcome: { k: 'stripe', label: 'Checkout link', title: 'Order recovered', meta: 'Paid · 50 ml', badge: 'Paid' },
    summary: { label: 'Order summary', text: 'Barrier Cream 50 ml · $38', meta: 'Paid · order #1042' },
    exec: ['Opt-in checked', 'Shipping answered', 'Order recovered'],
  },
  'ai-shopping-assistant': {
    biz: 'Trailside Goods',
    channel: 'whatsapp',
    channelLabel: 'WhatsApp',
    state: 'Shopping now',
    done: 'Checkout sent',
    tag: 'Gift · under $60',
    attachIcon: 'shopify',
    source: { k: 'whatsapp', label: 'New chat', title: 'Gift for a hiker', meta: 'Chris · under $60', badge: 'New' },
    outcome: { k: 'shopify', label: 'Pick · in stock', title: 'Merino socks set', meta: 'Size M · $32', badge: 'In stock' },
    summary: { label: 'Cart', text: 'Merino trail socks set · Size M', meta: 'Checkout link sent' },
    exec: ['Catalog checked', 'Two picks made', 'Checkout sent'],
  },
}

export default function ChatDeskHero({ branch, product }: HeroProps) {
  const cfg = CFG[product?.slug ?? '']
  const demo = product?.page?.demo
  if (!cfg || demo?.kind !== 'chat' || !product) return null
  return <Desk branch={branch} product={product} demo={demo} cfg={cfg} />
}

function Desk({ branch, product, demo, cfg }: HeroProps & { product: NonNullable<HeroProps['product']>; demo: D; cfg: Cfg }) {
  const msgs = demo.messages
  const at = (i: number) => 900 + i * 1250
  const end = at(msgs.length - 1) + 900
  const { ref, t, reduce } = useStage(end, at(1), 4200)
  const shown = msgs.filter((_, i) => t >= at(i)).length
  const outAt = at(msgs.length - 1)
  const typing = shown < msgs.length
  const next = msgs[shown]
  const cp = heroCopy(branch, product)
  const keep = cfg.keep ?? 4
  const last = Math.max(0, shown - keep)
  const visible = msgs.slice(last, shown)
  const done = t >= end - 400 || reduce

  return (
    <section ref={ref} className="hb-hero">
      <div className="wv-grid-bg" aria-hidden />
      <div className="wv-wrap hb-in">
        <div className="hb-copy"><HeroCopy {...cp} /></div>
        <div className="hb-stage hb-voice hb-chatdesk is-desk">
          <div className="hb-desk">
            <div className="hb-desk-bar" aria-hidden>
              <span className="hb-desk-dots"><i /><i /><i /></span>
              <span className="hb-desk-url">Chat desk <b>·</b> {cfg.biz}</span>
              <span className="hb-desk-state"><i /> {done ? cfg.done : cfg.state}</span>
            </div>
            <div className="hb-desk-body">
              <div className="hb-cd-main">
                <div className="hb-cd-top" aria-hidden>
                  <Lg k={cfg.channel === 'sms' ? 'twilio' : 'whatsapp'} s={16} />
                  <span>{cfg.channelLabel} · AI assistant</span>
                  <small>{cfg.tag}</small>
                </div>
                <div className="hb-cd-thread" role="log" aria-label="Chat transcript">
                  <AnimatePresence initial={false}>
                    {visible.map((m, k) => {
                      const i = last + k
                      return (
                        <motion.p
                          key={i}
                          className={`hb-b ${m.from === 'user' ? 'is-out' : 'is-in'}`}
                          initial={{ opacity: 0, y: 12, scale: 0.97 }}
                          animate={{ opacity: Math.min(1, 0.62 + 0.13 * (k + 1)), y: 0, scale: 1 }}
                          transition={reduce ? { duration: 0 } : { duration: 0.45, ease }}
                        >
                          {m.text}
                          {m.attachment && (
                            <span className="hb-att"><Lg k={cfg.attachIcon} s={16} /> {m.attachment.label}</span>
                          )}
                        </motion.p>
                      )
                    })}
                  </AnimatePresence>
                  {typing && !reduce && (
                    <span className={`hb-cd-typing${next?.from === 'user' ? ' is-out' : ''}`} aria-hidden>
                      <i /><i /><i />
                    </span>
                  )}
                </div>
                <div className="hb-cd-bar" aria-hidden>
                  Message <span>Send</span>
                </div>
              </div>
              <div className="hb-cd-side" aria-hidden>
                <motion.div
                  className="hb-card hb-cd-source"
                  initial={false}
                  animate={{ opacity: t >= 200 || reduce ? 1 : 0, x: t >= 200 || reduce ? 0 : 18 }}
                  transition={{ duration: 0.6, ease }}
                >
                  <span className="hb-cd-card-top"><Lg k={cfg.source.k} s={16} /> {cfg.source.label}<em className="hb-cd-badge">{cfg.source.badge}</em></span>
                  <strong>{cfg.source.title}</strong>
                  <span className="hb-cd-meta">{cfg.source.meta}</span>
                </motion.div>
                <motion.div
                  className="hb-card hb-cd-out"
                  initial={false}
                  animate={{ opacity: t >= outAt || reduce ? 1 : 0, x: t >= outAt || reduce ? 0 : 18 }}
                  transition={{ duration: 0.6, ease }}
                >
                  <span className="hb-cd-card-top"><Lg k={cfg.outcome.k} s={16} /> {cfg.outcome.label}<em className="hb-cd-badge">{cfg.outcome.badge}</em></span>
                  <strong>{cfg.outcome.title}</strong>
                  <span className="hb-cd-meta">{cfg.outcome.meta}</span>
                </motion.div>
                <motion.div
                  className="hb-desk-summary"
                  initial={false}
                  animate={{ opacity: t >= end - 700 || reduce ? 1 : 0, y: t >= end - 700 || reduce ? 0 : 12 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <span>{cfg.summary.label}</span>
                  <p>{cfg.summary.text}</p>
                  <em><i>✓</i> {cfg.summary.meta}</em>
                </motion.div>
              </div>
            </div>
            <div className="hb-desk-foot" aria-hidden>
              {cfg.exec.map((x) => <span key={x}><i>✓</i> {x}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
