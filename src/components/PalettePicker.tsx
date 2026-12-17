import { useEffect, useState } from 'react'

const palettes = [
  ['light', 'Light and orange', '#111114', '#ff5c1f'],
  ['forest', 'Forest and lime', '#124232', '#d3f26a'],
  ['pink', 'Pink and wine', '#ff9dbd', '#3d0717'],
  ['yellow', 'Yellow and black', '#ffd400', '#0c0c0c'],
] as const

/** Only shown in the preview build, for choosing the final colours. */
export default function PalettePicker() {
  const [active, setActive] = useState<string>('light')
  useEffect(() => {
    document.documentElement.dataset.palette = active
  }, [active])

  return (
    <div className="picker" role="group" aria-label="Colour theme">
      <span>{palettes.find(([id]) => id === active)![1]}</span>
      {palettes.map(([id, name, a, b]) => (
        <button
          key={id}
          title={name}
          aria-label={name}
          aria-pressed={id === active}
          onClick={() => setActive(id)}
          style={{ background: `linear-gradient(135deg, ${a} 50%, ${b} 50%)` }}
        />
      ))}
    </div>
  )
}
