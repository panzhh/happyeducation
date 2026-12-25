import { Link } from 'react-router'

export function NotFound() {
  return (
    <section className="page-head wrap">
      <title>Page not found | HappyEducation</title>
      <h1>We can’t find that page.</h1>
      <p className="lede">The link may be old or mistyped.</p>
      <Link className="btn" to="/">Go to the homepage</Link>
    </section>
  )
}
