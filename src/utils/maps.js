// Standard Google Maps URLs. None of them needs an API key.
const q = (venue) => encodeURIComponent(venue.mapQuery)

export const embedUrl = (venue) =>
  venue.embedUrl ?? `https://www.google.com/maps?q=${q(venue)}&output=embed&z=16`

export const openUrl = (venue) =>
  venue.shareUrl ?? `https://www.google.com/maps/search/?api=1&query=${q(venue)}`

export const directionsUrl = (venue) =>
  `https://www.google.com/maps/dir/?api=1&destination=${q(venue)}`
