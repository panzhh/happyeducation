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
  { q: 'Does my student need coding experience?', a: 'Not for Python Beginner, Introduction to Python or Introduction to Java. The advanced classes and Applied AI and Research expect some coding experience, which is listed with each class.' },
  { q: 'Which grades are the research classes for?', a: 'The science fair projects are for grades 9–11, and Applied AI and Research is for grades 10–11.' },
]

export function Home() {
  const [subject, setSubject] = useState<Slug>('math')
  const sample = getProgram(subject)!

  return (
    <>
      <title>HappyEducation | Weekend reading, math, programming and research classes</title>
      <section className="page-head wrap">
        <p className="label">Spring 2027 · Grades 1–11</p>
        <h1>Weekend classes for <span className="mark">curious kids.</span></h1>
        <p className="lede">Reading, math, programming and research, starting January 23, 2027. Students in grades 1–6 can take both language arts and math in one morning.</p>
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
