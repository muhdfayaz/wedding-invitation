import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Play } from 'lucide-react'
import useReducedMotion from '../hooks/useReducedMotion'
import './Opening.css'

const clamp = (value) => Math.min(1, Math.max(0, value))

export default function Opening({ couple, date, reception, blessing, opening }) {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const cancelNudgeRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const [blocked, setBlocked] = useState(false)
  const [finished, setFinished] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const showStill = reducedMotion || videoFailed

  useEffect(() => {
    if (showStill) return
    const section = sectionRef.current
    const video = videoRef.current
    let active = true
    let frame = 0
    let nudgeTimer = 0
    let userNavigated = Boolean(window.location.hash) || window.scrollY > 40

    const paint = () => {
      section.style.setProperty('--card-copy', clamp((video.currentTime - opening.textStart) / (opening.textEnd - opening.textStart)))
    }
    const tick = () => {
      paint()
      if (!video.paused && !video.ended) frame = requestAnimationFrame(tick)
    }
    const onPlaying = () => {
      setBlocked(false)
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(tick)
    }
    const cancelNudge = () => {
      userNavigated = true
      clearTimeout(nudgeTimer)
    }
    cancelNudgeRef.current = cancelNudge
    const onScroll = () => {
      if (window.scrollY > 40) cancelNudge()
    }
    const onKey = (event) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Tab', 'Escape'].includes(event.key)) cancelNudge()
    }
    const play = () => {
      if (document.hidden || video.ended) return
      video.muted = true
      video.play().catch((error) => {
        if (active && error.name !== 'AbortError') setBlocked(true)
      })
    }
    const onVisibility = () => {
      if (document.hidden) {
        video.pause()
        clearTimeout(nudgeTimer)
      } else play()
    }
    const onEnded = () => {
      paint()
      setFinished(true)
      cancelAnimationFrame(frame)
      // Let guests read the finished card before revealing a little of the next section.
      nudgeTimer = window.setTimeout(() => {
        if (!userNavigated && !document.hidden && window.scrollY < 40) {
          window.scrollBy({ top: Math.min(window.innerHeight * 0.18, 150), behavior: 'smooth' })
        }
      }, 2200)
    }

    video.addEventListener('playing', onPlaying)
    video.addEventListener('timeupdate', paint)
    video.addEventListener('ended', onEnded)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', cancelNudge, { passive: true })
    window.addEventListener('touchmove', cancelNudge, { passive: true })
    window.addEventListener('keydown', onKey)
    play()
    return () => {
      active = false
      cancelAnimationFrame(frame)
      clearTimeout(nudgeTimer)
      cancelNudgeRef.current = null
      video.pause()
      video.removeEventListener('playing', onPlaying)
      video.removeEventListener('timeupdate', paint)
      video.removeEventListener('ended', onEnded)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', cancelNudge)
      window.removeEventListener('touchmove', cancelNudge)
      window.removeEventListener('keydown', onKey)
    }
  }, [opening, showStill])

  const resume = () => {
    videoRef.current?.play().then(() => setBlocked(false)).catch(() => {})
  }

  return (
    <header id="opening" className={`opening${showStill ? ' opening--still' : ''}`} ref={sectionRef}>
      <div className="opening__stage">
        <img className="opening__backdrop" src={opening.poster} alt="" aria-hidden="true" />
        <div className="opening__cinema">
          {showStill ? (
            <img className="opening__film" src={opening.revealedPoster} alt="An ivory reception invitation with gold arch details, burgundy silk and glowing lanterns" />
          ) : (
            <video ref={videoRef} className="opening__film" src={opening.video} poster={opening.poster}
              preload="auto" autoPlay muted playsInline disablePictureInPicture
              aria-label="An envelope opens to reveal our wedding reception invitation"
              onError={() => setVideoFailed(true)} />
          )}
          <div className="opening__heading">
            <span>You are warmly invited</span>
            <p>Our wedding reception</p>
          </div>
          <div className="opening__card-copy">
            <p className="opening__blessing">{blessing}</p>
            <h1 className="opening__names">
              <span>{couple.groom}</span><em>&</em><span>{couple.bride}</span>
            </h1>
            <div className="opening__divider" aria-hidden="true">✧</div>
            <p className="opening__occasion">Wedding Reception</p>
            <p className="opening__date">{date.display}</p>
            <p className="opening__weekday">{date.weekday} · {reception.time}</p>
            <p className="opening__venue">{reception.venue.name}</p>
          </div>
          <div className="opening__footer">
            {blocked && !showStill ? (
              <button type="button" className="opening__action" onClick={resume}><Play size={15} aria-hidden="true" /> Play invitation</button>
            ) : (
              <a className="opening__action" href="#reception" onClick={() => cancelNudgeRef.current?.()}>
                <span>Reception details</span><ArrowDown size={15} aria-hidden="true" />
              </a>
            )}
            <p>{finished || showStill ? 'Scroll down for the venue and directions' : 'A beautiful evening awaits'}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
