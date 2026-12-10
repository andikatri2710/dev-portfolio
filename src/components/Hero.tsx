import { lazy, Suspense } from 'react'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import { profile } from '../data/profile'
import { socials } from '../data/socials'
import { useLanguage } from '../i18n/LanguageContext'
import { BentoCard } from './BentoCard'
import { Reveal } from './Reveal'
import { TerminalPrompt } from './TerminalPrompt'

// The comparison visual (and its canvas) loads after the hero text — it is
// decorative, and keeping it out of the initial bundle speeds up LCP. The
// surrounding card already reserves the space, so nothing shifts.
const BeforeAfterHero = lazy(() =>
  import('./BeforeAfterHero').then((module) => ({ default: module.BeforeAfterHero })),
)

export function Hero() {
  const { s, t } = useLanguage()
  const cvHref = `${import.meta.env.BASE_URL}${profile.cvPath}`

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-page relative pt-20 pb-10 md:pt-28 md:pb-16">
        <Reveal>
          <div className="grid gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
            <BentoCard glow className="p-6 sm:p-9 lg:col-span-7 lg:row-span-2">
              {profile.showAvailability ? (
                <p className="mb-4 inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary sm:mb-5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-70 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                  {t(profile.availabilityLabel)}
                </p>
              ) : null}

              <TerminalPrompt
                command="$ whoami"
                srText={`$ whoami — ${profile.name}, ${s.heroRoleElectric}`}
              />

              <h1
                id="hero-title"
                className="font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
              >
                <span className="text-gradient">{profile.name}</span>
              </h1>

              <p className="mt-3 text-base font-semibold text-fg-soft sm:mt-4 sm:text-xl">
                {s.heroRoleElectric}
              </p>

              <p className="mt-2 hidden font-display text-xl font-bold text-fg sm:mt-3 sm:block sm:text-2xl">
                {s.heroHeadlineElectric}
              </p>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
                {t(profile.tagline)}
              </p>

              <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
                <MapPin aria-hidden="true" className="h-4 w-4 text-primary" />
                {profile.location}
              </p>

              <ul className="mt-4 hidden flex-wrap gap-2 sm:flex" aria-hidden="true">
                {['Laravel', 'Vue.js', 'REST API', 'AI Chatbot', 'Omnichannel'].map((tag) => (
                  <li
                    key={tag}
                    className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 text-[11px] font-semibold text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
                <a
                  href="#proyek"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-contrast transition-all hover:bg-primary-strong"
                >
                  {s.viewWorkElectric}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <a
                  href={cvHref}
                  download
                  aria-label={s.downloadCvAria}
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg transition-all hover:border-primary hover:text-primary"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  {s.downloadCv}
                </a>
              </div>

              <ul className="mt-6 flex items-center gap-2 sm:mt-8" aria-label={s.socialsAria}>
                {socials.map(({ label, url, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={url}
                      target={url.startsWith('mailto:') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-2 text-muted transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </BentoCard>

            <BentoCard
              glow
              className="relative min-h-[24rem] overflow-hidden lg:col-span-5 lg:row-span-2 lg:min-h-full"
            >
              <Suspense fallback={null}>
                <BeforeAfterHero />
              </Suspense>
            </BentoCard>

            {profile.stats.map((stat) => (
              <BentoCard
                key={t(stat.label)}
                className="flex flex-col justify-between p-5 lg:col-span-4"
              >
                <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                  {t(stat.label)}
                </p>
                <p className="mt-3 font-display text-3xl font-bold text-gradient">{stat.value}</p>
              </BentoCard>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
