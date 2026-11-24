import { profile } from '../data/profile'
import { useLanguage } from '../i18n/LanguageContext'
import { BentoCard } from './BentoCard'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function About() {
  const { s, t } = useLanguage()

  return (
    <section
      id="tentang"
      aria-labelledby="about-title"
      className="container-page scroll-mt-24 pb-16 md:pb-24"
    >
      <SectionTitle
        id="about-title"
        eyebrow={s.aboutEyebrow}
        title={s.aboutTitle}
        align="left"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Reveal className="md:col-span-2 lg:col-span-2 lg:row-span-2">
          <BentoCard glow className="flex h-full flex-col gap-4 p-6 sm:p-8">
            {profile.about.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-muted">
                {t(paragraph)}
              </p>
            ))}
          </BentoCard>
        </Reveal>

        {profile.stats.map((stat, i) => (
          <Reveal key={t(stat.label)} delay={(i + 1) * 70}>
            <BentoCard className="flex h-full flex-col justify-between p-5 transition-transform hover:-translate-y-1 sm:p-6">
              <p className="text-sm text-muted">{t(stat.label)}</p>
              <p className="mt-3 font-display text-3xl font-bold text-gradient sm:text-4xl">
                {stat.value}
              </p>
            </BentoCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
