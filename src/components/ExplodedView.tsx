import { Layers } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { architectureLayers } from '../data/architecture'
import { useLanguage } from '../i18n/LanguageContext'
import { cn } from '../utils/cn'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'

/**
 * Isometric exploded-view diagram. The plates live in a 3D stack that fans
 * apart on scroll (and with the toggle), and hovering a legend row lifts the
 * matching layer out of the stack.
 */
export function ExplodedView() {
  const { s, t } = useLanguage()
  const [exploded, setExploded] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = cardRef.current
    if (!element) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setExploded(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setExploded(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const legend = [...architectureLayers].reverse()

  return (
    <section
      id="arsitektur"
      aria-labelledby="exploded-title"
      className="container-page scroll-mt-24 pb-16 md:pb-24"
    >
      <SectionTitle
        id="exploded-title"
        eyebrow={s.explodedEyebrow}
        title={s.explodedTitle}
        description={s.explodedDesc}
      />

      <Reveal>
        <div
          ref={cardRef}
          className="relative overflow-hidden rounded-[var(--radius-bento)] border border-[#1e293b] bg-[#070d1a] shadow-[0_30px_80px_-40px_rgba(2,6,23,0.8)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 22% 20%, rgba(99,102,241,0.22), transparent 45%), radial-gradient(circle at 78% 78%, rgba(129,140,248,0.16), transparent 50%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.28) 1px, transparent 0)',
              backgroundSize: '22px 22px',
              maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 85%)',
            }}
          />

          <div className="relative grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:p-10">
            <div
              aria-hidden="true"
              className="exploded-stage relative min-h-[21rem] overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] sm:min-h-[30rem]"
            >
              <div
                className="absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(129,140,248,0.7), transparent)',
                }}
              />
              <div className={cn('exploded-stack', exploded && 'is-exploded')}>
                {architectureLayers.map((layer, index) => {
                  const Icon = layer.icon
                  const isActive = active === layer.id
                  return (
                    <div
                      key={layer.id}
                      className="exploded-layer"
                      style={{ '--i': index } as CSSProperties}
                      onPointerEnter={() => setActive(layer.id)}
                      onPointerLeave={() =>
                        setActive((current) => (current === layer.id ? null : current))
                      }
                    >
                      <div
                        className={cn(
                          'absolute inset-0 overflow-hidden rounded-2xl border bg-[#0b1629]/95 transition-[filter,box-shadow] duration-300',
                          isActive && 'brightness-125',
                        )}
                        style={{
                          borderColor: isActive ? layer.tone : `${layer.tone}55`,
                          boxShadow: isActive
                            ? `inset 0 0 0 1px ${layer.tone}66, 0 0 48px -8px ${layer.tone}aa`
                            : `inset 0 0 0 1px ${layer.tone}22, 0 26px 60px -34px ${layer.tone}99`,
                        }}
                      >
                        <div
                          className="absolute inset-0 opacity-30"
                          style={{
                            backgroundImage: `linear-gradient(${layer.tone}22 1px, transparent 1px), linear-gradient(90deg, ${layer.tone}22 1px, transparent 1px)`,
                            backgroundSize: '26px 26px',
                          }}
                        />
                        <div
                          className="absolute -right-8 -bottom-10 h-28 w-28 rounded-full opacity-25 blur-2xl"
                          style={{ backgroundColor: layer.tone }}
                        />

                        <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
                          <div className="flex items-start justify-between gap-3">
                            <span
                              className="grid h-10 w-10 place-items-center rounded-xl border sm:h-12 sm:w-12"
                              style={{
                                borderColor: `${layer.tone}66`,
                                backgroundColor: `${layer.tone}18`,
                                color: layer.tone,
                              }}
                            >
                              <Icon aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" />
                            </span>
                            <span className="font-mono text-[10px] text-white/35">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                          </div>

                          <div className="flex items-end justify-between gap-3">
                            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[9px] font-bold tracking-[0.18em] text-white/55">
                              {layer.id.toUpperCase()}
                            </span>
                            <span className="flex items-end gap-1">
                              {[10, 16, 8, 22, 14, 18].map((height, barIndex) => (
                                <span
                                  key={barIndex}
                                  className="w-1 rounded-full"
                                  style={{
                                    height,
                                    backgroundColor: layer.tone,
                                    opacity: 0.25 + barIndex * 0.1,
                                  }}
                                />
                              ))}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <span className="absolute right-3 bottom-3 rounded-full border border-white/10 bg-black/40 px-2 py-1 font-mono text-[9px] tracking-[0.16em] text-white/40 uppercase">
                {exploded ? s.explodedBadgeExploded : s.explodedBadgeAssembled}
              </span>
              <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-2 py-1 text-[9px] font-semibold text-white/50">
                <span className="h-1.5 w-1.5 rounded-full bg-[#818cf8] shadow-[0_0_10px_#818cf8]" />
                {s.explodedEyebrow}
              </span>
            </div>

            <div className="flex flex-col justify-center gap-4" role="group" aria-label={s.explodedAria}>
              <ul className="space-y-2">
                {legend.map((layer, order) => {
                  const Icon = layer.icon
                  const isActive = active === layer.id
                  return (
                    <li key={layer.id}>
                      <button
                        type="button"
                        aria-pressed={isActive}
                        onPointerEnter={() => setActive(layer.id)}
                        onPointerLeave={() => setActive((current) => (current === layer.id ? null : current))}
                        onFocus={() => setActive(layer.id)}
                        onBlur={() => setActive((current) => (current === layer.id ? null : current))}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all duration-200 sm:p-3.5',
                          isActive
                            ? 'border-white/25 bg-white/10'
                            : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]',
                        )}
                      >
                        <span
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border"
                          style={{
                            borderColor: `${layer.tone}55`,
                            backgroundColor: `${layer.tone}16`,
                            color: layer.tone,
                          }}
                        >
                          <Icon aria-hidden="true" className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-baseline justify-between gap-2">
                            <span className="text-sm font-bold text-white">{t(layer.title)}</span>
                            <span className="font-mono text-[10px] text-white/35">
                              {String(architectureLayers.length - order).padStart(2, '0')}
                            </span>
                          </span>
                          <span className="mt-0.5 block truncate text-[11px] text-white/50">
                            {t(layer.detail)}
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-[10px] leading-snug font-medium text-white/40">{s.explodedHint}</p>
                <button
                  type="button"
                  onClick={() => setExploded((value) => !value)}
                  aria-pressed={exploded}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#818cf8]/40 bg-[#4f46e5]/15 px-3.5 py-2 text-xs font-bold text-[#c7d2fe] transition-colors hover:bg-[#4f46e5]/30"
                >
                  <Layers aria-hidden="true" className="h-4 w-4" />
                  {exploded ? s.explodedAssemble : s.explodedToggle}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
