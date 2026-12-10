import { useEffect, useState } from 'react'

interface TerminalPromptProps {
  /** Command typed character by character, e.g. `$ whoami`. */
  command: string
  /** Full text exposed to assistive tech; the typing itself is decorative. */
  srText: string
}

const TYPING_INTERVAL_MS = 70
const START_DELAY_MS = 350

/**
 * `$ whoami`-style terminal line with a typing effect.
 *
 * The row has a fixed height so typing never shifts the layout below it.
 * With `prefers-reduced-motion` the command is shown in full immediately
 * and the caret blink is disabled by the global reduced-motion CSS.
 */
export function TerminalPrompt({ command, srText }: TerminalPromptProps) {
  const [visibleLength, setVisibleLength] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleLength(command.length)
      return
    }

    let timer: number | undefined
    let index = 0

    const step = () => {
      index += 1
      setVisibleLength(index)
      if (index < command.length) {
        timer = window.setTimeout(step, TYPING_INTERVAL_MS)
      }
    }

    timer = window.setTimeout(step, START_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [command])

  return (
    <p className="mb-4 flex min-h-8 w-fit max-w-full items-center rounded-lg border border-white/10 bg-[#0a0a0f] px-3 py-1.5 font-mono text-sm text-zinc-100 shadow-[0_10px_30px_-16px_rgba(10,10,15,0.65)] sm:mb-5">
      <span className="sr-only">{srText}</span>
      <span aria-hidden="true" className="whitespace-nowrap">
        <span className="font-bold text-[#a5b4fc]">$</span>{' '}
        {command.slice(1, visibleLength + 1)}
        <span className="terminal-caret" />
      </span>
    </p>
  )
}
