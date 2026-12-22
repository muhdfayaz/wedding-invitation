import { useId, useState } from 'react'
import { CalendarPlus, Download, ExternalLink } from 'lucide-react'
import { buildIcs, calendarEvents, googleCalendarUrl } from '../utils/calendar'

export default function CalendarButton({ invitation }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const events = calendarEvents(invitation)

  const download = () => {
    const url = URL.createObjectURL(new Blob([buildIcs(events)], { type: 'text/calendar;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'wedding.ics'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="calendar">
      <button type="button" className="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
        <CalendarPlus size={16} aria-hidden="true" /> Add to Calendar
      </button>
      {open && (
        <ul id={panelId} className="calendar__options">
          {events.map((event) => (
            <li key={event.id}>
              <a href={googleCalendarUrl(event)} target="_blank" rel="noreferrer">
                <ExternalLink size={14} aria-hidden="true" /> Google Calendar: {event.id === 'nikah' ? 'Nikah' : 'Reception'}
              </a>
            </li>
          ))}
          <li>
            <button type="button" onClick={download}>
              <Download size={14} aria-hidden="true" /> Apple / Outlook (both events)
            </button>
          </li>
        </ul>
      )}
    </div>
  )
}
