// Works on absolute instants, so the result is the same in every timezone.
export function timeLeft(targetIso, now = Date.now()) {
  const total = Math.max(0, Math.floor((new Date(targetIso).getTime() - now) / 1000))
  return {
    total,
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  }
}
