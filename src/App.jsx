import BackgroundMusic from './components/BackgroundMusic'
import ChapterNav from './components/ChapterNav'
import Countdown from './components/Countdown'
import Couple from './components/Couple'
import DoorReveal from './components/DoorReveal'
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
  return (
    <>
      {invitation.music && <BackgroundMusic track={invitation.music} />}
      <ChapterNav chapters={chapters} />
      <Opening couple={couple} opening={invitation.opening} date={date} />
      <main>
        <DoorReveal id="couple">
          <Couple {...invitation} />
        </DoorReveal>
        <EventChapter id="nikah" eyebrow="The sacred union" title="Nikah Ceremony" tone="blush" event={nikah} date={date} monogram={couple.monogram} />
        <EventChapter id="reception" eyebrow="An evening of celebration" title="Wedding Reception" tone="burgundy" event={reception} date={date} monogram={couple.monogram} />
        <Gallery items={invitation.gallery} />
        <Countdown target={nikah.start} date={date} time={nikah.time} />
      </main>
      <Finale invitation={invitation} />
    </>
  )
}
