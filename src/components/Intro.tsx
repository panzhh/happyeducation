import { useState } from 'react'
import { useNavigate } from 'react-router'
import { courses } from '../data/courses'
import { navPrograms } from '../data/programs'

// Matches the opening section of happyprogramming.net.
export function Intro() {
  const [id, setId] = useState('')
  const navigate = useNavigate()

  const enroll = () => {
    const course = courses.find((c) => c.id === id)
    if (course) navigate(`/contact?program=${course.program}&course=${course.id}`)
  }

  return (
    <div className="intro">
      <div>
        <h1 className="intro-label"><span className="intro-fire" aria-hidden="true">🔥</span><span className="intro-term">2027 Spring</span></h1>
        <p>At HappyEducation, every course is project-based and led by experienced engineers, research scientists, and university professors. Carefully designed for students of all ages and backgrounds, our programs blend fun, deep learning, inspiration, and cutting-edge technology—creating an engaging, hands-on experience with no boring lectures, only meaningful learning.</p>
      </div>
      <div className="intro-enroll">
        <select aria-label="Choose a course" value={id} onChange={(e) => setId(e.target.value)}>
          <option value="">View All Courses</option>
          {navPrograms.map((p) => (
            <optgroup key={p.slug} label={p.brand}>
              {courses.filter((c) => c.program === p.slug).map((c) => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
            </optgroup>
          ))}
        </select>
        <button type="button" disabled={!id} onClick={enroll}>Enroll →</button>
      </div>
    </div>
  )
}
