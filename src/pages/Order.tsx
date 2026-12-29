import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Choice } from '../components/Choice'
import { slotsFor } from '../data/courses'
import { enrollment, payments, site } from '../data/site'
import { detail, finishOrder, lastOrder, money, newOrderNumber, putLine, removeLine, totalOf, useOrder, type Format, type Item, type PlacedOrder } from '../order'

const grades = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th']

const blank = {
  studentFirstName: '', studentLastName: '', studentGrade: '',
  parentName: '', parentEmail: '', parentPhone: '',
  payment: 'Zelle',
}
type Values = typeof blank
type Errors = Partial<Values>

function check(v: Values): Errors {
  const errors: Errors = {}
  for (const key of ['studentFirstName', 'studentLastName', 'studentGrade', 'parentName', 'parentEmail', 'parentPhone'] as const) {
    if (!v[key].trim()) errors[key] = 'Required'
  }
  if (!errors.parentEmail && !/\S+@\S+\.\S+/.test(v.parentEmail)) errors.parentEmail = 'Invalid email'
  if (!v.payment) errors.payment = 'Please select a payment method'
  return errors
}

export function Order() {
  const items = detail(useOrder())
  if (items.length) return <Checkout items={items} />

  const placed = lastOrder()
  if (placed) return <Placed order={placed} />
  return (
    <div className="enroll enroll-missing">
      <title>Your enrollment | HappyEducation</title>
      <h1>Your enrollment is empty.</h1>
      <Link to="/schedule" className="btn">See the class schedule</Link>
    </div>
  )
}

// Several classes share the email template's single-class fields.
async function send(number: string, items: Item[], v: Values) {
  const payment = payments.find((p) => p.label === v.payment)!
  const each = (text: (i: Item) => string) => items.map(text).join(' | ')
  const total = money(totalOf(items))
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: enrollment.service,
      template_id: enrollment.template,
      user_id: enrollment.publicKey,
      template_params: {
        order_number: number,
        student_name: `${v.studentFirstName} ${v.studentLastName}`,
        student_grade: v.studentGrade,
        parent_name: v.parentName,
        parent_email: v.parentEmail,
        parent_phone: v.parentPhone,
        course_title: `Enrollment ${number}: ${each((i) => `${i.course.name} (${i.line.format}, ${i.slot.label} ${i.slot.time}, ${i.price})`)}`,
        course_price: items.length > 1 ? `${total} total` : total,
        class_format: each((i) => i.line.format),
        slot_label: each((i) => i.slot.label),
        slot_time: each((i) => i.slot.time),
        slot_dates: each((i) => i.slot.dates),
        payment_method: payment.label,
        payment_detail: payment.detail,
        name: v.parentName,
        email: v.parentEmail,
      },
    }),
  })
  if (!res.ok) throw new Error(await res.text())
}

function Checkout({ items }: { items: Item[] }) {
  // Stays the same when a failed order is sent again, so repeats are easy to spot.
  const [number] = useState(newOrderNumber)
  const [values, setValues] = useState(blank)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'editing' | 'sending' | 'failed'>('editing')
  const total = totalOf(items)
  const clash = items.some((i) => i.clash)
  const grade = parseInt(values.studentGrade)

  const change = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((v) => ({ ...v, [name]: undefined }))
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    const found = check(values)
    setErrors(found)
    if (clash) return form.querySelector<HTMLElement>('.order-clash')?.focus()
    const first = Object.keys(blank).find((key) => found[key as keyof Values])
    if (first) return form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()

    setStatus('sending')
    try {
      await send(number, items, values)
    } catch {
      setStatus('failed')
      return
    }
    finishOrder({ number, total, payment: values.payment, lines: items.map((i) => i.line) })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const input = (name: keyof Values, label: string, placeholder: string, type = 'text', autoComplete = 'off') => (
    <Field name={name} label={label} error={errors[name]}>
      <input id={name} name={name} type={type} value={values[name]} onChange={change} placeholder={placeholder} autoComplete={autoComplete} aria-invalid={!!errors[name]} aria-describedby={errors[name] && `${name}-error`} />
    </Field>
  )

  return (
    <div className="enroll order">
      <title>Your enrollment | HappyEducation</title>
      <form className="order-form" onSubmit={submit} noValidate>
        <h1>Your enrollment</h1>
        {/* Locked while sending, so the order can't change under the email. */}
        <fieldset className="order-main" disabled={status === 'sending'}>
          <fieldset>
            <legend>Classes</legend>
            <ul className="order-lines">
              {items.map((i) => <OrderLine key={i.course.id} item={i} grade={grade} />)}
            </ul>
            <Link to="/schedule" className="order-more">+ Enroll in another class</Link>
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
              <p className="order-hint">Each enrollment is for one student. For a brother or sister, submit a second enrollment.</p>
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
              {payments.map((p) => <Choice key={p.label} name="payment" value={p.label} checked={values.payment === p.label} onChange={change} label={p.label} details={[p.detail]} />)}
              {errors.payment && <p className="enroll-error" role="alert">{errors.payment}</p>}
              <p className="order-hint">Nothing is charged on this page. You’ll get an enrollment number to include with your payment.</p>
            </div>
          </fieldset>
        </fieldset>

        <aside className="order-summary" aria-label="Enrollment summary">
          <h2>Weekly schedule</h2>
          <Week items={items} />
          <p className="order-total"><span>Total</span> <strong>{money(total)}</strong></p>
          {clash && <p className="enroll-error order-clash" role="alert" tabIndex={-1}>Two of these classes overlap. Change a time or remove one to continue.</p>}
          {status === 'failed' && (
            <p className="enroll-error" role="alert">Something went wrong and your enrollment may not have been sent. Please try again, or email us at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          )}
          <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : `Submit enrollment · ${money(total)}`}</button>
        </aside>
      </form>
    </div>
  )
}

function OrderLine({ item: { line, course: c, slot, price, clash }, grade }: { item: Item; grade: number }) {
  const slots = slotsFor(c)
  return (
    <li data-subject={c.program}>
      <div className="order-line-top">
        <h3><span aria-hidden="true">{c.icon}</span> {c.name}</h3>
        <strong>{price}</strong>
      </div>
      <p>Grades {c.grades.join('–')} · {slot.dates}</p>
      {slots.length === 1 && <p>{slot.label} · {slot.time}</p>}
      {(slots.length > 1 || c.onlinePrice) && (
        <div className="order-options">
          {slots.length > 1 && (
            <select aria-label={`Time for ${c.name}`} value={line.slot} onChange={(e) => putLine({ ...line, slot: e.target.value })}>
              {slots.map((s) => <option key={s.id} value={s.id}>{s.label} {s.time}</option>)}
            </select>
          )}
          {c.onlinePrice && (
            <select aria-label={`Format for ${c.name}`} value={line.format} onChange={(e) => putLine({ ...line, format: e.target.value as Format })}>
              <option value="In-person">In-person {c.price}</option>
              <option value="Online">Online {c.onlinePrice}</option>
            </select>
          )}
        </div>
      )}
      {clash && <p className="enroll-error">Overlaps with {clash}</p>}
      {(grade < c.grades[0] || grade > c.grades[1]) && <p className="order-note">This class is for grades {c.grades.join('–')}. You can still enroll.</p>}
      <button type="button" className="order-remove" aria-label={`Remove ${c.name}`} onClick={() => removeLine(c.id)}>Remove</button>
    </li>
  )
}

function Week({ items }: { items: Item[] }) {
  return (
    <ul className="order-week">
      {items.map((i) => (
        <li key={i.course.id} data-subject={i.course.program}>
          <strong>{i.slot.label} · {i.slot.time}</strong>
          <span>{i.course.name}{i.course.onlinePrice && ` (${i.line.format})`}</span>
        </li>
      ))}
    </ul>
  )
}

function Placed({ order }: { order: PlacedOrder }) {
  const payment = payments.find((p) => p.label === order.payment)
  return (
    <div className="enroll">
      <title>Enrollment received | HappyEducation</title>
      <div className="enroll-done order-done">
        <div className="enroll-emoji" aria-hidden="true">🎉</div>
        <h1 role="status">Enrollment received!</h1>
        <p>One step left: send your payment.</p>
        <dl>
          <div><dt>Enrollment number</dt><dd>{order.number}</dd></div>
          <div><dt>Amount</dt><dd>{money(order.total)}</dd></div>
          <div><dt>{order.payment}</dt><dd>{payment?.detail}</dd></div>
        </dl>
        <p>Write the enrollment number in the payment note or on the check. You may want to take a screenshot of this page.</p>
        <Week items={detail(order.lines)} />
        <p>Questions? <a href={`mailto:${site.email}`}>{site.email}</a></p>
        <Link to="/schedule" className="enroll-home">Enroll another student</Link>
      </div>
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
