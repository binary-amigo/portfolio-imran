import { useEffect, useRef, type RefObject } from 'react'

const ROWS = 20
const TICK = 95
const RAMP = ['#24164f', '#3b1f78', '#6a2596', '#a82c94', '#e2437a', '#ff7a4f', '#ffb545', '#ffe9a3']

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
      const gap = Math.max(1.5, cell * 0.12)
      cols.forEach((col, c) => {
        const x = width - (cols.length - c) * cell
        col.forEach((v, r) => {
          const y = height - (r + 1) * cell
          if (pointer.x >= 0) {
            const d = Math.hypot(x + cell / 2 - pointer.x, y + cell / 2 - pointer.y) / cell
            if (d < 4.5) v = Math.min(1, v + (1 - d / 4.5) * 0.8)
          }
          ctx.fillStyle = RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))]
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
