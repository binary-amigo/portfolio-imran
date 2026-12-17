import { useEffect, useRef, type RefObject } from 'react'

const ROWS = 20
const TICK = 95

type Rgb = [number, number, number]
const FIRE: Rgb[] = [[196, 22, 4], [228, 38, 14], [255, 70, 36], [255, 112, 66], [255, 160, 112], [255, 210, 178], [255, 255, 255]]

const hex = (v: string): Rgb => {
  const n = parseInt(v.trim().slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const mix = (a: Rgb, b: Rgb, t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t)) as Rgb

/** Colour scale for the current state: the palette's own colours when healthy, red when on fire. */
function ramp(el: Element, level: number) {
  const css = getComputedStyle(el)
  const [lo, mid, hi] = ['--h0', '--h1', '--h2'].map((n) => hex(css.getPropertyValue(n)))
  return FIRE.map((fire, i) => {
    const calm = i < 3 ? mix(lo, mid, i / 3) : mix(mid, hi, (i - 3) / 3)
    return `rgb(${mix(calm, fire, level).join(' ')})`
  })
}

/** One column of the heatmap: how many requests landed in each latency bucket. */
function column(t: number, level: number) {
  const centre = 4 + Math.sin(t / 17) * 0.9 + Math.sin(t / 5.3) * 0.5 + level * 10
  const spread = 1.7 + level * 2.2
  return Array.from({ length: ROWS }, (_, r) => {
    const main = Math.exp(-((r - centre) ** 2) / (2 * spread ** 2))
    const floor = Math.exp(-((r - 3) ** 2) / 5) * level * 0.45
    const stray = Math.random() < 0.035 ? Math.random() * 0.4 : 0
    return Math.min(1, (main * 0.85 + floor) * (0.65 + Math.random() * 0.45) + stray)
  })
}

export default function Heatmap({ heat }: { heat: RefObject<number> }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let cols: number[][] = []
    let cell = 0
    let width = 0
    let height = 0
    let t = 0
    let level = 0
    let visible = true
    const pointer = { x: -1, y: -1 }

    const step = () => {
      level += ((heat.current ?? 0) - level) * 0.09
      cols.push(column(t++, level))
      cols.shift()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const colours = ramp(canvas, Math.min(1, level * 1.15))
      const gap = Math.max(1.5, cell * 0.12)
      cols.forEach((col, c) => {
        const x = width - (cols.length - c) * cell
        col.forEach((v, r) => {
          const y = height - (r + 1) * cell
          if (pointer.x >= 0) {
            const d = Math.hypot(x + cell / 2 - pointer.x, y + cell / 2 - pointer.y) / cell
            if (d < 4.5) v = Math.min(1, v + (1 - d / 4.5) * 0.8)
          }
          ctx.fillStyle = colours[Math.min(colours.length - 1, Math.floor(v * colours.length))]
          ctx.beginPath()
          ctx.roundRect(x, y, cell - gap, cell - gap, cell * 0.18)
          ctx.fill()
        })
      })
    }

    const resize = () => {
      const box = canvas.getBoundingClientRect()
      const dpr = Math.min(devicePixelRatio || 1, 2)
      width = box.width
      height = box.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cell = height / ROWS
      const n = Math.ceil(width / cell) + 1
      while (cols.length < n) cols.unshift(column(t++, 0))
      cols = cols.slice(-n)
      draw()
    }

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = e.clientX - box.left
      pointer.y = e.clientY - box.top
      draw()
    }
    const leave = () => {
      pointer.x = -1
      draw()
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', leave)

    // With reduced motion the chart only moves while an incident is playing out.
    const timer = setInterval(() => {
      if (!visible || document.hidden) return
      if (still && !heat.current && level < 0.02) return
      step()
      draw()
    }, still ? 500 : TICK)

    return () => {
      clearInterval(timer)
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
    }
  }, [heat])

  return (
    <canvas
      ref={ref}
      className="heatmap"
      role="img"
      aria-label="Simulated latency heatmap. Most requests are fast until an incident starts."
    />
  )
}
