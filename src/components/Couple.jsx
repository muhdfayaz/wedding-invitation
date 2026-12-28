import Reveal from './Reveal'
import { Divider, Floral } from './Ornaments'

export default function Couple({ couple, blessing, arabicBlessing, hostLine, inviteMessage, date, reception }) {
  return (
    <section className="chapter chapter--ivory couple" aria-label="The couple">
      <Floral className="floral--tl" />
      <Floral className="floral--br" />
      <div className="sheet">
        <Reveal as="p" className="eyebrow">Wedding Reception</Reveal>
        <Reveal as="p" className="lede">{blessing}</Reveal>
        <Reveal as="p" className="lede" delay={120}>{hostLine}</Reveal>
        <h2 className="names">
          <Reveal as="span" className="names__one" delay={240}>{couple.groom}</Reveal>
          <Reveal as="span" className="names__amp" delay={420}>&amp;</Reveal>
          <Reveal as="span" className="names__one" delay={600}>{couple.bride}</Reveal>
        </h2>
        <Reveal delay={200}><Divider /></Reveal>
        <Reveal as="p" className="message">{inviteMessage}</Reveal>
        <Reveal as="p" className="dateline">
          <span>{date.weekday}</span>
          <strong>{date.display}</strong>
          <span>{reception.time}</span>
        </Reveal>
        <Reveal as="p" className="arabic-blessing" lang="ar" dir="rtl">{arabicBlessing}</Reveal>
        <Reveal as="a" className="button" href="#reception">View venue & directions</Reveal>
      </div>
    </section>
  )
}
