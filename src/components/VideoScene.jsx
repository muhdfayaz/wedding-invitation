import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import useReducedMotion from '../hooks/useReducedMotion'
import { watchVideo } from '../utils/videoStage'

/**
 * A framed video that plays only while it is the active one on screen.
 * `eager` is for the opening film; every other video loads when it is needed.
 */
export default function VideoScene({ src, poster, label, eager = false, className = '' }) {
  const videoRef = useRef(null)
  const [active, setActive] = useState(false)
  // null: follow scrolling. true / false: the guest has pressed play or pause.
  const [choice, setChoice] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => watchVideo(videoRef.current, setActive), [])

  const shouldPlay = active && (choice ?? !reducedMotion)

  useEffect(() => {
    const video = videoRef.current
    if (!shouldPlay) {
      video.pause()
    } else if (!video.ended) {
      video.muted = true
      // If autoplay is blocked, the play button stays on screen as the fallback.
      video.play().catch(() => {})
    }
  }, [shouldPlay])

  const toggle = () => {
    const video = videoRef.current
    if (video.paused) {
      video.muted = true
      setChoice(true)
      video.play().catch(() => {})
    } else {
      setChoice(false)
      video.pause()
    }
  }

  const Icon = playing ? Pause : ended ? RotateCcw : Play
  const action = playing ? 'Pause' : ended ? 'Replay' : 'Play'

  return (
    <figure className={`film ${className}`}>
      <video
        ref={videoRef}
        className="film__video"
        src={src}
        poster={poster}
        preload={eager && !reducedMotion ? 'auto' : 'none'}
        muted
        playsInline
        disablePictureInPicture
        aria-label={label}
        onPlay={() => {
          setPlaying(true)
          setEnded(false)
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setEnded(true)}
      />
      <button type="button" className="film__control" onClick={toggle} aria-label={`${action} video`}>
        <Icon size={18} aria-hidden="true" />
      </button>
    </figure>
  )
}
