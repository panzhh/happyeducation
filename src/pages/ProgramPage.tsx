import { useParams } from 'react-router'
import { Art } from '../components/Art'
import { CallToAction } from '../components/CallToAction'
import { CourseList } from '../components/CourseList'
import { ProgramCards } from '../components/ProgramCards'
import { Sample } from '../components/Sample'
import { coursesFor } from '../data/courses'
import { instructors } from '../data/instructors'
import { getProgram, programs } from '../data/programs'
import { NotFound } from './NotFound'

export function ProgramPage() {
  const program = getProgram(useParams().slug)
  if (!program) return <NotFound />
  const contact = `/contact?program=${program.slug}`

  return (
    <>
      <title>{`${program.name} | HappyEducation`}</title>
      <section className="class-band" id="classes" data-subject={program.slug}>
        <div className="wrap">
          <h1 className="brand-title">{program.brand} <Art slug={program.slug} /></h1>
          <CourseList courses={coursesFor(program.slug)} />
        </div>
      </section>

      {instructors.filter((i) => i.program === program.slug).map((i) => (
        <section className="wrap instructor" key={i.name} data-subject={program.slug}>
          <img src={i.photo} alt={i.name} width={720} height={720} loading="lazy" />
          <div>
            <p className="label">{i.role}</p>
            <h2>Meet {i.name}</h2>
            {i.bio.map((text) => <p key={text}>{text}</p>)}
          </div>
        </section>
      ))}

      <section className="section wrap try">
        <div>
          <p className="label">Try one</p>
          <h2>A question to work on together.</h2>
          <p className="muted">Take a guess first, then open the hint.</p>
        </div>
        <Sample key={program.slug} program={program} />
      </section>

      <section className="section wrap">
        <h2>Other programs.</h2>
        <ProgramCards programs={programs.filter((p) => p !== program)} />
      </section>

      <CallToAction title={`Is ${program.name} a good fit?`} text="Tell us what your student is working on now, and we’ll suggest a class." to={contact} />
    </>
  )
}
