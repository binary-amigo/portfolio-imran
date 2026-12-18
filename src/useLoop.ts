import { useEffect, useRef, useState } from 'react'

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Counts 0, 1, … steps - 1 and starts again, one step every `ms`.
 * Only ticks while the element is on screen. With reduced motion it stays on
 * the last step, which every illustration treats as its finished picture.
 *
 * `round` counts the loops, for illustrations that show a different example
 * each time. It moves on one step after the wrap, so step 0 can hide the old
 * example before the new one's content is swapped in.
 */
export function useLoop<T extends Element>(steps: number, ms: number) {
  const ref = useRef<T>(null)
  const [tick, setTick] = useState(() => (still() ? steps - 1 : 0))

  useEffect(() => {
    const el = ref.current
    if (!el || still()) return
    let timer: number | undefined
    const io = new IntersectionObserver(([entry]) => {
      clearInterval(timer)
      if (entry.isIntersecting) timer = window.setInterval(() => setTick((t) => t + 1), ms)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      clearInterval(timer)
    }
  }, [ms])

  const step = tick % steps
  const round = Math.floor(Math.max(tick - 1, 0) / steps)
  return [ref, step, round] as const
}
