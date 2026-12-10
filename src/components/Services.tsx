import { services } from '../data/services'
import { useLanguage } from '../i18n/LanguageContext'
import { BentoCard } from './BentoCard'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'

const ACCENT = [
  'text-[#4338ca] bg-[#4338ca]/10',
  'text-[#4f46e5] bg-[#4f46e5]/10',
  'text-[#3730a3] bg-[#3730a3]/10',
  'text-[#4f46e5] bg-[#4f46e5]/10',
  'text-[#4338ca] bg-[#4338ca]/10',
  'text-[#3730a3] bg-[#3730a3]/10',
] as const

export function Services() {
  const { s, t } = useLanguage()

  return (
    <section
      id="layanan"
      aria-labelledby="services-title"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="container-page">
        <SectionTitle
          id="services-title"
          eyebrow={s.servicesEyebrow}
          title={s.servicesTitle}
          description={s.servicesDesc}
        />

        <Reveal>
          <BentoCard glow className="p-5 sm:p-8">
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {services.map((service, i) => {
                const Icon = service.icon
                const accent = ACCENT[i % ACCENT.length]
                return (
                  <li key={t(service.title)} className="text-center">
                    <span
                      className={`mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${accent}`}
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-sm font-bold text-fg">
                      {t(service.title)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {t(service.description)}
                    </p>
                  </li>
                )
              })}
            </ul>
          </BentoCard>
        </Reveal>
      </div>
    </section>
  )
}
