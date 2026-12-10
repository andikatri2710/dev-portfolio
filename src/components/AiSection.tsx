import { useMemo, useState } from 'react'
import { Bot, MessageCircle } from 'lucide-react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'
import { socials } from '../data/socials'
import { useLanguage } from '../i18n/LanguageContext'
import { BentoCard } from './BentoCard'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'

const PROMPTS = [
  { id: 'who', idLabel: 'Siapa Andika?', enLabel: 'Who is Andika?' },
  { id: 'tech', idLabel: 'Teknologi apa yang dipakai?', enLabel: 'What technologies does he use?' },
  { id: 'projects', idLabel: 'Project apa saja?', enLabel: 'What projects has he built?' },
  { id: 'focus', idLabel: 'Fokus pengembangannya?', enLabel: 'What are his development interests?' },
  { id: 'contact', idLabel: 'Bagaimana menghubungi?', enLabel: 'How can I contact him?' },
] as const

type PromptId = (typeof PROMPTS)[number]['id']

/** Demo AI assistant — answers only from portfolio data. Not a live LLM. */
export function AiSection() {
  const { s, t, lang } = useLanguage()
  const [active, setActive] = useState<PromptId>('who')

  const answer = useMemo(() => {
    const skills = skillGroups
      .flatMap((g) => g.items.map((item) => t(item)))
      .slice(0, 12)
      .join(', ')
    const projectNames = projects.map((p) => t(p.title)).join('; ')
    const contact = socials.map((l) => `${l.label}: ${l.url}`).join(' · ')

    const answers: Record<PromptId, string> = {
      who:
        lang === 'id'
          ? `${profile.name} adalah ${profile.role} dari ${profile.location}. ${t(profile.about[0])} ${t(profile.about[1])}`
          : `${profile.name} is a ${profile.role} based in ${profile.location}. ${t(profile.about[0])} ${t(profile.about[1])}`,
      tech:
        lang === 'id'
          ? `Stack utamanya meliputi: ${skills}.`
          : `His core stack includes: ${skills}.`,
      projects:
        lang === 'id'
          ? `Project pilihan di portfolio: ${projectNames}. Beberapa bersifat internal tanpa tautan publik.`
          : `Featured projects in the portfolio: ${projectNames}. Some are internal without public links.`,
      focus:
        lang === 'id'
          ? 'Fokus pada full stack web (Laravel + Vue), integrasi API omnichannel, AI chatbot / LLM integration, dan otomasi proses bisnis.'
          : 'Focus areas: full-stack web (Laravel + Vue), omnichannel API integrations, AI chatbot / LLM integration, and business process automation.',
      contact:
        lang === 'id'
          ? `Kontak tersedia: ${contact}`
          : `Available contacts: ${contact}`,
    }

    return answers[active]
  }, [active, lang, t])

  return (
    <section
      id="ai"
      aria-labelledby="ai-title"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="container-page">
        <SectionTitle
          id="ai-title"
          eyebrow={s.aiEyebrow}
          title={s.aiTitle}
          description={s.aiDesc}
        />

        <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <BentoCard glow className="h-full p-6 sm:p-8">
              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  s.aiCardApps,
                  s.aiCardChatbot,
                  s.aiCardLlm,
                  s.aiCardAutomation,
                ].map((label) => (
                  <li
                    key={label}
                    className="rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm font-semibold text-fg"
                  >
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary" />
                    {label}
                  </li>
                ))}
              </ul>
              <div className="relative mt-8 flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#e0e7ff] via-[#eef2ff] to-white">
                <div className="electric-orb h-24 w-24 rounded-full" />
                <div className="absolute inset-6 rounded-full border border-[#a5b4fc]/60" />
                <div className="absolute inset-12 rounded-full border border-dashed border-[#818cf8]/50" />
              </div>
            </BentoCard>
          </Reveal>

          <Reveal delay={100}>
            <BentoCard className="flex h-full flex-col p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-2 font-display text-lg font-bold">
                  <Bot aria-hidden="true" className="h-5 w-5 text-primary" />
                  {s.aiAssistantTitle}
                </p>
                <span className="rounded-lg border border-amber-300/60 bg-amber-50 px-2.5 py-1 text-[10px] font-bold tracking-wide text-amber-700 uppercase">
                  {s.aiDemoBadge}
                </span>
              </div>
              <p className="mb-4 text-xs text-muted">{s.aiDemoNote}</p>

              <div className="mb-4 flex flex-wrap gap-2">
                {PROMPTS.map((p) => {
                  const label = lang === 'id' ? p.idLabel : p.enLabel
                  const selected = active === p.id
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActive(p.id)}
                      aria-pressed={selected}
                      className={
                        selected
                          ? 'rounded-xl border border-primary bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary'
                          : 'rounded-xl border border-line bg-surface-2 px-3 py-1.5 text-xs font-semibold text-muted hover:border-primary/40 hover:text-fg'
                      }
                    >
                      {label}
                    </button>
                  )
                })}
              </div>

              <div className="mt-auto rounded-xl border border-line bg-surface-2 p-4">
                <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                  <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" />
                  {s.aiAnswerLabel}
                </p>
                <p className="text-sm leading-relaxed text-fg-soft">{answer}</p>
              </div>
            </BentoCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
