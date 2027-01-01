import type { Demo } from '@/content/ai/types'
import { BeforeAfter, CallSim, ChatSim, DocSim, FanoutSim, FlowSim, TimelineSim } from './sims'
import { ChatPlayback } from './sims/ChatPlayback'
import { OpsPlayback } from './sims/OpsPlayback'
import { VoiceCallSim } from './sims/VoiceCallSim'

export function DemoSlot({ demo, variant }: { demo: Demo; variant?: 'voice' | 'rich' }) {
  let sim
  switch (demo.kind) {
    case 'chat': sim = variant === 'rich' ? <ChatPlayback demo={demo} /> : <ChatSim demo={demo} />; break
    case 'call': sim = variant === 'voice' ? <VoiceCallSim demo={demo} /> : <CallSim demo={demo} />; break
    case 'doc': sim = variant === 'rich' ? <OpsPlayback demo={demo} /> : <DocSim demo={demo} />; break
    case 'timeline': sim = variant === 'rich' ? <OpsPlayback demo={demo} /> : <TimelineSim demo={demo} />; break
    case 'flow': sim = variant === 'rich' ? <OpsPlayback demo={demo} /> : <FlowSim demo={demo} />; break
    case 'fanout': sim = <FanoutSim demo={demo} />; break
    case 'beforeAfter': sim = <BeforeAfter demo={demo} />; break
  }
  return <div className="wv-ax-demo">{sim}</div>
}
