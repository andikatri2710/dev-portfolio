import { skillGroups } from '../data/skills'
import { techStack } from '../data/techStack'
import { useLanguage } from '../i18n/LanguageContext'
import { fmt } from '../i18n/ui'
import { BentoCard } from './BentoCard'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function Skills() {
  const { s, t } = useLanguage()

  return (
    <section
      id="keahlian"
      aria-labelledby="skills-title"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="container-page">
        <SectionTitle
          id="skills-title"
          eyebrow={s.skillsEyebrow}
          title={s.skillsTitle}
          description={s.skillsDesc}
        />

        <Reveal>
          <BentoCard glow className="mb-8 p-5 sm:p-6">
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
              {techStack.map((tech) => (
                <li key={tech.name}>
                  <div
                    className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-line bg-surface-2 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[var(--glow-lime)]"
                    title={tech.name}
                  >
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-extrabold text-primary-contrast shadow-md"
                      style={{ backgroundColor: tech.color }}
                      aria-hidden="true"
                    >
                      {tech.name.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="max-w-[90%] truncate px-1 text-center text-[10px] font-semibold text-muted group-hover:text-fg sm:text-xs">
                      {tech.name}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </BentoCard>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={t(group.title)} delay={(i % 3) * 70} className="h-full">
              <BentoCard className="h-full p-5 transition-transform hover:-translate-y-1 sm:p-6">
                <h3 className="mb-4 font-display text-lg font-bold text-fg">
                  {t(group.title)}
                </h3>
                <ul
                  className="flex flex-wrap gap-2"
                  aria-label={fmt(s.skillsGroupAria, { group: t(group.title) })}
                >
                  {group.items.map((item) => (
                    <li
                      key={t(item)}
                      className="rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      {t(item)}
                    </li>
                  ))}
                </ul>
              </BentoCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
