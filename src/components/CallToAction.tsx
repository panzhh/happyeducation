import { Link } from 'react-router'

export function CallToAction({ title, text, to = '/contact' }: { title: string; text: string; to?: string }) {
  return (
    <section className="cta">
      <div className="wrap">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link className="btn" to={to}>Get started →</Link>
      </div>
    </section>
  )
}
