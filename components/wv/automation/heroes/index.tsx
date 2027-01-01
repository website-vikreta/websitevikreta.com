import type { Branch, Product } from '@/content/ai/types'
import HrHero from './HrHero'
import WorkflowHero from './WorkflowHero'
import VoiceHero from './VoiceHero'
import WhatsAppHero from './WhatsAppHero'
import CommerceHero from './CommerceHero'
import ChatDeskHero from './ChatDeskHero'
import FinanceHero from './FinanceHero'
import UgcHero from './UgcHero'
import ContentHero from './ContentHero'
import ProposalHero from './ProposalHero'
import SpokespersonHero from './SpokespersonHero'

export { default as HubHero } from './HubHero'

type P = { branch: Branch; product?: Product }
const MAP: Record<string, (p: P) => React.ReactNode> = {
  'hr-automation': HrHero,
  'workflow-automation': WorkflowHero,
  'ai-voice-agents': VoiceHero,
  'whatsapp-automation': WhatsAppHero,
  'conversational-commerce': CommerceHero,
  'finance-automation': FinanceHero,
  'ai-ugc-ads': UgcHero,
  'content-automation': ContentHero,
  'proposal-automation': ProposalHero,
}

/** Chat product pages that get the full Chat desk cockpit. */
const CHAT_DESK = new Set([
  'whatsapp-lead-follow-up',
  'appointment-reminders',
  'abandoned-cart-recovery',
  'ai-shopping-assistant',
])

export function BranchHero({ branch, product }: P) {
  if (product && CHAT_DESK.has(product.slug)) return <ChatDeskHero branch={branch} product={product} />
  if (product?.slug === 'ai-spokesperson-videos') return <SpokespersonHero branch={branch} product={product} />
  const H = MAP[branch.slug]
  return H ? <H branch={branch} product={product} /> : null
}
