import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import useReducedMotion from '../hooks/useReducedMotion'
import './Opening.css'

const clamp = (value) => Math.min(1, Math.max(0, value))

export default function Opening({ couple, date, greeting, opening }) {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const videoRef = useRef(null)
  const playbackRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const [opened, setOpened] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const showStill = reducedMotion || videoFailed

  useEffect(() => {
    if (showStill) return
    const section = sectionRef.current
    const stage = stageRef.current
    const video = videoRef.current
    let target = 0
    let progress = 0
    let frame = 0
    let last = 0
    let playbackFrame = 0

    const stopPlayback = () => {
      cancelAnimationFrame(playbackFrame)
      playbackFrame = 0
    }

    const startPlayback = () => {
      // Repeated clicks must not restart an opening already in progress.
      if (playbackFrame) return
      const start = window.scrollY
      const top = start + section.getBoundingClientRect().top
      const travel = section.offsetHeight - stage.offsetHeight
      const end = top + travel
      const remaining = clamp((end - start) / Math.max(1, travel))
      const duration = Math.max(250, opening.openDurationMs * remaining)
      const started = performance.now()

      const advance = (now) => {
        const elapsed = clamp((now - started) / duration)
        // The film already eases the card's movement. Keep its playback pace even.
        window.scrollTo({ top: start + (end - start) * elapsed, behavior: 'instant' })
        playbackFrame = elapsed < 1 ? requestAnimationFrame(advance) : 0
      }
      playbackFrame = requestAnimationFrame(advance)
    }

    const onKeyDown = (event) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Escape', 'Tab'].includes(event.key)) stopPlayback()
    }
    const onVisibilityChange = () => {
      if (document.hidden) stopPlayback()
    }
    playbackRef.current = { start: startPlayback, stop: stopPlayback }

    // Text follows the decoded frame, so slow seeks never reveal it over the envelope.
    const paintCopy = () => {
      const opacity = clamp((video.currentTime - opening.textStart) / (opening.textEnd - opening.textStart))
      section.style.setProperty('--card-copy', opacity)
    }

    const tick = (now) => {
      frame = 0
      const step = last ? Math.min(now - last, 50) / 16.67 : 1
      last = now
      progress += (target - progress) * (1 - Math.pow(0.82, step))
      if (Math.abs(target - progress) < 0.0005) progress = target
      setOpened(progress >= 0.995)

      // Only one seek at a time. The seeked event catches up to the latest target.
      if (video.readyState >= 1 && Number.isFinite(video.duration) && !video.seeking) {
        const end = Math.max(0, video.duration - 1 / 24)
        const time = progress * end
        if (Math.abs(video.currentTime - time) > 1 / 48) video.currentTime = time
      }
      if (progress !== target) frame = requestAnimationFrame(tick)
      else last = 0
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const readScroll = () => {
      const { top, height } = section.getBoundingClientRect()
      target = clamp(-top / Math.max(1, height - stage.offsetHeight))
      schedule()
    }
    const onSeeked = () => {
      paintCopy()
      schedule()
    }

    video.pause()
    video.addEventListener('loadedmetadata', readScroll)
    video.addEventListener('loadeddata', onSeeked)
    video.addEventListener('seeked', onSeeked)
    window.addEventListener('scroll', readScroll, { passive: true })
    window.addEventListener('resize', readScroll)
    window.addEventListener('resize', stopPlayback)
    window.addEventListener('wheel', stopPlayback, { passive: true })
    window.addEventListener('touchmove', stopPlayback, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('visibilitychange', onVisibilityChange)
    readScroll()

    return () => {
      cancelAnimationFrame(frame)
      stopPlayback()
      playbackRef.current = null
      video.pause()
      video.removeEventListener('loadedmetadata', readScroll)
      video.removeEventListener('loadeddata', onSeeked)
      video.removeEventListener('seeked', onSeeked)
      window.removeEventListener('scroll', readScroll)
      window.removeEventListener('resize', readScroll)
      window.removeEventListener('resize', stopPlayback)
      window.removeEventListener('wheel', stopPlayback)
      window.removeEventListener('touchmove', stopPlayback)
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [opening, showStill])

  const openInvitation = (event) => {
    if (opened || showStill) return
    event.preventDefault()
    playbackRef.current?.start()
  }

  return (
    <header id="opening" className={`opening${showStill ? ' opening--still' : ''}`} ref={sectionRef}>
      <div className="opening__stage" ref={stageRef}>
        <img className="opening__backdrop" src={opening.poster} alt="" aria-hidden="true" />
        <div className="opening__cinema">
          {showStill ? (
            <img className="opening__film" src={opening.revealedPoster} alt="An ivory wedding card with gold arch details, surrounded by burgundy silk and glowing lanterns" />
          ) : (
            <video
              ref={videoRef}
              className="opening__film"
              src={opening.video}
              poster={opening.poster}
              preload="auto"
              muted
              playsInline
              disablePictureInPicture
              aria-label="A gold-sealed burgundy envelope opens to reveal our wedding invitation. Scroll down to open, or scroll up to close."
              onError={() => setVideoFailed(true)}
            />
          )}
          <div className="opening__heading">
            <span>A celebration of love & faith</span>
            <p>A beautiful beginning</p>
          </div>
          <div className="opening__card-copy">
            <p className="opening__greeting">{greeting}</p>
            <p className="opening__blessing">With the blessings of Allah</p>
            <h1 className="opening__names">
              <span>{couple.groom}</span>
              <em>&</em>
              <span>{couple.bride}</span>
            </h1>
            <div className="opening__divider" aria-hidden="true">✧</div>
            <p className="opening__occasion">Joyfully invite you to their Nikah</p>
            <p className="opening__date">{date.display}</p>
            <p className="opening__weekday">{date.weekday}</p>
          </div>
          <div className="opening__footer">
            <a className="opening__action" href="#couple" onClick={openInvitation}>
              <span>{opened || showStill ? 'Explore invitation' : 'Open invitation'}</span>
              {opened || showStill ? <ArrowDown size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}
            </a>
            <p>{opened || showStill ? 'Together with our families, we welcome you' : 'Scroll to unfold our story'}</p>
          </div>
        </div>
        {!showStill && (
          <a className="opening__skip" href="#couple" onClick={() => playbackRef.current?.stop()}>Skip intro <ArrowDown size={12} aria-hidden="true" /></a>
        )}
      </div>
    </header>
  )
}
