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

      <Reveal>
        <BentoCard glow className="flex flex-col gap-4 p-6 sm:p-8">
          {profile.about.map((paragraph, i) => (
            <p key={i} className="max-w-3xl leading-relaxed text-muted">
              {t(paragraph)}
            </p>
          ))}
        </BentoCard>
      </Reveal>
    </section>
  )
}
