import { Clock } from 'lucide-react'
import Location from './Location'
import Reveal from './Reveal'
import VideoScene from './VideoScene'
import { Arch, Divider } from './Ornaments'

// One ceremony, one chapter. Nikah and reception each pass in their own data.
export default function EventChapter({ id, eyebrow, title, tone, event, date, monogram }) {
  const { venue, video, photo } = event
  return (
    <section id={id} className={`chapter chapter--${tone} event`} aria-labelledby={`${id}-title`}>
      <div className="event__layout">
        <Reveal className="event__visual">
          {video ? (
            <VideoScene src={video} poster={photo ?? undefined} label={`${title} film`} />
          ) : photo ? (
            <img className="event__photo" src={photo} alt={venue ? venue.name : title} loading="lazy" />
          ) : (
            <Arch monogram={monogram} />
          )}
        </Reveal>

        <div className="event__details">
          <Reveal as="p" className="eyebrow">{eyebrow}</Reveal>
          <Reveal as="h2" className="title" id={`${id}-title`} delay={100}>{title}</Reveal>
          <Reveal delay={180}><Divider /></Reveal>
          <Reveal as="p" className="dateline" delay={240}>
            <span>{date.weekday}</span>
            <strong>{date.display}</strong>
            <span>{date.hijri}</span>
          </Reveal>
          <Reveal as="p" className="time" delay={320}>
            <Clock size={18} aria-hidden="true" />
            <time dateTime={event.start}>{event.time}</time>
            <small>IST</small>
          </Reveal>
          {venue && (
            <Reveal>
              <Location venue={venue} />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
