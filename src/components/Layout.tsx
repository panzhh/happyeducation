import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { navPrograms } from '../data/programs'
import { site } from '../data/site'
import { useOrder } from '../order'

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const location = useLocation()
  const count = useOrder().length

  const close = () => setMenuOpen(false)

  useEffect(close, [location])

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) close()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      // Return focus to the control that opened the menu before it is hidden.
      const opener = nav.current?.querySelector<HTMLElement>('button[aria-expanded="true"]')
      close()
      opener?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header className="nav" ref={nav}>
      <Link to="/" className="logo">{site.name}</Link>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} id="site-menu" aria-label="Main">
        {navPrograms.map((p) => (
          <NavLink key={p.slug} to={`/programs/${p.slug}`} data-subject={p.slug}>{p.brand}</NavLink>
        ))}
        <NavLink to="/schedule">Schedule</NavLink>
        <NavLink to="/gallery">Gallery</NavLink>
      </nav>
      <NavLink to="/enrollment" className="nav-order" aria-label={`Your enrollment, ${count} ${count === 1 ? 'class' : 'classes'}`}>
        <span aria-hidden="true">🛒</span> <span className="nav-order-text">Enrollment</span>{count > 0 && <b>{count}</b>}
      </NavLink>
      <button className="menu-btn" aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? 'Close' : 'Menu'}
      </button>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
      <div className="footer-top">
        <div className="footer-about">
          <Link to="/" className="wordmark">{site.name}</Link>
          <p>Math, reading, programming and research for students in grades 1–11.</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div className="footer-cols">
          <div>
            <h2>Programs</h2>
            {navPrograms.map((p) => <Link key={p.slug} to={`/programs/${p.slug}`} data-subject={p.slug}>{p.brand}</Link>)}
          </div>
          <div>
            <h2>Families</h2>
            <Link to="/#courses">Courses</Link>
            <Link to="/schedule">Schedule</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/#grades">Find a class</Link>
            <Link to="/#questions">Questions</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
      <p className="footer-bottom">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  )
}

export function Layout() {
  const { pathname, hash, key } = useLocation()

  // Runs per navigation (key), so clicking the same #link twice scrolls again.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1}><Outlet /></main>
      <Footer />
    </>
  )
}
