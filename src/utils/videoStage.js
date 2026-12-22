// Decides which single video may play: the one that is most visible on screen.
// A video must be 60% visible to start and keeps the stage until it drops
// below 35%, so small scroll movements never stop or restart it.
const START = 0.6
const KEEP = 0.35

const entries = new Map() // element -> { ratio, onActive }
let active = null
let observer = null

function choose() {
  let next = null
  let best = 0
  if (!document.hidden) {
    if (active && (entries.get(active)?.ratio ?? 0) >= KEEP) {
      next = active
      best = entries.get(active).ratio
    }
    for (const [element, { ratio }] of entries) {
      // A newcomer must be clearly more visible to take over.
      if (ratio >= START && ratio > best + (next ? 0.15 : 0)) {
        next = element
        best = ratio
      }
    }
  }
  if (next === active) return
  entries.get(active)?.onActive(false)
  active = next
  entries.get(active)?.onActive(true)
}

export function watchVideo(element, onActive) {
  if (!observer) {
    observer = new IntersectionObserver(
      (changes) => {
        for (const change of changes) {
          const entry = entries.get(change.target)
          if (entry) entry.ratio = change.intersectionRatio
        }
        choose()
      },
      { threshold: [0, 0.2, 0.35, 0.5, 0.6, 0.75, 0.9, 1] },
    )
    document.addEventListener('visibilitychange', choose)
  }
  entries.set(element, { ratio: 0, onActive })
  observer.observe(element)

  return () => {
    observer.unobserve(element)
    entries.delete(element)
    if (active === element) active = null
    choose()
  }
}
