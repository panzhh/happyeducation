import { useState } from 'react'
import { CallToAction } from '../components/CallToAction'
import { GradeFinder } from '../components/GradeFinder'
import { ProgramCards } from '../components/ProgramCards'
import { Sample } from '../components/Sample'
import { Schedule } from '../components/Schedule'
import { getProgram, programs, type Slug } from '../data/programs'

const questions = [
  { q: 'Which program should we start with?', a: 'Start with the subject your student needs most, or the one they are most excited about. If you’re not sure, tell us a little about them and we’ll suggest a starting point.' },
  { q: 'Can my student take more than one program?', a: 'Yes. The subjects support each other: reading helps with research, and math helps with programming. Choose as many as you like on the contact form.' },
  { q: 'What if my student is ahead or behind in school?', a: 'Grade levels are a guide. A student can be in one level for math and another for reading.' },
  { q: 'Does my student need coding experience?', a: 'Advanced Python is for students who already know some Python. If your student is new to coding, tell us and we’ll suggest where to begin.' },
  { q: 'Which grades is the research class for?', a: 'Applied AI and Research is for grades 9–10.' },
]

export function Home() {
  const [subject, setSubject] = useState<Slug>('math')
  const sample = getProgram(subject)!

  return (
    <>
      <title>HappyEducation | Saturday reading, math, programming and research classes</title>
      <section className="page-head wrap">
        <p className="label">Grades 1–6 and 8–10</p>
        <h1>Saturday classes for <span className="mark">curious kids.</span></h1>
        <p className="lede">Reading, math, programming and research. Students in grades 3–6 can take both Language Arts and Math Enhancement in one morning.</p>
      </section>
      <Schedule />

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
