import Reveal from './Reveal'
import { Divider, Floral } from './Ornaments'

export default function Couple({ couple, greeting, hostLine, inviteMessage, date, verse }) {
  return (
    <section className="chapter chapter--ivory couple" aria-label="The couple">
      <Floral className="floral--tl" />
      <Floral className="floral--br" />
      <div className="sheet">
        <Reveal as="p" className="eyebrow">{greeting}</Reveal>
        <Reveal as="p" className="lede" delay={120}>{hostLine}</Reveal>
        <h2 className="names">
          <Reveal as="span" className="names__one" delay={240}>{couple.groom}</Reveal>
          <Reveal as="span" className="names__parent" delay={320}>{couple.groomParent}</Reveal>
          <Reveal as="span" className="names__home" delay={360}>{couple.groomHome}</Reveal>
          <Reveal as="span" className="names__amp" delay={420}>&amp;</Reveal>
          <Reveal as="span" className="names__one" delay={600}>{couple.bride}</Reveal>
          <Reveal as="span" className="names__parent" delay={680}>{couple.brideParent}</Reveal>
          <Reveal as="span" className="names__home" delay={720}>{couple.brideHome}</Reveal>
        </h2>
        <Reveal delay={200}><Divider /></Reveal>
        <Reveal as="p" className="message">{inviteMessage}</Reveal>
        <Reveal as="p" className="dateline">
          <span>{date.weekday}</span>
          <strong>{date.display}</strong>
          <span>{date.hijri}</span>
        </Reveal>
        <Reveal as="blockquote" className="verse">
          <p>“{verse.text}”</p>
          <cite>{verse.reference}</cite>
        </Reveal>
      </div>
    </section>
  )
}
