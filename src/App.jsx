import { useEffect } from 'react'
import BackgroundMusic from './components/BackgroundMusic'
import ChapterNav from './components/ChapterNav'
import Countdown from './components/Countdown'
import Couple from './components/Couple'
import EventChapter from './components/EventChapter'
import Finale from './components/Finale'
import Gallery from './components/Gallery'
import Opening from './components/Opening'
import { invitation } from './data/invitation'
import './App.css'

const chapters = [
  { id: 'opening', label: 'Opening' },
  { id: 'couple', label: 'The Couple' },
  { id: 'nikah', label: 'Nikah' },
  { id: 'reception', label: 'Reception' },
  ...(invitation.gallery.length ? [{ id: 'gallery', label: 'Gallery' }] : []),
  { id: 'countdown', label: 'Countdown' },
  { id: 'rsvp', label: 'RSVP' },
]

export default function App() {
  const { couple, date, nikah, reception } = invitation

  useEffect(() => {
    // Initial chapter links arrive before React mounts their target elements.
    const chapter = window.location.hash.slice(1)
    if (!chapter) return
    let cancelled = false
    document.fonts.ready.then(() => {
      if (!cancelled) document.getElementById(chapter)?.scrollIntoView({ behavior: 'instant' })
    })
    return () => { cancelled = true }
  }, [])

  return (
    <>
      {invitation.music && <BackgroundMusic track={invitation.music} />}
      <ChapterNav chapters={chapters} />
      <Opening couple={couple} date={date} greeting={invitation.greeting} opening={invitation.opening} />
      <main>
        <div id="couple">
          <Couple {...invitation} />
        </div>
        <EventChapter id="nikah" eyebrow="The sacred union" title="Nikah Ceremony" tone="blush" event={nikah} date={date} monogram={couple.monogram} />
        <EventChapter id="reception" eyebrow="An evening of celebration" title="Wedding Reception" tone="burgundy" event={reception} date={date} monogram={couple.monogram} />
        <Gallery items={invitation.gallery} />
        <Countdown target={nikah.start} date={date} time={nikah.time} />
      </main>
      <Finale invitation={invitation} />
    </>
  )
}
