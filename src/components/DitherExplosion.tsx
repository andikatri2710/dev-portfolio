import { useEffect, useRef } from 'react'

/**
 * Ordered 4×4 Bayer matrix. We use it to quantize each pixel to a hard
 * on/off value, which is what gives the canvas its 1-bit "dithered" texture.
 */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]

const TONES = ['#1e1b4b', '#3730a3', '#4f46e5', '#6366f1', '#818cf8', '#c7d2fe']

const TONE_RGB = TONES.map((hex) => [
  Number.parseInt(hex.slice(1, 3), 16),
  Number.parseInt(hex.slice(3, 5), 16),
  Number.parseInt(hex.slice(5, 7), 16),
])

/** Low-res canvas cell size in CSS pixels (higher = chunkier pixels). */
const CELL = 4

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  max: number
  size: number
  tone: string
}

interface DitherExplosionProps {
  className?: string
  /** Multiplier for the amount of particles. */
  density?: number
}

/**
 * A dithered particle burst, rendered on a tiny canvas and scaled up with
 * `image-rendering: pixelated`. Bursts on mount, on an interval, on pointer
 * move (a small trail) and on click. Fully inert when reduced motion is on.
 */
export function DitherExplosion({ className, density = 1 }: DitherExplosionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Touch devices get a lighter burst; the loop also pauses entirely
    // while the canvas is off-screen (see visibilityObserver below).
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    const particleScale = coarsePointer ? 0.5 : 1
    const maxParticles = coarsePointer ? 700 : 1400
    let width = 0
    let height = 0
    let background: HTMLCanvasElement | null = null
    let particles: Particle[] = []
    let raf = 0
    let lastTime = performance.now()
    let nextBurst = performance.now() + 500
    let lastTrail = 0

    const paintBackground = () => {
      const layer = document.createElement('canvas')
      layer.width = width
      layer.height = height
      const paint = layer.getContext('2d')
      if (!paint) return layer

      const image = paint.createImageData(width, height)
      const data = image.data
      const cx = width * 0.68
      const cy = height * 0.42
      const radius = Math.max(width, height) * 0.82

      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          const dx = (x - cx) / radius
          const dy = (y - cy) / radius
          const distance = Math.sqrt(dx * dx + dy * dy)
          const intensity = Math.pow(Math.max(0, 1 - distance), 2.1) * 0.95
          const threshold = (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16
          if (intensity <= threshold) continue

          const [r, g, b] = TONE_RGB[Math.min(TONE_RGB.length - 1, Math.floor(distance * TONE_RGB.length))]
          const offset = (y * width + x) * 4
          data[offset] = r
          data[offset + 1] = g
          data[offset + 2] = b
          data[offset + 3] = 120 + intensity * 135
        }
      }

      paint.putImageData(image, 0, 0)
      return layer
    }

    const spawn = (count: number, originX: number, originY: number, power: number) => {
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2
        const speed = (0.25 + Math.random() * 1.05) * power
        const life = 40 + Math.random() * 70
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life,
          max: life,
          size: Math.random() < 0.28 ? 2 : 1,
          tone: TONES[Math.floor(Math.random() * TONES.length)],
        })
      }

      // A thin expanding ring sells the "explosion" read.
      const ring = Math.round(count * 0.3)
      for (let i = 0; i < ring; i += 1) {
        const angle = (i / ring) * Math.PI * 2
        const speed = (1.5 + Math.random() * 1.3) * power
        const life = 30 + Math.random() * 35
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life,
          max: life,
          size: 1,
          tone: TONES[3 + (i % 3)],
        })
      }

      if (particles.length > maxParticles) {
        particles = particles.slice(particles.length - maxParticles)
      }
    }

    const burst = (count: number, originX = width * 0.68, originY = height * 0.42, power = 1) => {
      spawn(Math.round(count * density * particleScale), originX, originY, power)
    }

    const paintStatic = () => {
      ctx.clearRect(0, 0, width, height)
      if (background) ctx.drawImage(background, 0, 0)

      // A single frozen burst so the reduced-motion version still reads.
      const ox = width * 0.68
      const oy = height * 0.42
      for (let i = 0; i < 420; i += 1) {
        const angle = Math.random() * Math.PI * 2
        const distance = 4 + Math.random() * Math.min(width, height) * 0.4
        const x = Math.floor(ox + Math.cos(angle) * distance)
        const y = Math.floor(oy + Math.sin(angle) * distance)
        if (x < 0 || x >= width || y < 0 || y >= height) continue
        const threshold = (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16
        if (Math.random() * 0.9 > threshold) {
          ctx.fillStyle = TONES[Math.floor(Math.random() * TONES.length)]
          ctx.fillRect(x, y, 1, 1)
        }
      }
    }

    const draw = (now: number) => {
      raf = 0
      const delta = Math.min(2, (now - lastTime) / 16.667)
      lastTime = now

      ctx.clearRect(0, 0, width, height)
      if (background) ctx.drawImage(background, 0, 0)

      if (now > nextBurst) {
        burst(190)
        nextBurst = now + 6500 + Math.random() * 2500
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const particle = particles[i]
        particle.x += particle.vx * delta
        particle.y += particle.vy * delta
        particle.vx *= 0.985
        particle.vy = particle.vy * 0.985 + 0.012 * delta
        particle.life -= delta

        if (
          particle.life <= 0 ||
          particle.x < -8 ||
          particle.x > width + 8 ||
          particle.y < -8 ||
          particle.y > height + 8
        ) {
          particles.splice(i, 1)
          continue
        }

        const alpha = particle.life / particle.max
        const px = particle.x | 0
        const py = particle.y | 0
        const threshold = (BAYER[(py & 3) * 4 + (px & 3)] + 0.5) / 16

        if (alpha > threshold * 0.86) {
          ctx.fillStyle = particle.tone
          ctx.fillRect(px, py, particle.size, particle.size)
        }
      }

      raf = requestAnimationFrame(draw)
    }

    const startLoop = () => {
      if (reduceMotion || raf) return
      lastTime = performance.now()
      nextBurst = performance.now() + 3500
      raf = requestAnimationFrame(draw)
    }

    const stopLoop = () => {
      if (!raf) return
      cancelAnimationFrame(raf)
      raf = 0
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width < 1 || rect.height < 1) return

      width = Math.max(32, Math.round(rect.width / CELL))
      height = Math.max(32, Math.round(rect.height / CELL))
      if (width === canvas.width && height === canvas.height) return

      canvas.width = width
      canvas.height = height
      background = paintBackground()
      particles = []

      if (reduceMotion) {
        paintStatic()
      } else {
        burst(220)
      }
    }

    const pointInsideCanvas = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        return null
      }
      return {
        x: ((event.clientX - rect.left) / rect.width) * width,
        y: ((event.clientY - rect.top) / rect.height) * height,
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      if (reduceMotion || coarsePointer) return
      const now = performance.now()
      if (now - lastTrail < 34) return
      lastTrail = now
      const point = pointInsideCanvas(event)
      if (!point) return
      spawn(3, point.x, point.y, 0.4)
    }

    const onPointerDown = (event: PointerEvent) => {
      if (reduceMotion) return
      const point = pointInsideCanvas(event)
      if (!point) return
      burst(150, point.x, point.y, 1.35)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()

    // Only animate while the canvas is actually on screen. On mobile the
    // hero visual sits below the first viewport, so this keeps the
    // continuous rAF loop (and its main-thread cost) out of page load.
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.02 },
    )
    visibilityObserver.observe(canvas)

    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerdown', onPointerDown, { passive: true })

    if (reduceMotion) {
      paintStatic()
    }

    return () => {
      observer.disconnect()
      visibilityObserver.disconnect()
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerdown', onPointerDown)
      stopLoop()
    }
  }, [density])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ width: '100%', height: '100%', imageRendering: 'pixelated' }}
    />
  )
}
