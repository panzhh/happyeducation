import { useState } from 'react'
import { Link } from 'react-router'
import { grades, programs } from '../data/programs'

export function GradeFinder() {
  const [grade, setGrade] = useState(4)

  const hasClass = programs.some((p) => p.levels.some((l) => grade >= l.from && grade <= l.to))

  return (
    <section className="finder" id="grades">
      <div className="wrap">
        <p className="label">Find a level</p>
        <h2>What grade is your student in?</h2>
        <fieldset className="grades">
          <legend className="sr-only">Grade</legend>
          {grades.map((g) => (
            <label key={g}>
              <input type="radio" name="grade" checked={grade === g} onChange={() => setGrade(g)} aria-label={`Grade ${g}`} />
              <span aria-hidden="true">{g}</span>
            </label>
          ))}
        </fieldset>
        <ul className="finder-list" aria-live="polite">
          {programs.map((p) => {
            const levels = p.levels.filter((l) => grade >= l.from && grade <= l.to)
            return (
              <li key={p.slug}>
                <h3><span aria-hidden="true">{p.icon}</span> <Link to={`/programs/${p.slug}`}>{p.name}</Link></h3>
                <div>
                  {levels.map((l) => (
                    <div key={l.title}>
                      <p className="finder-title">{l.title}</p>
                      <p>{l.text}</p>
                    </div>
                  ))}
                  {levels.length === 0 && <p>Classes are for {p.grades.toLowerCase()}.</p>}
                </div>
              </li>
            )
          })}
        </ul>
        <div className="finder-foot">
          <Link className="btn" to={`/contact?grade=${grade}`}>Ask about grade {grade} →</Link>
          <p>{hasClass ? 'Working ahead or catching up?' : `There’s no grade ${grade} class on the schedule right now.`} Grades are a guide, and your student can start at a different level.</p>
        </div>
      </div>
    </section>
  )
}
