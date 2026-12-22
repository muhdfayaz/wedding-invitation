import { useEffect, useRef, useState } from 'react'
import { MapPin, Navigation } from 'lucide-react'
import { directionsUrl, embedUrl, openUrl } from '../utils/maps'

export default function Location({ venue }) {
  const mapRef = useRef(null)
  const [near, setNear] = useState(false)
  // The frame's measured size. Google's embed lays its map out once, for the size
  // the iframe has when it loads, so the iframe is given exact pixels and is
  // loaded again whenever the frame changes size (rotation, resizing, a phone
  // toolbar sliding away).
  const [box, setBox] = useState(null)

  useEffect(() => {
    const frame = mapRef.current
    let timer = 0
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = frame
      if (!width || !height) return
      setBox((old) => (old && Math.abs(old.width - width) < 8 && Math.abs(old.height - height) < 8 ? old : { width, height }))
    }
    // The map is only requested once the guest is close to it.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          measure()
        }
      },
      { rootMargin: '400px' },
    )
    const resizer = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(measure, 200)
    })
    observer.observe(frame)
    resizer.observe(frame)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      resizer.disconnect()
    }
  }, [])

  return (
    <div className="location">
      <h3 className="location__name">{venue.name}</h3>
      <address className="location__address">{venue.address}</address>
      <div className="location__map" ref={mapRef}>
        {near && box && (
          <iframe
            key={`${box.width}x${box.height}`}
            title={`Map showing ${venue.name}`}
            src={embedUrl(venue)}
            width={box.width - 12}
            height={box.height - 12}
            referrerPolicy="no-referrer-when-downgrade"
          />
        )}
      </div>
      <div className="actions">
        <a className="button button--solid" href={directionsUrl(venue)} target="_blank" rel="noreferrer">
          <Navigation size={16} aria-hidden="true" /> Get Directions
        </a>
        <a className="button" href={openUrl(venue)} target="_blank" rel="noreferrer">
          <MapPin size={16} aria-hidden="true" /> Open in Google Maps
        </a>
      </div>
    </div>
  )
}
