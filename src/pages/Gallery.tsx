import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { CallToAction } from '../components/CallToAction'
import { photos } from '../data/gallery'

const STEP = 20

export function Gallery() {
  const [shown, setShown] = useState(STEP)
  const [open, setOpen] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const left = photos.length - shown

  // The native dialog handles Escape, focus trapping and returning focus.
  useEffect(() => {
    if (open === null) return
    if (!dialog.current?.open) dialog.current?.showModal()
    for (const step of [-1, 1]) {
      new Image().src = photos[(open + step + photos.length) % photos.length].src
    }
  }, [open])

  const move = (step: number) => setOpen((i) => (i === null ? i : (i + step + photos.length) % photos.length))

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') move(-1)
    if (e.key === 'ArrowRight') move(1)
  }

  return (
    <>
      <title>Gallery | HappyEducation</title>
      <section className="page-head wrap">
        <p className="label">Moments</p>
        <h1>Inside our <span className="mark">sessions.</span></h1>
        <p className="lede">Lab sessions, projects and presentations: moments from our programs and the students in them.</p>
      </section>
      <section className="wrap gallery" aria-label="Photos">
        <ul>
          {photos.slice(0, shown).map((p, i) => (
            <li key={p.id} className={p.wide ? 'wide' : undefined}>
              <button onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1} of ${photos.length}`}>
                <img src={p.thumb} alt="" loading="lazy" decoding="async" />
              </button>
            </li>
          ))}
        </ul>
        {left > 0 && (
          <button className="btn-ghost" onClick={() => setShown(shown + STEP)}>Show more photos ({left} left)</button>
        )}
      </section>
      <dialog
        ref={dialog}
        className="viewer"
        aria-label="Photo viewer"
        onClose={() => setOpen(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        {open !== null && (
          <>
            <img key={photos[open].id} src={photos[open].src} alt={`Class photo ${open + 1}`} />
            <div className="viewer-bar">
              <button onClick={() => move(-1)} aria-label="Previous photo">←</button>
              <span aria-live="polite">{open + 1} / {photos.length}</span>
              <button onClick={() => move(1)} aria-label="Next photo">→</button>
              <button onClick={() => dialog.current?.close()}>Close</button>
            </div>
          </>
        )}
      </dialog>
      <CallToAction title="Want to be in the next one?" text="Tell us about your student, and we’ll suggest a class to start with." />
    </>
  )
}
