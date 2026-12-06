import { useEffect, useRef, type CSSProperties } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

/**
 * Chip positions stay in the outer frame (corners / edges).
 * Orb lives in the center ~40% — these never enter that zone.
 */
const STACK = [
  { label: 'Laravel', color: '#FF2D20', left: '3%', top: '10%' },
  { label: 'Vue.js', color: '#42B883', left: 'auto', right: '3%', top: '10%' },
  { label: 'PHP', color: '#777BB4', left: 'auto', right: '3%', top: '38%' },
  { label: 'MySQL', color: '#4479A1', left: '3%', top: '38%' },
  { label: 'REST API', color: '#2563EB', left: 'auto', right: '3%', top: '66%' },
  { label: 'AI / LLM', color: '#1D4ED8', left: '3%', top: '66%' },
] as const

/** Floating chips like before, but kept outside the orb so nothing is covered. */
export function HeroElectricVisual() {
  const { s } = useLanguage()
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onMove = (e: PointerEvent) => {
      const rect = root.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      // Soft clamp so parallax never pulls chips into the orb
      root.style.setProperty('--px', String(Math.max(-0.35, Math.min(0.35, x))))
      root.style.setProperty('--py', String(Math.max(-0.35, Math.min(0.35, y))))
    }

    const onLeave = () => {
      root.style.setProperty('--px', '0')
      root.style.setProperty('--py', '0')
    }

    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)
    return () => {
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className="relative h-full min-h-[22rem] w-full overflow-hidden"
      style={{ '--px': 0, '--py': 0 } as CSSProperties}
      aria-hidden="true"
    >
      {/* Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(37,99,235,0.18),transparent_58%)]" />
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(37,99,235,0.22) 1px, transparent 0)',
          backgroundSize: '18px 18px',
          maskImage: 'radial-gradient(ellipse at center, black 48%, transparent 78%)',
        }}
      />

      {/* Center stage: rings + orb only (no labels) */}
      <div className="pointer-events-none absolute inset-[18%] z-0">
        <div
          className="absolute inset-0 rounded-full border border-[#93c5fd]/45"
          style={{
            transform: 'rotateX(66deg) rotateZ(calc(var(--px) * 14deg))',
          }}
        />
        <div
          className="absolute inset-[14%] rounded-full border border-dashed border-[#60a5fa]/40"
          style={{
            transform: 'rotateX(66deg) rotateZ(calc(var(--px) * -10deg))',
          }}
        />

        <div
          className="electric-orb absolute top-1/2 left-1/2 h-[58%] w-[58%] max-h-40 max-w-40 -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-150"
          style={{
            transform:
              'translate(-50%, -50%) translate3d(calc(var(--px) * 10px), calc(var(--py) * 8px), 0) rotateX(calc(var(--py) * -8deg)) rotateY(calc(var(--px) * 10deg))',
          }}
        >
          <div className="absolute inset-[16%] rounded-full bg-white/25 blur-[1px]" />
          <div className="absolute top-[16%] left-[20%] h-[24%] w-[30%] rounded-full bg-white/55" />
        </div>

        {/* Decorative shapes — inside center, away from edge chips */}
        <div
          className="absolute top-[8%] left-[18%] h-8 w-8 rounded-2xl bg-gradient-to-br from-white to-[#bfdbfe] shadow-md transition-transform duration-150"
          style={{
            transform:
              'translate3d(calc(var(--px) * -8px), calc(var(--py) * -6px), 0) rotate(-10deg)',
          }}
        />
        <div
          className="absolute top-[12%] right-[16%] h-6 w-6 rounded-full bg-gradient-to-br from-[#93c5fd] to-[#2563eb] shadow-md transition-transform duration-150"
          style={{
            transform: 'translate3d(calc(var(--px) * 8px), calc(var(--py) * -5px), 0)',
          }}
        />
        <div
          className="absolute bottom-[10%] left-[20%] h-7 w-7 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] shadow-md transition-transform duration-150"
          style={{
            transform:
              'translate3d(calc(var(--px) * -6px), calc(var(--py) * 6px), 0) rotate(12deg)',
          }}
        />
      </div>

      {/* Status — top center, above everything */}
      <div className="absolute top-3 left-1/2 z-30 -translate-x-1/2">
        <span className="whitespace-nowrap rounded-full border border-[#bfdbfe] bg-white px-3 py-1 text-[10px] font-bold text-[#2563eb] shadow-md">
          ● {s.heroVisualStatus}
        </span>
      </div>

      {/* Skills — floating at edges only, always on top, tiny parallax */}
      {STACK.map((item, i) => {
        const sideShift = i % 2 === 0 ? -4 : 4
        return (
          <span
            key={item.label}
            className="absolute z-30 inline-flex items-center gap-1.5 rounded-xl border border-[#bfdbfe] bg-white px-2.5 py-1.5 text-[10px] font-bold shadow-md sm:text-[11px]"
            style={{
              left: 'left' in item && item.left !== 'auto' ? item.left : undefined,
              right: 'right' in item ? item.right : undefined,
              top: item.top,
              color: item.color,
              transform: `translate3d(calc(var(--px) * ${sideShift}px), calc(var(--py) * ${sideShift}px), 0)`,
              transition: 'transform 150ms ease-out',
            }}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{
                backgroundColor: item.color,
                boxShadow: `0 0 6px ${item.color}`,
              }}
            />
            {item.label}
          </span>
        )
      })}

      {/* Terminal — bottom center strip, clear of side chips */}
      <div className="absolute bottom-3 left-1/2 z-30 w-[min(92%,220px)] -translate-x-1/2 overflow-hidden rounded-xl border border-[#bfdbfe] bg-white shadow-lg">
        <div className="flex items-center gap-1 border-b border-[#e5e7eb] px-2.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#f87171]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#fbbf24]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
          <span className="ml-1.5 font-mono text-[9px] text-slate-400">api.integrate.ts</span>
        </div>
        <div className="space-y-0.5 px-2.5 py-2 font-mono text-[9px] leading-relaxed text-slate-600">
          <p>
            <span className="text-[#2563eb]">await</span> chatbot.reply()
          </p>
          <p>
            <span className="text-[#3b82f6]">return</span> webhook.ok
          </p>
          <p className="text-[#2563eb]">
            ▍<span className="animate-pulse">_</span>
          </p>
        </div>
      </div>
    </div>
  )
}
