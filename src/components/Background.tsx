import { useEffect, useRef } from 'react'

/**
 * Fixed page backdrop: dark base + 48px grid + hero glow + cursor spotlight.
 *
 * Rendered once at the app root. All visuals live in the `.site-bg*` classes
 * in `styles/index.css` and are driven by theme tokens (`--bg-*`), so a
 * future theme only needs to override those variables.
 *
 * The spotlight follows the pointer via the `--mx` / `--my` custom
 * properties, throttled with requestAnimationFrame. It is disabled on touch
 * devices (CSS `@media (hover: none)` hides the layer, and the listener is
 * not attached) and when the user prefers reduced motion.
 */
export function Background() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const hoverQuery = window.matchMedia('(hover: none)')
    if (motionQuery.matches || hoverQuery.matches) return

    let frame = 0
    let nextX = 0
    let nextY = 0

    const applyPosition = () => {
      frame = 0
      element.style.setProperty('--mx', `${nextX}px`)
      element.style.setProperty('--my', `${nextY}px`)
    }

    const onPointerMove = (event: PointerEvent) => {
      nextX = event.clientX
      nextY = event.clientY
      if (!frame) {
        frame = requestAnimationFrame(applyPosition)
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="site-bg">
      <div className="site-bg__glow" />
      <div className="site-bg__grid" />
      <div className="site-bg__spotlight" />
    </div>
  )
}
