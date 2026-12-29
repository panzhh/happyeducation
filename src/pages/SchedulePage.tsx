import { useState } from 'react'
import { Link } from 'react-router'
import { courses, slotsFor, type Course } from '../data/courses'
import { navPrograms } from '../data/programs'
import { detail, money, putLine, removeLine, totalOf, useOrder } from '../order'

const fixed = courses.filter((c) => slotsFor(c).length === 1)
const flexible = courses.filter((c) => slotsFor(c).length > 1)
// Classes with one set time, grouped by that time and in the order of the day.
const times = detail(fixed.map((c) => ({ id: c.id, slot: slotsFor(c)[0].id, format: 'In-person' })))
  .reduce<{ slot: string; label: string; courses: Course[] }[]>((groups, { slot, course }) => {
    const group = groups.find((g) => g.slot === slot.id)
    if (group) group.courses.push(course)
    else groups.push({ slot: slot.id, label: `${slot.label} · ${slot.time}`, courses: [course] })
    return groups
  }, [])

export function SchedulePage() {
  const [grade, setGrade] = useState('')
  const [subject, setSubject] = useState('')
  const items = detail(useOrder())

  const fits = (c: Course) => (!grade || (c.grades[0] <= Number(grade) && Number(grade) <= c.grades[1])) && (!subject || c.program === subject)
  const groups = [
    ...times,
    { slot: 'flexible', label: 'Afternoons · choose your time', courses: flexible },
  ].map((g) => ({ ...g, courses: g.courses.filter(fits) })).filter((g) => g.courses.length)

  return (
    <div className="week">
      <title>Class schedule | HappyEducation</title>
      <div className="wrap">
        <h1>Class schedule</h1>
        <p className="lede">Spring 2027. Choose the classes you want, then submit one enrollment for all of them.</p>
        <div className="week-filters">
          <label>Grade
            <select value={grade} onChange={(e) => setGrade(e.target.value)}>
              <option value="">All grades</option>
              {Array.from({ length: 11 }, (_, i) => <option key={i} value={i + 1}>Grade {i + 1}</option>)}
            </select>
          </label>
          <label>Subject
            <select value={subject} onChange={(e) => setSubject(e.target.value)}>
              <option value="">All subjects</option>
              {navPrograms.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
            </select>
          </label>
        </div>
        {groups.map((g) => (
          <section key={g.slot}>
            <h2>{g.label}</h2>
            <ul>{g.courses.map((c) => <Row key={c.id} course={c} />)}</ul>
          </section>
        ))}
        {!groups.length && (
          <p className="week-none" role="status">No classes match that grade and subject. <button type="button" onClick={() => { setGrade(''); setSubject('') }}>Show all classes</button></p>
        )}
      </div>
      {items.length > 0 && (
        <div className="week-bar">
          <p role="status">{items.length} {items.length === 1 ? 'class' : 'classes'} · {money(totalOf(items))}</p>
          <Link to="/enrollment" className="btn">Review enrollment →</Link>
        </div>
      )}
    </div>
  )
}

function Row({ course: c }: { course: Course }) {
  const order = useOrder()
  const slots = slotsFor(c)
  const line = order.find((l) => l.id === c.id)
  const [picked, setPicked] = useState('')
  const others = order.filter((l) => l.id !== c.id)
  const clashAt = (slot: string) => detail([...others, { id: c.id, slot, format: 'In-person' }]).find((i) => i.course === c)?.clash
  // Until a time is picked, offer the first one that fits the order.
  const slot = line?.slot ?? (picked || (slots.find((s) => !clashAt(s.id)) ?? slots[0]).id)
  const clash = clashAt(slot)

  return (
    <li data-subject={c.program} className={line && 'added'}>
      <span className="week-icon" aria-hidden="true">{c.icon}</span>
      <div className="week-info">
        <h3><Link to={`/enroll/${c.id}`}>{c.name}</Link></h3>
        <p>Grades {c.grades.join('–')} · {slots[0].dates}</p>
        <p>{c.onlinePrice ? `In-person ${c.price} · Online ${c.onlinePrice}` : c.price}</p>
        {clash && <p className="week-clash">Overlaps with {clash} in your enrollment</p>}
      </div>
      <div className="week-actions">
        {slots.length > 1 && (
          <select aria-label={`Time for ${c.name}`} value={slot} onChange={(e) => (line ? putLine({ ...line, slot: e.target.value }) : setPicked(e.target.value))}>
            {slots.map((s) => <option key={s.id} value={s.id}>{s.label.slice(0, 3)} {s.time}</option>)}
          </select>
        )}
        <button
          type="button"
          aria-pressed={!!line}
          aria-label={`${line ? 'Selected:' : 'Enroll in'} ${c.name}`}
          onClick={() => {
            if (!line) return putLine({ id: c.id, slot, format: 'In-person' })
            setPicked(line.slot)
            removeLine(c.id)
          }}
        >
          {line ? '✓ Selected' : 'Enroll'}
        </button>
      </div>
    </li>
  )
}
