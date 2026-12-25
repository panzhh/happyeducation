import { useState } from 'react'
import { Link } from 'react-router'
import { Art } from '../components/Art'
import { CallToAction } from '../components/CallToAction'
import { GradeFinder } from '../components/GradeFinder'
import { ProgramCards } from '../components/ProgramCards'
import { Sample } from '../components/Sample'
import { getProgram, programs, type Slug } from '../data/programs'

const questions = [
  { q: 'Which program should we start with?', a: 'Start with the subject your student needs most, or the one they are most excited about. If you’re not sure, tell us a little about them and we’ll suggest a starting point.' },
  { q: 'Can my student take more than one program?', a: 'Yes. The subjects support each other: reading helps with research, and math helps with programming. Choose as many as you like on the contact form.' },
  { q: 'What if my student is ahead or behind in school?', a: 'Grade levels are a guide. A student can be in one level for math and another for reading.' },
  { q: 'Does my student need coding experience?', a: 'No. Younger beginners start with blocks, and older beginners can start directly in Python.' },
  { q: 'When can students join the research program?', a: 'Research begins in grade 6. Before that, reading and math build the skills it depends on.' },
]

export function Home() {
  const [subject, setSubject] = useState<Slug>('math')
  const sample = getProgram(subject)!

  return (
    <>
      <title>HappyEducation | K–12 math, reading, programming and research</title>
      <section className="hero wrap">
        <div>
          <p className="label">Kindergarten through grade 12</p>
          <h1>Four subjects to help a curious kid <span className="mark">go further.</span></h1>
          <p className="lede">Programs in math, reading, programming and research that meet students at their level and grow with them.</p>
          <div className="actions">
            <Link className="btn" to="/contact">Get started →</Link>
            <a className="btn-ghost" href="#programs">See programs ↓</a>
          </div>
        </div>
        <div className="window">
          {programs.map((p) => (
            <Link key={p.slug} to={`/programs/${p.slug}`} data-subject={p.slug}>
              <Art slug={p.slug} />
              <span>{p.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="strip">
        <ul className="wrap">
          <li>Every grade, K through 12</li>
          <li>Placed by level, not just by age</li>
          <li>Understanding before speed</li>
        </ul>
      </div>

      <section className="section wrap" id="programs">
        <p className="label">Programs</p>
        <h2>Pick a subject.</h2>
        <ProgramCards programs={programs} />
      </section>

      <GradeFinder />

      <section className="section wrap try">
        <div>
          <p className="label">Try one</p>
          <h2>The kind of question we like.</h2>
          <p className="muted">Work through it together. The interesting part is explaining how you got there.</p>
          <fieldset className="subjects">
            <legend className="sr-only">Subject</legend>
            {programs.map((p) => (
              <label key={p.slug}>
                <input type="radio" name="subject" checked={subject === p.slug} onChange={() => setSubject(p.slug)} />
                <span>{p.name}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <Sample key={subject} program={sample} />
      </section>

      <section className="section wrap faq" id="questions">
        <div>
          <p className="label">A few things to know</p>
          <h2>Questions parents ask.</h2>
        </div>
        <div>
          {questions.map(({ q, a }, i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <CallToAction title="Tell us about your student." text="Share their grade and what they’re working on, and we’ll suggest where to begin." />
    </>
  )
}
