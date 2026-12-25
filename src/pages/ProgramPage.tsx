import { Link, useParams } from 'react-router'
import { Art } from '../components/Art'
import { CallToAction } from '../components/CallToAction'
import { ProgramCards } from '../components/ProgramCards'
import { Sample } from '../components/Sample'
import { getProgram, programs } from '../data/programs'
import { NotFound } from './NotFound'

export function ProgramPage() {
  const program = getProgram(useParams().slug)
  if (!program) return <NotFound />
  const contact = `/contact?program=${program.slug}`

  return (
    <>
      <title>{`${program.name} | HappyEducation`}</title>
      <section className="hero wrap">
        <div>
          <p className="label">{program.brand} · {program.grades}</p>
          <h1>{program.headline[0]} <span className="mark">{program.headline[1]}.</span></h1>
          <p className="lede">{program.intro}</p>
          <div className="actions">
            <Link className="btn" to={contact}>Ask about {program.name} →</Link>
            <a className="btn-ghost" href="#levels">See classes ↓</a>
          </div>
        </div>
        <div className="frame"><Art slug={program.slug} /></div>
      </section>

      <section className="section wrap" id="levels">
        <h2>Classes and what students learn.</h2>
        <ol className="levels" data-subject={program.slug}>
          {program.levels.map((l) => (
            <li key={l.grades + l.title}>
              <p className="level-grades"><span className="sr-only">Grades </span>{l.grades}</p>
              <div>
                <h3>{l.title}</h3>
                <p>{l.text}</p>
              </div>
              <ul className="tags">{l.skills.map((s) => <li key={s}>{s}</li>)}</ul>
            </li>
          ))}
        </ol>
      </section>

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

      <CallToAction title={`Is ${program.name} a good fit?`} text="Tell us what your student is working on now, and we’ll suggest a level." to={contact} />
    </>
  )
}
