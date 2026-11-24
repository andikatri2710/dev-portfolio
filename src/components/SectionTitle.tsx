import { cn } from '../utils/cn'

interface SectionTitleProps {
  id: string
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionTitle({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionTitleProps) {
  const centered = align === 'center'

  return (
    <header className={cn('mb-10 md:mb-12', centered && 'text-center')}>
      <p
        id={`${id}-eyebrow`}
        className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-primary uppercase"
      >
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--c-primary)]" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-3xl font-bold tracking-tight text-balance leading-[1.1] sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-4 max-w-2xl text-base leading-relaxed text-muted',
            centered && 'mx-auto',
          )}
        >
          {description}
        </p>
      ) : null}
    </header>
  )
}
