import { useEffect, useState } from 'react'
import { timeLeft } from '../utils/countdown'
import Reveal from './Reveal'
import { Divider } from './Ornaments'

const UNITS = ['days', 'hours', 'minutes', 'seconds']

export default function Countdown({ target, date, time }) {
  const [left, setLeft] = useState(() => timeLeft(target))

  // Recomputed from the clock each tick, so it cannot drift.
  useEffect(() => {
    const timer = setInterval(() => setLeft(timeLeft(target)), 500)
    return () => clearInterval(timer)
  }, [target])

  return (
    <section id="countdown" className="chapter chapter--burgundy countdown" aria-labelledby="countdown-title">
      <Reveal as="p" className="eyebrow">Until we celebrate together</Reveal>
      <Reveal as="h2" className="title" id="countdown-title" delay={100}>Counting the Moments</Reveal>
      <Reveal delay={180}><Divider /></Reveal>
      {left.total > 0 ? (
        <Reveal className="countdown__grid" delay={240} role="timer" aria-label={`${left.days} days, ${left.hours} hours until the reception`}>
          {UNITS.map((unit) => (
            <div key={unit} className="countdown__unit" aria-hidden="true">
              <span>{String(left[unit]).padStart(2, '0')}</span>
              <small>{unit}</small>
            </div>
          ))}
        </Reveal>
      ) : (
        <Reveal as="p" className="message">Alhamdulillah, the blessed day has arrived.</Reveal>
      )}
      <Reveal as="p" className="countdown__note">
        Reception: {date.weekday}, {date.display}, {time} IST
      </Reveal>
    </section>
  )
}
