import { Link } from 'react-router'
import type { Program } from '../data/programs'

export function ProgramCards({ programs }: { programs: Program[] }) {
  return (
    <div className={programs.length === 3 ? 'cards three' : 'cards'}>
      {programs.map((p) => (
        <Link className="card" key={p.slug} to={`/programs/${p.slug}`} data-subject={p.slug}>
          <span className="icon" aria-hidden="true">{p.icon}</span>
          <span className="label">{p.grades}</span>
          <h3>{p.name}</h3>
          <p>{p.summary}</p>
          <span className="card-foot"><span className="more">See the program →</span></span>
        </Link>
      ))}
    </div>
  )
}
