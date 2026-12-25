import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { describeCourse } from '../data/courses'
import { grades, programs } from '../data/programs'
import { site } from '../data/site'

export function Contact() {
  const [params] = useSearchParams()
  const [message, setMessage] = useState('')

  // There is no server behind the site, so the form writes an email for the
  // visitor to send, and shows the text in case no mail app opens.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const chosen = data.getAll('program').join(', ') || 'Not sure yet'
    const body = [
      `Parent or guardian: ${data.get('name')}`,
      `Student grade: ${data.get('grade')}`,
      `Programs: ${chosen}`,
      '',
      String(data.get('about')),
    ].join('\n').trim()
    setMessage(body)
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Program inquiry')}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
  }

  const gradeParam = params.get('grade')
  const defaultGrade = grades.some((g) => String(g) === gradeParam) ? `Grade ${gradeParam}` : ''

  const course = describeCourse(params.get('course'))

  return (
    <>
      <title>Get started | HappyEducation</title>
      <section className="wrap contact">
        <div>
          <p className="label">Get started</p>
          <h1>Tell us about <span className="mark">your student.</span></h1>
          <p className="lede">A few details help us suggest a program and a level.</p>
          <p className="muted">Prefer to write directly? <a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
        <form onSubmit={submit}>
          <label className="field">
            Your name
            <input name="name" autoComplete="name" required />
          </label>
          <label className="field">
            Student’s grade
            <select name="grade" defaultValue={defaultGrade} required>
              <option value="" disabled>Choose a grade</option>
              {grades.map((g) => <option key={g}>{`Grade ${g}`}</option>)}
              <option>Another grade</option>
            </select>
          </label>
          <fieldset className="subjects">
            <legend>Programs you’re interested in</legend>
            {programs.map((p) => (
              <label key={p.slug}>
                <input type="checkbox" name="program" value={p.name} defaultChecked={params.get('program') === p.slug} />
                <span>{p.name}</span>
              </label>
            ))}
          </fieldset>
          <label className="field">
            What are they working on? <small>Optional</small>
            <textarea name="about" rows={5} defaultValue={course && `We’re interested in ${course}.\n`} />
          </label>
          <button className="btn">Write the email →</button>
          <p className="form-note">This opens a draft in your email app. Nothing is sent until you send it.</p>
          <div role="status">
            {message && (
              <div className="draft">
                <p>If your email app didn’t open, copy this and send it to <strong>{site.email}</strong>.</p>
                <pre>{message}</pre>
              </div>
            )}
          </div>
        </form>
      </section>
    </>
  )
}
