import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

export default function BackgroundMusic({ track }) {
  const audioRef = useRef(null)
  const controlRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    audio.volume = track.volume
    const play = () => {
      if (document.hidden || audio.muted) return
      // Audible autoplay may be blocked until a guest interacts with the page.
      // Keep listening for that gesture instead of showing a separate play prompt.
      if (audio.error) audio.load()
      void audio.play().catch(() => {})
    }
    const onInteraction = (event) => {
      // The sound button handles its own gesture; never undo a guest's mute.
      if (controlRef.current?.contains(event.target) || event.defaultPrevented) return
      if (audio.paused) play()
    }
    const pause = () => audio.pause()
    const onVisibility = () => {
      if (document.hidden) pause()
      else play()
    }
    document.addEventListener('pointerup', onInteraction)
    document.addEventListener('click', onInteraction)
    document.addEventListener('keydown', onInteraction)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', pause)
    window.addEventListener('pageshow', play)
    play()
    return () => {
      document.removeEventListener('pointerup', onInteraction)
      document.removeEventListener('click', onInteraction)
      document.removeEventListener('keydown', onInteraction)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', pause)
      window.removeEventListener('pageshow', play)
      audio.pause()
    }
  }, [track.src, track.volume])

  function toggle() {
    const audio = audioRef.current
    if (!audio.muted && !audio.paused && !audio.error) {
      audio.muted = true
      setMuted(true)
      return
    }

    audio.muted = false
    setMuted(false)
    if (audio.error) audio.load()
    void audio.play().catch(() => {})
  }

  const audible = playing && !muted

  return (
    <div className="background-music">
      <audio
        ref={audioRef}
        src={track.src}
        preload="auto"
        autoPlay
        loop
        onLoadedMetadata={(event) => {
          event.currentTarget.currentTime = track.startTime ?? 0
        }}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />
      <button
        type="button"
        ref={controlRef}
        className="background-music__toggle"
        onClick={toggle}
        aria-label={audible ? 'Mute music' : 'Unmute music'}
        title={audible ? 'Mute music' : 'Unmute music'}
      >
        {audible ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
      </button>
    </div>
  )
}
