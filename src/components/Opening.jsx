import { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'

const clamp = (value) => Math.min(1, Math.max(0, value))

/**
 * The opening film is driven by scrolling: the header is several screens tall,
 * the film stays pinned in view, and scrolling down moves it forward (the doors
 * open); scrolling up plays it back. The film is encoded with a keyframe every
 * few frames so that seeking stays smooth. Once the film has ended, further
 * scrolling pushes into the doorway and the next chapter (DoorReveal) opens out
 * from it.
 */
export default function Opening({ couple, opening, date }) {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    // Scroll sets where things should be; each frame eases what is drawn towards
    // it, so wheel steps and flicks glide instead of jumping.
    let filmTarget = 0
    let film = 0
    let doorTarget = 0
    let door = 0
    let frame = 0
    let last = 0

    const root = document.documentElement
    const lengths = getComputedStyle(root)
    const scrubLength = parseFloat(lengths.getPropertyValue('--scrub-length')) || 260
    const doorLength = parseFloat(lengths.getPropertyValue('--door-length')) || 100
    // Share of the opening's scroll spent playing the film; the rest opens the door.
    const filmShare = scrubLength / (scrubLength + doorLength)

    const readScroll = () => {
      const { top, height } = section.getBoundingClientRect()
      const travel = height - window.innerHeight
      const scrolled = travel > 0 ? clamp(-top / travel) : 0
      filmTarget = clamp(scrolled / filmShare)
      doorTarget = clamp((scrolled - filmShare) / (1 - filmShare))
    }

    const ease = (from, to, k) => (Math.abs(to - from) < 0.0005 ? to : from + (to - from) * k)

    const paint = () => {
      const smooth = door * door * (3 - 2 * door)
      section.style.setProperty('--progress', film.toFixed(4))
      root.style.setProperty('--door', smooth.toFixed(4))
      const state = door <= 0 ? 'closed' : door >= 1 ? 'open' : 'opening'
      if (root.dataset.door !== state) root.dataset.door = state
    }

    const tick = (now) => {
      frame = 0
      // Same feel at 60 Hz and 120 Hz screens.
      const step = last ? Math.min(now - last, 50) / 16.7 : 1
      last = now
      film = ease(film, filmTarget, 1 - Math.pow(1 - 0.16, step))
      door = ease(door, doorTarget, 1 - Math.pow(1 - 0.12, step))
      paint()

      const duration = video.duration
      // Wait for the previous seek to land, or seeks pile up and the film stalls.
      if (duration && !video.seeking) {
        const time = film * (duration - 0.05)
        if (Math.abs(video.currentTime - time) > 0.01) video.currentTime = time
      }
      if (film !== filmTarget || door !== doorTarget || video.seeking) {
        frame = requestAnimationFrame(tick)
      } else {
        last = 0
      }
    }

    const onScroll = () => {
      readScroll()
      if (!frame) frame = requestAnimationFrame(tick)
    }

    // iOS Safari only decodes frames for seeking once the video has played;
    // a muted play-and-pause unlocks it without showing any movement.
    const prime = () => {
      video.pause()
      video.currentTime = film * (video.duration || 0)
      onScroll()
    }
    video.muted = true
    const playing = video.play()
    if (playing) playing.then(prime, prime)

    video.addEventListener('loadedmetadata', onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()

    return () => {
      cancelAnimationFrame(frame)
      video.removeEventListener('loadedmetadata', onScroll)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header id="opening" className="opening" ref={sectionRef}>
      <div className="opening__stage">
        <img className="opening__backdrop" src={opening.poster} alt="" />
        <h1 className="visually-hidden">
          Wedding invitation of {couple.groom} and {couple.bride}, {date.display}
        </h1>
        <figure className="film film--hero">
          <video
            ref={videoRef}
            className="film__video"
            src={opening.video}
            poster={opening.poster}
            preload="auto"
            muted
            playsInline
            disablePictureInPicture
            aria-label="Wedding invitation opening film. Scroll to open the doors."
          />
        </figure>
        <div className="opening__glow" aria-hidden="true" />
        <a className="opening__scroll" href="#couple">
          <span>Scroll to open</span>
          <ChevronDown size={18} aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
