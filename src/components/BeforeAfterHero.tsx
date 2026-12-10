import { ArrowLeftRight, Bot, Check, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { DitherExplosion } from './DitherExplosion'

const CHANNELS = [
  { label: 'WhatsApp', color: '#25D366' },
  { label: 'Instagram', color: '#E1306C' },
  { label: 'TikTok', color: '#111827' },
  { label: 'Facebook', color: '#1877F2' },
]

/**
 * Interactive before/after comparison: a scattered, manual inbox versus a
 * unified, AI-assisted one. The divider is a native range input, so it works
 * with pointer, touch and keyboard out of the box.
 */
export function BeforeAfterHero() {
  const { s } = useLanguage()
  const [split, setSplit] = useState(52)

  return (
    <div className="relative h-full min-h-[24rem] w-full overflow-hidden bg-[#0b1220] select-none sm:min-h-[27rem]">
      <DitherExplosion className="absolute inset-0 z-0 opacity-90" />

      {/* After — the base layer, visible on the right. */}
      <div className="absolute inset-0 z-10" aria-hidden="true">
        <AfterPanel />
      </div>

      {/* Before — clipped to everything left of the handle. */}
      <div
        className="absolute inset-0 z-20"
        aria-hidden="true"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      >
        <BeforePanel />
      </div>

      <span
        title={s.compareBeforeNote}
        className="absolute top-3 left-3 z-30 rounded-full border border-white/20 bg-[#1c1917]/85 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#f5f0e6] uppercase shadow-lg backdrop-blur"
      >
        {s.compareBefore}
      </span>
      <span
        title={s.compareAfterNote}
        className="absolute top-3 right-3 z-30 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#4338ca] uppercase shadow-lg backdrop-blur"
      >
        {s.compareAfter}
      </span>

      {/* Draggable divider */}
      <div
        className="pointer-events-none absolute inset-y-0 z-30"
        style={{ left: `${split}%` }}
      >
        <div className="absolute inset-y-0 -left-px w-0.5 bg-white/85 shadow-[0_0_18px_rgba(99,102,241,0.9)]" />
        <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#c7d2fe] bg-white text-[#4338ca] shadow-[0_6px_24px_rgba(15,23,42,0.35)]">
          <ArrowLeftRight aria-hidden="true" className="h-4 w-4" />
        </div>
      </div>

      <input
        type="range"
        min={6}
        max={94}
        value={split}
        onChange={(event) => setSplit(Number(event.target.value))}
        aria-label={s.compareAria}
        className="absolute inset-0 z-40 h-full w-full cursor-ew-resize opacity-0"
        style={{ touchAction: 'pan-y' }}
      />

      <div className="pointer-events-none absolute bottom-3 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/60 bg-white/85 px-2.5 py-1 text-[10px] font-semibold text-[#334155] shadow-md backdrop-blur sm:flex">
        <ArrowLeftRight aria-hidden="true" className="h-3 w-3 text-[#4f46e5]" />
        {s.compareHint}
      </div>
    </div>
  )
}

function BeforePanel() {
  const { s } = useLanguage()

  return (
    <div className="absolute inset-2 overflow-hidden rounded-2xl border border-[#c9bfae] bg-[#ece7dc] text-[#51483a] sm:inset-3">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(rgba(120,108,88,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(120,108,88,0.14) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />
      <div className="relative flex h-full flex-col gap-2 p-2.5 pt-9 pb-10 sm:p-3 sm:pt-10 sm:pb-11">
        <div className="flex items-center justify-between gap-2 rounded-lg border border-[#c9bfae] bg-[#f6f1e7] px-2 py-1.5">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d6a3a3]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#d9c69a]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#a9c2a3]" />
            </span>
            <span className="truncate font-mono text-[9px] text-[#63573f]">inbox_manual.xlsx</span>
          </div>
          <span className="shrink-0 rounded-full bg-[#8a3b2f]/10 px-1.5 py-0.5 text-[8px] font-bold text-[#8a3b2f]">
            {s.compareMissed}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {CHANNELS.map((channel) => (
            <div
              key={channel.label}
              className="rounded-lg border border-[#c9bfae] bg-[#f6f1e7]/90 p-1.5"
            >
              <p className="flex items-center gap-1 text-[8px] font-bold text-[#5b5143]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: channel.color }}
                />
                {channel.label}
              </p>
              <div className="mt-1 space-y-1">
                <span className="block h-1 w-4/5 rounded-full bg-[#c9bfae]" />
                <span className="block h-1 w-3/5 rounded-full bg-[#d8cfc0]" />
              </div>
            </div>
          ))}
        </div>

        <div className="flex-1 overflow-hidden rounded-lg border border-[#c9bfae] bg-[#f6f1e7]">
          <div className="grid grid-cols-3 border-b border-[#d8cfc0] bg-[#e4dccd] text-[8px] font-bold text-[#63573f]">
            <span className="border-r border-[#d8cfc0] px-1.5 py-0.5">A</span>
            <span className="border-r border-[#d8cfc0] px-1.5 py-0.5">B</span>
            <span className="px-1.5 py-0.5">C</span>
          </div>
          {[
            ['ORDER', '#REF!', 'manual'],
            ['CHAT', '0', '???'],
            ['STOK', '#N/A', 'copy'],
          ].map((row) => (
            <div
              key={row[0]}
              className="grid grid-cols-3 border-b border-[#e2d9ca] font-mono text-[8px] last:border-0"
            >
              <span className="truncate border-r border-[#e2d9ca] px-1.5 py-1">{row[0]}</span>
              <span className="truncate border-r border-[#e2d9ca] px-1.5 py-1 text-[#a03a2c]">
                {row[1]}
              </span>
              <span className="truncate px-1.5 py-1 text-[#63573f]">{row[2]}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full border border-[#c9bfae] bg-[#e4dccd] px-2 py-0.5 text-[8px] font-bold text-[#63573f]">
            {s.compareBeforeBadge}
          </span>
          <span className="text-right text-[8px] font-medium text-[#63573f]">
            {s.compareBeforeTitle}
          </span>
        </div>
      </div>
    </div>
  )
}

function AfterPanel() {
  const { s } = useLanguage()

  return (
    <div className="absolute inset-2 overflow-hidden rounded-2xl border border-[#6366f1]/40 bg-[#0d0b16]/72 text-white shadow-[0_24px_60px_-30px_rgba(15,23,42,0.9)] sm:inset-3">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(37,99,235,0.22),transparent_65%)]"
      />
      <div className="relative flex h-full flex-col gap-2 p-2.5 pt-9 pb-10 sm:p-3 sm:pt-10 sm:pb-11">
        <header className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#6366f1] to-[#4338ca] text-white shadow-[0_4px_14px_rgba(37,99,235,0.6)]">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[10px] leading-none font-bold">{s.compareInboxTitle}</p>
              <p className="mt-0.5 truncate text-[8px] text-[#94a3b8]">{s.compareChannel}</p>
            </div>
          </div>
          <span className="flex shrink-0 items-center gap-1 rounded-full border border-[#22c55e]/40 bg-[#052e16]/80 px-1.5 py-0.5 text-[8px] font-bold text-[#86efac]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
            </span>
            {s.compareAiLive}
          </span>
        </header>

        <div className="grid flex-1 grid-cols-[1fr_2.25rem] gap-1.5 overflow-hidden">
          <div className="flex min-w-0 flex-col gap-1.5 overflow-hidden">
            <div className="flex items-center justify-between gap-2 self-end rounded-lg border border-[#4f46e5]/40 bg-[#151126]/90 px-2 py-1">
              <span className="truncate text-[9px] font-bold">Rina · WhatsApp</span>
              <span className="text-[7px] font-semibold text-[#a5b4fc]">now</span>
            </div>

            <p className="max-w-[92%] self-end rounded-xl rounded-tr-sm border border-[#2a2450] bg-[#151126]/90 px-2 py-1 text-[9px] leading-snug text-[#e2e8f0] shadow-sm">
              {s.compareMsg1}
            </p>
            <p className="max-w-[92%] self-end rounded-xl rounded-tr-sm border border-[#2a2450] bg-[#151126]/90 px-2 py-1 text-[9px] leading-snug text-[#e2e8f0] shadow-sm">
              {s.compareMsg2}
            </p>

            <div className="mt-auto max-w-[96%] self-end rounded-xl border border-[#6366f1]/45 bg-[#1b1738]/92 p-1.5 shadow-[0_10px_28px_-14px_rgba(37,99,235,0.8)]">
              <p className="flex items-center gap-1 text-[8px] font-bold text-[#a5b4fc]">
                <Bot aria-hidden="true" className="h-2.5 w-2.5" />
                {s.compareAiLive}
              </p>
              <p className="mt-0.5 text-[9px] leading-snug text-[#e0e7ff]">{s.compareAiReplyText}</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="rounded-full bg-[#25215e] px-1.5 py-0.5 text-[7px] font-bold text-[#a5b4fc]">
                  {s.compareAfterBadge}
                </span>
                <span className="grid h-4 w-4 place-items-center rounded-full bg-[#22c55e] text-[#052e16]">
                  <Check aria-hidden="true" className="h-2.5 w-2.5" />
                </span>
              </div>
            </div>
          </div>

          <aside className="flex flex-col gap-1 rounded-lg border border-[#2a2450] bg-[#100d20]/80 p-1">
            {CHANNELS.map((channel, index) => (
              <span
                key={channel.label}
                className="grid h-6 w-full place-items-center rounded-md border"
                style={{
                  borderColor: index === 0 ? '#6366f1' : 'transparent',
                  backgroundColor: index === 0 ? '#1b1738' : 'transparent',
                }}
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: channel.color }}
                />
              </span>
            ))}
            <span className="mt-auto grid h-6 w-full place-items-center rounded-md bg-[#4f46e5] text-white">
              <Bot aria-hidden="true" className="h-3 w-3" />
            </span>
          </aside>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full border border-[#4f46e5]/40 bg-[#1b1738]/80 px-2 py-0.5 text-[8px] font-bold text-[#a5b4fc]">
            {s.compareAfterBadge}
          </span>
          <span className="text-right text-[8px] font-medium text-[#94a3b8]">
            {s.compareAfterTitle}
          </span>
        </div>
      </div>
    </div>
  )
}
