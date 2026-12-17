import { useCallback, useEffect, useRef, useState } from 'react'

export type Step = { who: 'Alert' | 'Agent' | 'Resolved'; text: string }

const script: { at: number; step: Step; heat?: number }[] = [
  { at: 1300, step: { who: 'Alert', text: 'checkout-api is slow. p95 latency went above 800\u00a0ms.' } },
  { at: 3100, step: { who: 'Agent', text: 'Reading traces. The slow requests are all waiting on one database query.' } },
  { at: 5200, step: { who: 'Agent', text: 'Checking recent deploys. The last one dropped an index that query needs.' } },
  { at: 7200, step: { who: 'Agent', text: 'Suggested fix: restore the index. Applying it.' }, heat: 0 },
  { at: 9400, step: { who: 'Resolved', text: 'Latency is back to normal.' } },
]

/** Plays a scripted incident. `heat` drives the heatmap: 0 is healthy, 1 is on fire. */
export function useIncident() {
  const [steps, setSteps] = useState<Step[]>([])
  const [running, setRunning] = useState(false)
  const [onFire, setOnFire] = useState(false)
  const heat = useRef(0)
  const timers = useRef<number[]>([])

  const start = useCallback(() => {
    timers.current.forEach(clearTimeout)
    setSteps([])
    setRunning(true)
    setOnFire(true)
    heat.current = 1
    timers.current = script.map(({ at, step, heat: h }, i) =>
      window.setTimeout(() => {
        if (h !== undefined) {
          heat.current = h
          setOnFire(h > 0)
        }
        setSteps((s) => [...s, step])
        if (i === script.length - 1) setRunning(false)
      }, at),
    )
  }, [])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  return { steps, running, onFire, heat, start }
}
