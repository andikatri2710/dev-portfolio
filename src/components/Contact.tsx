import { useState } from 'react'
import { Check, Copy, Mail, MessageCircle } from 'lucide-react'
import { profile } from '../data/profile'
import { socials, whatsappSocial } from '../data/socials'
import { useLanguage } from '../i18n/LanguageContext'
import { BentoCard } from './BentoCard'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'

const WA_PHONE = '6285782250228' // tampilan di UI

function toWaNumber(raw: string, countryCode = '62'): string {
  const digits = raw.replace(/\D/g, '')
  if (digits.startsWith('0')) return countryCode + digits.slice(1)
  if (digits.startsWith(countryCode)) return digits
  return countryCode + digits
}

function buildWaUrl(message: string): string {
  return `https://wa.me/${toWaNumber(WA_PHONE)}?text=${encodeURIComponent(message)}`
}

export function Contact() {
  const { s } = useLanguage()
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
    window.setTimeout(() => setCopyState('idle'), 2200)
  }

  const extraLinks = [
    ...socials.filter((link) => !link.url.startsWith('mailto:')),
    ...(whatsappSocial ? [whatsappSocial] : []),
  ]

  return (
    <section
      id="kontak"
      aria-labelledby="contact-title"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="container-page">
        <SectionTitle
          id="contact-title"
          eyebrow={s.contactEyebrow}
          title={s.contactTitle}
          description={s.contactDesc}
        />

        <Reveal>
          <BentoCard glow className="mx-auto max-w-3xl overflow-hidden">
            <div className="bg-gradient-to-br from-accent/15 via-transparent to-primary/10 p-6 sm:p-8">
              <p className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                {s.contactHeadline}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                {s.contactSideNote}
              </p>

              <a
                href={`mailto:${profile.email}`}
                className="mt-6 block break-all text-lg font-bold hover:text-primary sm:text-xl"
              >
                {profile.email}
              </a>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent('Hello Andika — full-time / freelance')}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-contrast transition-all hover:bg-primary-strong"
                >
                  <Mail aria-hidden="true" className="h-4 w-4" />
                  {s.sendEmail}
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold transition-all hover:border-primary hover:text-primary"
                  aria-live="polite"
                >
                  {copyState === 'copied' ? (
                    <>
                      <Check aria-hidden="true" className="h-4 w-4 text-primary" />
                      {s.copied}
                    </>
                  ) : copyState === 'failed' ? (
                    <>{s.copyFailed}</>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="h-4 w-4" />
                      {s.copyEmail}
                    </>
                  )}
                </button>
              </div>
            </div>

            <ul className="grid gap-3 border-t border-line p-6 sm:grid-cols-2 sm:p-8">
              {extraLinks.map(({ label, handle, url, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 p-4 transition-all hover:-translate-y-0.5 hover:border-primary"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold">{label}</span>
                      {handle ? (
                        <span className="block truncate text-xs text-muted">{handle}</span>
                      ) : null}
                    </span>
                  </a>
                </li>
              ))}
              {whatsappSocial ? null : (
                <li>
                  <a
                    href={buildWaUrl(s.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.whatsapp}: ${WA_PHONE}`}
                    className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 p-4 transition-all hover:-translate-y-0.5 hover:border-primary"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MessageCircle aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold">{s.whatsapp}</span>
                      <span className="block truncate text-xs text-muted">{WA_PHONE}</span>
                    </span>
                  </a>
                </li>
              )}
            </ul>
          </BentoCard>
        </Reveal>
      </div>
    </section>
  )
}
