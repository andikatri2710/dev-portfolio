import { Cpu, Database, MonitorSmartphone, Server, type LucideIcon } from 'lucide-react'
import type { L10n } from '../types'

export interface ArchitectureLayer {
  id: string
  title: L10n
  detail: L10n
  icon: LucideIcon
  /** Accent colour for the plate border/glow. */
  tone: string
}

/** Bottom layer first — the exploded stack lifts each plate in this order. */
export const architectureLayers: ArchitectureLayer[] = [
  {
    id: 'data',
    title: { id: 'Data & Cache', en: 'Data & Cache' },
    detail: { id: 'MySQL · Redis · antrean', en: 'MySQL · Redis · queues' },
    icon: Database,
    tone: '#fbbf24',
  },
  {
    id: 'ai',
    title: { id: 'AI Engine', en: 'AI Engine' },
    detail: { id: 'LLM · knowledge base · webhook', en: 'LLM · knowledge base · webhooks' },
    icon: Cpu,
    tone: '#a78bfa',
  },
  {
    id: 'api',
    title: { id: 'API Layer', en: 'API Layer' },
    detail: { id: 'Laravel REST · auth · validasi', en: 'Laravel REST · auth · validation' },
    icon: Server,
    tone: '#34d399',
  },
  {
    id: 'ui',
    title: { id: 'Interface', en: 'Interface' },
    detail: { id: 'Vue · Tailwind · realtime', en: 'Vue · Tailwind · realtime' },
    icon: MonitorSmartphone,
    tone: '#60a5fa',
  },
]
