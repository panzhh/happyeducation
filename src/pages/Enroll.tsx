import { useState, type ChangeEvent, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { courses, slotsFor, type Course } from '../data/courses'
import { enrollment, payments, site } from '../data/site'

const grades = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th']

const blank = {
  format: 'In-person', slot: '',
  studentFirstName: '', studentLastName: '', studentGrade: '',
  parentName: '', parentEmail: '', parentPhone: '',
  payment: '',
}
type Values = typeof blank
type Errors = Partial<Values>

function check(v: Values): Errors {
  const errors: Errors = {}
  if (!v.slot) errors.slot = 'Please select a time slot'
  for (const key of ['studentFirstName', 'studentLastName', 'studentGrade', 'parentName', 'parentEmail', 'parentPhone'] as const) {
    if (!v[key].trim()) errors[key] = 'Required'
  }
  if (!errors.parentEmail && !/\S+@\S+\.\S+/.test(v.parentEmail)) errors.parentEmail = 'Invalid email'
  if (!v.payment) errors.payment = 'Please select a payment method'
  return errors
}

// Same flow, wording and email service as the enrollment page on happyprogramming.net.
export function Enroll() {
  const { id } = useParams()
  const course = courses.find((c) => c.id === id)

  if (!course) {
    return (
      <div className="enroll enroll-missing">
        <title>Course not found | HappyEducation</title>
        <h1>Course not found.</h1>
        <Link to="/" className="enroll-back">← Back to courses</Link>
      </div>
    )
  }
  return <EnrollForm key={course.id} course={course} />
}

function EnrollForm({ course: c }: { course: Course }) {
  const [values, setValues] = useState(blank)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'editing' | 'sending' | 'failed' | 'sent'>('editing')

  const slots = slotsFor(c)
  const slot = slots.find((s) => s.id === values.slot)
  const payment = payments.find((p) => p.label === values.payment)
  const price = c.onlinePrice && values.format === 'Online' ? c.onlinePrice : c.price
  const accent = { '--line': `linear-gradient(90deg, ${c.accent.join(', ')})` } as CSSProperties

  const change = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((v) => ({ ...v, [name]: undefined }))
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const found = check(values)
    setErrors(found)
    const first = Object.keys(blank).find((key) => found[key as keyof Values])
    if (first || !slot || !payment) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: enrollment.service,
          template_id: enrollment.template,
          user_id: enrollment.publicKey,
          template_params: {
            student_name: `${values.studentFirstName} ${values.studentLastName}`,
            student_grade: values.studentGrade,
            parent_name: values.parentName,
            parent_email: values.parentEmail,
            parent_phone: values.parentPhone,
            course_title: c.name,
            course_price: price,
            class_format: values.format,
            slot_label: slot.label,
            slot_time: slot.time,
            slot_dates: slot.dates,
            payment_method: payment.label,
            payment_detail: payment.detail,
            name: values.parentName,
            email: values.parentEmail,
          },
        }),
      })
      if (!res.ok) throw new Error(await res.text())
      setStatus('sent')
      window.scrollTo({ top: 0, behavior: 'instant' })
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent' && slot) {
    return (
      <div className="enroll" style={accent}>
        <title>You’re enrolled | HappyEducation</title>
        <div className="enroll-done" role="status">
          <div className="enroll-emoji" aria-hidden="true">🎉</div>
          <h1>You're enrolled!</h1>
          <p>{c.icon} {c.name}</p>
          <div className="enroll-summary">
            <span>{slot.label}</span>
            <span>{slot.time}</span>
            <span>{slot.dates}</span>
            {c.onlinePrice && <span>Format: {values.format} · {price}</span>}
            <span>Payment: {values.payment}</span>
          </div>
          <p className="enroll-sent-to">We'll send confirmation details to <strong>{values.parentEmail}</strong>.</p>
          <Link to="/" className="enroll-home">← Back to all courses</Link>
        </div>
      </div>
    )
  }

  const input = (name: keyof Values, label: string, placeholder: string, type = 'text', autoComplete = 'off') => (
    <Field name={name} label={label} error={errors[name]}>
      <input id={name} name={name} type={type} value={values[name]} onChange={change} placeholder={placeholder} autoComplete={autoComplete} aria-invalid={!!errors[name]} aria-describedby={errors[name] && `${name}-error`} />
    </Field>
  )

  const choice = (name: keyof Values, value: string, label: string, ...details: string[]) => (
    <label className="choice" key={value}>
      <input className="sr-only" type="radio" name={name} value={value} checked={values[name] === value} onChange={change} />
      <span className="choice-dot" />
      <span className="choice-info">
        <strong>{label}</strong>
        {details.map((d) => <span key={d}>{d}</span>)}
      </span>
    </label>
  )

  return (
    <div className="enroll" style={accent}>
      <title>{`Enroll in ${c.name} | HappyEducation`}</title>
      <form className="enroll-form" onSubmit={submit} noValidate>
        <Link to="/" className="enroll-back">← All courses</Link>
        <div className="enroll-course">
          <div className="enroll-top">
            <span className="enroll-icon" aria-hidden="true">{c.icon}</span>
            <span className={`course-badge ${c.level.toLowerCase()}`}>{c.level}</span>
          </div>
          <h1>{c.name}</h1>
          <p>{c.text}</p>
          {c.note && <p className="enroll-note">⚠️ {c.note}</p>}
          <p className="enroll-price">{c.onlinePrice ? `In-person ${c.price} · Online ${c.onlinePrice}` : c.price}</p>
        </div>

        {c.onlinePrice && (
          <fieldset>
            <legend>Class format</legend>
            <div className="choices">
              {choice('format', 'In-person', 'In-person', `McLean, VA · ${c.price}`)}
              {choice('format', 'Online', 'Online', `Live on Zoom · ${c.onlinePrice}`)}
            </div>
          </fieldset>
        )}

        <fieldset>
          <legend>Choose a time slot</legend>
          <div className="choices">
            {slots.map((s) => choice('slot', s.id, s.label, s.time, s.dates))}
            {errors.slot && <p className="enroll-error" role="alert">{errors.slot}</p>}
          </div>
        </fieldset>

        <fieldset>
          <legend>Student info</legend>
          <div className="enroll-box">
            <div className="enroll-row">
              {input('studentFirstName', 'First name', 'Jane')}
              {input('studentLastName', 'Last name', 'Smith')}
            </div>
            <Field name="studentGrade" label="Grade" error={errors.studentGrade}>
              <select id="studentGrade" name="studentGrade" value={values.studentGrade} onChange={change} aria-invalid={!!errors.studentGrade} aria-describedby={errors.studentGrade && 'studentGrade-error'}>
                <option value="">Select grade</option>
                {grades.map((g) => <option key={g}>{g}</option>)}
              </select>
            </Field>
          </div>
        </fieldset>

        <fieldset>
          <legend>Parent / guardian info</legend>
          <div className="enroll-box">
            {input('parentName', 'Full name', 'John Smith', 'text', 'name')}
            <div className="enroll-row">
              {input('parentEmail', 'Email', 'john@email.com', 'email', 'email')}
              {input('parentPhone', 'Phone number', '(555) 000-0000', 'tel', 'tel')}
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend>Payment method</legend>
          <div className="enroll-box">
            {payments.map((p) => choice('payment', p.label, p.label, p.detail))}
            {errors.payment && <p className="enroll-error" role="alert">{errors.payment}</p>}
          </div>
        </fieldset>

        {status === 'failed' && (
          <p className="enroll-error" role="alert">Something went wrong. Please try again, or email us at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        )}
        <button className="enroll-confirm" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : `Confirm Enrollment · ${price}`}
        </button>
      </form>
    </div>
  )
}

function Field({ name, label, error, children }: { name: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className="enroll-field">
      <label htmlFor={name}>{label}</label>
      {children}
      {error && <p className="enroll-error" id={`${name}-error`}>{error}</p>}
    </div>
  )
}
