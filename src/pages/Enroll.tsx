import { useState, type CSSProperties, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Choice } from '../components/Choice'
import { courses, slotsFor, type Course } from '../data/courses'
import { priceOf, putLine, useOrder, type Format } from '../order'

// Same look as the enrollment page on happyprogramming.net. The class goes into
// the order; student details and payment are on the enrollment page.
export function Enroll() {
  const { id } = useParams()
  const course = courses.find((c) => c.id === id)

  if (!course) {
    return (
      <div className="enroll enroll-missing">
        <title>Course not found | HappyEducation</title>
        <h1>Course not found.</h1>
        <Link to="/" className="enroll-back">← Back to courses</Link>
      </div>
    )
  }
  return <EnrollForm key={course.id} course={course} />
}

function EnrollForm({ course: c }: { course: Course }) {
  const slots = slotsFor(c)
  const saved = useOrder().find((l) => l.id === c.id)
  const [format, setFormat] = useState<Format>(saved?.format ?? 'In-person')
  // A class with a single time needs no choosing.
  const [slot, setSlot] = useState(saved?.slot ?? (slots.length === 1 ? slots[0].id : ''))
  const [error, setError] = useState(false)
  const navigate = useNavigate()

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!slot) {
      setError(true)
      e.currentTarget.querySelector<HTMLElement>('[name="slot"]')?.focus()
      return
    }
    putLine({ id: c.id, slot, format })
    navigate('/enrollment')
  }

  return (
    <div className="enroll" style={{ '--line': `linear-gradient(90deg, ${c.accent.join(', ')})` } as CSSProperties}>
      <title>{`Enroll in ${c.name} | HappyEducation`}</title>
      <form className="enroll-form" onSubmit={submit} noValidate>
        <Link to="/" className="enroll-back">← All courses</Link>
        <div className="enroll-course">
          <div className="enroll-top">
            <span className="enroll-icon" aria-hidden="true">{c.icon}</span>
            <span className={`course-badge ${c.level.toLowerCase()}`}>{c.level}</span>
          </div>
          <h1>{c.name}</h1>
          <p>{c.text}</p>
          {slots.length === 1 && <p className="enroll-time">{slots[0].label} · {slots[0].time}<br />{slots[0].dates}</p>}
          {c.note && <p className="enroll-note">⚠️ {c.note}</p>}
          <p className="enroll-price">{c.onlinePrice ? `In-person ${c.price} · Online ${c.onlinePrice}` : c.price}</p>
        </div>

        {c.onlinePrice && (
          <fieldset>
            <legend>Class format</legend>
            <div className="choices">
              <Choice name="format" value="In-person" checked={format === 'In-person'} onChange={() => setFormat('In-person')} label="In-person" details={[`McLean, VA · ${c.price}`]} />
              <Choice name="format" value="Online" checked={format === 'Online'} onChange={() => setFormat('Online')} label="Online" details={[`Live on Zoom · ${c.onlinePrice}`]} />
            </div>
          </fieldset>
        )}

        {slots.length > 1 && (
          <fieldset>
            <legend>Choose a time slot</legend>
            <div className="choices">
              {slots.map((s) => (
                <Choice key={s.id} name="slot" value={s.id} checked={slot === s.id} onChange={() => { setSlot(s.id); setError(false) }} label={s.label} details={[s.time, s.dates]} />
              ))}
              {error && <p className="enroll-error" role="alert">Please select a time slot</p>}
            </div>
          </fieldset>
        )}

        <button className="enroll-confirm">{saved ? 'Update' : 'Enroll'} · {priceOf(c, format)}</button>
      </form>
    </div>
  )
}
