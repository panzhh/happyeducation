import { CallToAction } from '../components/CallToAction'

const beliefs = [
  { title: 'Start where the student is', text: 'A grade is a rough guess. We look at what a student can already do and begin from there, in each subject.' },
  { title: 'Ask for the reasoning', text: 'A right answer is a good start. Explaining it, in words or a drawing or code, is how we know it will last.' },
  { title: 'Make something with it', text: 'An essay, a game, a proof, a poster. Finished work gives students a reason to care about getting it right.' },
  { title: 'Let subjects overlap', text: 'A research project needs reading, math and often a little code. We treat that as the point of learning all four.' },
]

export function About() {
  return (
    <>
      <title>About | HappyEducation</title>
      <section className="page-head wrap">
        <p className="label">About</p>
        <h1>We want students to leave with <span className="mark">better questions.</span></h1>
        <p className="lede">HappyEducation teaches math, reading, programming and research to students from kindergarten through grade 12. Here is how we think about it.</p>
      </section>
      <section className="wrap beliefs">
        {beliefs.map((b) => (
          <div key={b.title}>
            <h2>{b.title}</h2>
            <p>{b.text}</p>
          </div>
        ))}
      </section>
      <CallToAction title="Come learn with us." text="Tell us about your student and what they’d like to work on." />
    </>
  )
}
