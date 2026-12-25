import { coursesFor } from '../data/courses'
import { navPrograms } from '../data/programs'
import { Art } from './Art'
import { CourseList } from './CourseList'
import { Intro } from './Intro'

export function Schedule() {
  return (
    <div className="schedule">
      <div className="wrap">
        <Intro />
        <nav className="jump" id="courses" aria-label="Course categories">
          {navPrograms.map((p) => (
            <a key={p.slug} href={`#${p.slug}-courses`} data-subject={p.slug}>{p.icon} {p.name} ({coursesFor(p.slug).length})</a>
          ))}
        </nav>
        {navPrograms.map((p) => (
          <section key={p.slug} id={`${p.slug}-courses`} data-subject={p.slug}>
            <h2 className="brand-title">{p.brand} <Art slug={p.slug} /></h2>
            <CourseList courses={coursesFor(p.slug)} />
          </section>
        ))}
      </div>
    </div>
  )
}
