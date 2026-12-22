const stamp = (date) => date.toISOString().replace(/[-:]|\.\d{3}/g, '')

const escapeText = (value) => value.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n')

export function calendarEvents({ couple, nikah, reception }) {
  const names = `${couple.groom} & ${couple.bride}`
  return [
    ['nikah', `Nikah of ${names}`, nikah],
    ['reception', `Wedding Reception of ${names}`, reception],
  ].map(([id, title, event]) => {
    const start = new Date(event.start)
    return {
      id,
      title,
      start,
      end: new Date(start.getTime() + event.calendarMinutes * 60000),
      location: event.venue ? `${event.venue.name}, ${event.venue.address}` : '',
    }
  })
}

export function googleCalendarUrl(event) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${stamp(event.start)}/${stamp(event.end)}`,
    location: event.location,
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

export function buildIcs(events) {
  const body = events.flatMap((event) => [
    'BEGIN:VEVENT',
    `UID:${event.id}-${stamp(event.start)}@wedding-invitation`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(event.start)}`,
    `DTEND:${stamp(event.end)}`,
    `SUMMARY:${escapeText(event.title)}`,
    ...(event.location ? [`LOCATION:${escapeText(event.location)}`] : []),
    'END:VEVENT',
  ])
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//EN',
    ...body,
    'END:VCALENDAR',
    '',
  ].join('\r\n')
}
