import type { ChangeEvent } from 'react'

/** A radio button drawn as a card. */
export function Choice({ name, value, checked, onChange, label, details }: {
  name: string
  value: string
  checked: boolean
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  label: string
  details: string[]
}) {
  return (
    <label className="choice">
      <input className="sr-only" type="radio" name={name} value={value} checked={checked} onChange={onChange} />
      <span className="choice-dot" />
      <span className="choice-info">
        <strong>{label}</strong>
        {details.map((d) => <span key={d}>{d}</span>)}
      </span>
    </label>
  )
}
