import { useEffect, useState } from 'react'

export default function ChapterNav({ chapters }) {
  const [current, setCurrent] = useState(chapters[0].id)

  useEffect(() => {
    // The current chapter is whichever crosses the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const { id } of chapters) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [chapters])

  return (
    <nav className={`chapters ${current === chapters[0].id ? 'is-hidden' : ''}`} aria-label="Chapters">
      {chapters.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined}>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}
