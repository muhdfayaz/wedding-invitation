import { Phone } from 'lucide-react'
import CalendarButton from './CalendarButton'
import Reveal from './Reveal'
import RsvpForm from './RsvpForm'
import { Divider, Floral } from './Ornaments'

export default function Finale({ invitation }) {
  const { couple, date, rsvpUrl, rsvpForm, contacts } = invitation
  return (
    <footer id="rsvp" className="chapter chapter--ivory finale">
      <Floral className="floral--tl" />
      <Floral className="floral--br" />
      <div className="sheet">
        <Reveal as="p" className="eyebrow">With love and prayers</Reveal>
        <Reveal as="p" className="message" delay={100}>
          Your presence and your duas would mean the world to us. We look forward to celebrating with you.
        </Reveal>
        <Reveal as="h2" className="names names--small" delay={200}>
          <span className="names__one">{couple.groom}</span>
          <span className="names__parent">{couple.groomParent}</span>
          <span className="names__home">{couple.groomHome}</span>
          <span className="names__amp">&amp;</span>
          <span className="names__one">{couple.bride}</span>
          <span className="names__parent">{couple.brideParent}</span>
          <span className="names__home">{couple.brideHome}</span>
        </Reveal>
        <Reveal delay={300}><Divider /></Reveal>
        <Reveal as="p" className="dateline" delay={360}>
          <strong>{date.display}</strong>
        </Reveal>
        <Reveal as="h3" className="rsvp__title" delay={400}>Kindly reply</Reveal>
        <Reveal delay={440}>
          <RsvpForm form={rsvpForm} fallbackUrl={rsvpUrl} />
        </Reveal>
        <Reveal className="actions">
          <CalendarButton invitation={invitation} />
        </Reveal>
        {contacts.length > 0 && (
          <Reveal as="ul" className="contacts">
            {contacts.map((contact) => (
              <li key={contact.phone}>
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>
                  <Phone size={14} aria-hidden="true" /> {contact.name}: {contact.phone}
                </a>
              </li>
            ))}
          </Reveal>
        )}
      </div>
      {invitation.music && (
        <details className="music-credit">
          <summary>Credits</summary>
          <p>
            Music: <a href={invitation.music.sourceUrl} target="_blank" rel="noreferrer">{invitation.music.title} by {invitation.music.artist}</a>
            {' · '}<a href={invitation.music.licenseUrl} target="_blank" rel="noreferrer">{invitation.music.license}</a>
          </p>
        </details>
      )}
    </footer>
  )
}
