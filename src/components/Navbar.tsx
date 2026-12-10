import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { LanguageSwitcher } from './LanguageSwitcher'
import { useActiveSection } from '../hooks/useActiveSection'
import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../data/profile'
import { fmt } from '../i18n/ui'
import { cn } from '../utils/cn'

const SECTION_IDS = ['arsitektur', 'tentang', 'layanan', 'proyek', 'keahlian', 'ai', 'pengalaman', 'kontak']

export function Navbar() {
  const { s } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-all',
        scrolled || open
          ? 'border-line bg-bg/90 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)]'
          : 'border-transparent bg-bg/80',
      )}
    >
      <nav aria-label={s.navAria} className="container-page flex h-16 items-center justify-between">
        <a
          href="#top"
          aria-label={fmt(s.logoAria, { name: profile.name })}
          className="flex items-center gap-2 font-display font-bold tracking-tight text-fg"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent via-primary to-blue text-sm font-extrabold text-primary-contrast shadow-[var(--glow-orange)]"
          >
            {profile.initials}
          </span>
          <span className="hidden sm:inline">
            Andika<span className="text-primary">.</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {s.navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  active === item.id
                    ? 'bg-primary/15 text-primary'
                    : 'text-muted hover:bg-surface hover:text-fg',
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <a
            href="#kontak"
            className="hidden rounded-xl border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-contrast sm:inline-flex"
          >
            {s.ctaContact}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? s.menuClose : s.menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-primary hover:text-primary lg:hidden"
          >
            {open ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-bg/95 lg:hidden"
      >
        <ul className="container-page flex flex-col gap-1.5 py-4">
          {s.navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === item.id ? 'true' : undefined}
                className={cn(
                  'block rounded-xl border px-4 py-3 text-base font-semibold transition-colors',
                  active === item.id
                    ? 'border-primary/40 bg-primary/10 text-primary'
                    : 'border-line bg-surface text-muted hover:text-fg',
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <a
              href="#kontak"
              onClick={() => setOpen(false)}
              className="block rounded-xl bg-primary px-4 py-3 text-center text-base font-semibold text-primary-contrast"
            >
              {s.ctaContact}
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
