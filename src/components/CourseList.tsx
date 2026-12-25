import { useRef } from 'react'
import { Link } from 'react-router'
import type { Course } from '../data/courses'

// Matches the course cards on happyprogramming.net.
export function CourseList({ courses }: { courses: Course[] }) {
  return (
    <ul className="courses">
      {courses.map((c) =>
        c.poster ? (
          <li key={c.id} className="poster-card">
            <Poster src={c.poster} alt={`${c.name} course flyer`} />
            <h3>{c.name}</h3>
            <p className="course-meta">{c.time}</p>
            <CardFoot course={c} />
          </li>
        ) : (
          <li key={c.id}>
            <div className="course-icon" aria-hidden="true">{c.icon}</div>
            <span className={`course-badge ${c.level.toLowerCase()}`}>{c.level}</span>
            <h3>{c.name}</h3>
            <p>{c.text}</p>
            <p>Grade: {c.grades.join(' - ')}</p>
            <p className="course-meta">{c.time}</p>
            {c.note && <p className="course-meta">{c.note}</p>}
            <CardFoot course={c} />
          </li>
        ),
      )}
    </ul>
  )
}

function CardFoot({ course: c }: { course: Course }) {
  return (
    <div className="course-foot">
      <span>{c.onlinePrice ? `In-person ${c.price} · Online ${c.onlinePrice}` : `price: ${c.price}`}</span>
      <Link to={`/contact?program=${c.program}&course=${c.id}`} aria-label={`Enroll in ${c.name}`}>Enroll →</Link>
    </div>
  )
}

function Poster({ src, alt }: { src: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const close = () => dialog.current?.close()

  return (
    <>
      <button type="button" className="poster-open" onClick={() => dialog.current?.showModal()}>
        <img src={src} alt={alt} width={1024} height={1536} loading="lazy" />
        <span>Click to enlarge</span>
      </button>
      <dialog ref={dialog} className="poster-view" aria-label={alt} onClick={(e) => e.target === e.currentTarget && close()}>
        <button type="button" onClick={close} aria-label="Close">✕</button>
        <img src={src} alt={alt} width={1024} height={1536} loading="lazy" />
      </dialog>
    </>
  )
}
