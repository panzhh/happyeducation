import { Link } from 'react-router'
import { CallToAction } from '../components/CallToAction'
import { schedule } from '../data/courses'
import { getProgram } from '../data/programs'

export function Courses() {
  return (
    <>
      <title>Courses | HappyEducation</title>
      <section className="page-head wrap">
        <p className="label">Course schedule</p>
        <h1>Saturday <span className="mark">classes.</span></h1>
        <p className="lede">Students in grades 3–6 can take both Language Arts and Math Enhancement in one morning.</p>
      </section>
      <div className="wrap schedule">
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
      <CallToAction title="Not sure which class fits?" text="Tell us your student’s grade and what they’re working on, and we’ll suggest one." />
    </>
  )
}
