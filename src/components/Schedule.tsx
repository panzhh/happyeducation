import { Link } from 'react-router'
import { schedule } from '../data/courses'
import { getProgram } from '../data/programs'

export function Schedule() {
  return (
    <div className="wrap schedule" id="courses">
      {schedule.map((slot) => (
        <section key={slot.day + slot.time}>
          <h2><span>{slot.day}</span> {slot.time}</h2>
          <ul>
            {slot.courses.map((c) => (
              <li key={c.id} data-subject={c.program}>
                <span className="icon" aria-hidden="true">{getProgram(c.program)!.icon}</span>
                <div>
                  <h3>{c.name}</h3>
                  <p className="label">{c.grades}</p>
                </div>
                <Link className="more" to={`/contact?program=${c.program}&course=${c.id}`} aria-label={`Ask about ${c.name}, ${c.grades}`}>Ask about this class →</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
