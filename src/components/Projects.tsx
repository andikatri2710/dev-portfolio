import { useMemo, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { GithubIcon } from './brand/GithubIcon'
import { projectCategories, projects } from '../data/projects'
import { useLanguage } from '../i18n/LanguageContext'
import { fmt } from '../i18n/ui'
import { BentoCard } from './BentoCard'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'
import { cn } from '../utils/cn'
import type { Project } from '../types'

function CaseBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-bold tracking-wider text-muted uppercase">{label}</p>
      <div className="text-sm leading-relaxed text-fg-soft">{children}</div>
    </div>
  )
}

function FeaturedProject({
  project,
  index,
  total,
  onPrev,
  onNext,
}: {
  project: Project
  index: number
  total: number
  onPrev: () => void
  onNext: () => void
}) {
  const { s, t } = useLanguage()
  const title = t(project.title)
  const pad = String(index + 1).padStart(2, '0')
  const totalPad = String(total).padStart(2, '0')

  return (
    <BentoCard glow className="overflow-hidden" as="article">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-7">
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">
            {s.categories[project.category]} · {t(project.period)}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold sm:text-2xl">{title}</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-display text-sm font-bold text-primary">
            {pad}/{totalPad}
          </span>
          <button
            type="button"
            onClick={onPrev}
            aria-label={s.prevProject}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-2 text-muted hover:border-primary hover:text-primary"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label={s.nextProject}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-2 text-muted hover:border-primary hover:text-primary"
          >
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-2">
        <CaseBlock label={s.caseProblem}>{t(project.problem)}</CaseBlock>
        <CaseBlock label={s.caseRole}>{t(project.role)}</CaseBlock>
        <CaseBlock label={s.caseStack}>
          <ul
            className="flex flex-wrap gap-1.5"
            aria-label={fmt(s.techAria, { name: title })}
          >
            {project.technologies.map((tech) => (
              <li
                key={t(tech)}
                className="rounded-md border border-line bg-surface-2 px-2.5 py-1 text-xs font-medium text-muted"
              >
                {t(tech)}
              </li>
            ))}
          </ul>
        </CaseBlock>
        <CaseBlock label={s.caseImpact}>{t(project.impact)}</CaseBlock>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-line px-5 py-4 sm:px-7">
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-contrast"
          >
            <GithubIcon className="h-4 w-4" />
            {s.githubOpen}
            <span className="sr-only"> {s.githubSuffix}</span>
          </a>
        ) : null}
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
            {s.demoLabel}
            <span className="sr-only"> {s.demoSuffix}</span>
          </a>
        ) : null}
        {!project.github && !project.demo ? (
          <span className="text-xs text-muted">{s.internalNote}</span>
        ) : null}
      </div>
    </BentoCard>
  )
}

export function Projects() {
  const { s } = useLanguage()
  const [filter, setFilter] = useState<string>('All')
  const [index, setIndex] = useState(0)

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  )

  const safeIndex = visible.length === 0 ? 0 : Math.min(index, visible.length - 1)
  const current = visible[safeIndex]

  function setFilterAndReset(category: string) {
    setFilter(category)
    setIndex(0)
  }

  return (
    <section
      id="proyek"
      aria-labelledby="projects-title"
      className="container-page scroll-mt-24 pb-16 md:pb-24"
    >
      <SectionTitle
        id="projects-title"
        eyebrow={s.projectsEyebrow}
        title={s.projectsTitle}
        description={s.projectsDesc}
      />

      <div
        className="mb-8 flex flex-wrap gap-2"
        role="group"
        aria-label={s.filterAria}
      >
        {projectCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilterAndReset(category)}
            aria-pressed={filter === category}
            className={cn(
              'rounded-xl border px-4 py-1.5 text-sm font-medium transition-colors',
              filter === category
                ? 'border-primary bg-primary text-primary-contrast'
                : 'border-line bg-surface text-muted hover:border-primary hover:text-primary',
            )}
          >
            {category === 'All' ? s.filterAll : s.categories[category]}
          </button>
        ))}
      </div>

      {visible.length === 0 || !current ? (
        <p className="py-12 text-center text-muted">{s.projectsEmpty}</p>
      ) : (
        <Reveal>
          <FeaturedProject
            project={current}
            index={safeIndex}
            total={visible.length}
            onPrev={() =>
              setIndex((i) => (i - 1 + visible.length) % visible.length)
            }
            onNext={() => setIndex((i) => (i + 1) % visible.length)
            }
          />
        </Reveal>
      )}
    </section>
  )
}
