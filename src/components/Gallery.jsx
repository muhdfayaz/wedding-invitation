import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import Reveal from './Reveal'
import { Divider } from './Ornaments'

export default function Gallery({ items }) {
  const dialogRef = useRef(null)
  const [index, setIndex] = useState(null)

  if (!items.length) return null

  const item = index === null ? null : items[index]
  const step = (by) => setIndex((i) => (i + by + items.length) % items.length)

  const open = (i) => {
    setIndex(i)
    dialogRef.current.showModal()
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') step(-1)
    if (event.key === 'ArrowRight') step(1)
  }

  return (
    <section id="gallery" className="chapter chapter--ivory gallery" aria-labelledby="gallery-title">
      <Reveal as="h2" className="title" id="gallery-title">Our Moments</Reveal>
      <Reveal><Divider /></Reveal>
      <ul className="gallery__grid">
        {items.map((entry, i) => (
          <Reveal as="li" key={entry.src} delay={(i % 3) * 120}>
            <button type="button" onClick={() => open(i)} aria-label={`View ${entry.alt}`}>
              <img src={entry.type === 'video' ? entry.poster : entry.src} alt="" loading="lazy" />
              {entry.type === 'video' && <Play className="gallery__play" aria-hidden="true" />}
            </button>
          </Reveal>
        ))}
      </ul>

      <dialog ref={dialogRef} className="viewer" onClose={() => setIndex(null)} onKeyDown={onKeyDown} aria-label="Photo and video viewer">
        {item && (
          <>
            {item.type === 'video' ? (
              <video key={item.src} src={item.src} poster={item.poster} controls playsInline muted autoPlay />
            ) : (
              <img key={item.src} src={item.src} alt={item.alt} />
            )}
            <button type="button" className="viewer__close" onClick={() => dialogRef.current.close()} aria-label="Close">
              <X aria-hidden="true" />
            </button>
            {items.length > 1 && (
              <>
                <button type="button" className="viewer__prev" onClick={() => step(-1)} aria-label="Previous">
                  <ChevronLeft aria-hidden="true" />
                </button>
                <button type="button" className="viewer__next" onClick={() => step(1)} aria-label="Next">
                  <ChevronRight aria-hidden="true" />
                </button>
              </>
            )}
          </>
        )}
      </dialog>
    </section>
  )
}
