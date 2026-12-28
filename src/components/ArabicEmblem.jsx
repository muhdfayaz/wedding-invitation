export default function ArabicEmblem({ className = '' }) {
  return (
    <figure className={`arabic-emblem ${className}`}>
      <img src="/arabic-emblem.svg" alt="Interwoven Arabic calligraphy inspired by the couple’s emblem" width="1254" height="1254" />
      <figcaption lang="ar" dir="rtl">إِنْ شَاءَ ٱللَّٰهُ</figcaption>
    </figure>
  )
}
