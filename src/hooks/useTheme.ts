import { useCallback, useEffect, useState } from 'react'

export type ThemeChoice = 'light' | 'dark'

const STORAGE_KEY = 'portfolio-theme'

function readChoice(): ThemeChoice {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    /* private mode */
  }
  return 'dark'
}

function applyChoice(choice: ThemeChoice) {
  document.documentElement.dataset.theme = choice
}

/** Dark-first bento theme; light is opt-in and stored locally. */
export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>(readChoice)

  useEffect(() => {
    applyChoice(choice)
    try {
      localStorage.setItem(STORAGE_KEY, choice)
    } catch {
      /* private mode */
    }
  }, [choice])

  const cycle = useCallback(() => {
    setChoice((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  return { choice, resolved: choice, cycle }
}
