import { useState } from 'react'
import { Link } from 'react-router'
import { gradeName, programs } from '../data/programs'

export function GradeFinder() {
  const [grade, setGrade] = useState(4)

  return (
    <section className="finder" id="grades">
      <div className="wrap">
        <p className="label">Find a level</p>
        <h2>What grade is your student in?</h2>
        <fieldset className="grades">
          <legend className="sr-only">Grade</legend>
          {Array.from({ length: 13 }, (_, g) => (
            <label key={g}>
              <input type="radio" name="grade" checked={grade === g} onChange={() => setGrade(g)} aria-label={gradeName(g)} />
              <span aria-hidden="true">{g === 0 ? 'K' : g}</span>
            </label>
          ))}
        </fieldset>
        <ul className="finder-list" aria-live="polite">
          {programs.map((p) => {
            const level = p.levels.find((l) => grade >= l.from && grade <= l.to)
            return (
              <li key={p.slug}>
                <h3><span aria-hidden="true">{p.icon}</span> <Link to={`/programs/${p.slug}`}>{p.name}</Link></h3>
                {level ? (
                  <div>
                    <p className="finder-title">{level.title}</p>
                    <p>{level.text}</p>
                  </div>
                ) : (
                  <p>Begins in grade {p.levels[0].from}. Reading and math build the skills it needs.</p>
                )}
              </li>
            )
          })}
        </ul>
        <div className="finder-foot">
          <Link className="btn" to={`/contact?grade=${grade}`}>Ask about {grade === 0 ? 'kindergarten' : `grade ${grade}`} →</Link>
          <p>Working ahead or catching up? Grades are a guide, and your student can start at a different level.</p>
        </div>
      </div>
    </section>
  )
}
