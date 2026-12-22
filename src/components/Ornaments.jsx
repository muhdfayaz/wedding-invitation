// Hand-drawn SVG decoration. None of it represents a real place or person.

export function Divider() {
  return (
    <svg className="divider" viewBox="0 0 240 24" aria-hidden="true">
      <path d="M4 12H92M148 12H236" />
      <path d="M92 12c8 0 10-7 18-7-3 4-3 10 0 14-8 0-10-7-18-7Z" />
      <path d="M148 12c-8 0-10-7-18-7 3 4 3 10 0 14 8 0 10-7 18-7Z" />
      <path className="divider__gem" d="M120 4l6 8-6 8-6-8Z" />
    </svg>
  )
}

export function Floral({ className = '' }) {
  const leaf = 'M0 0C10-9 24-9 32 0C24 9 10 9 0 0Z'
  const leaves = [
    [22, 150, -62],
    [30, 118, -128],
    [38, 96, -38],
    [56, 70, -104],
    [74, 56, -12],
    [104, 40, -74],
    [126, 32, 14],
    [156, 24, -46],
  ]
  return (
    <svg className={`floral ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      <path className="floral__stem" d="M10 196C14 112 62 40 192 12" />
      <path className="floral__stem" d="M14 150C40 128 70 124 96 134" />
      {leaves.map(([x, y, angle]) => (
        <path key={`${x}-${y}`} className="floral__leaf" d={leaf} transform={`translate(${x} ${y}) rotate(${angle})`} />
      ))}
      {[
        [48, 82, 1],
        [96, 134, 0.7],
        [144, 26, 0.6],
      ].map(([x, y, scale]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
          {[0, 72, 144, 216, 288].map((angle) => (
            <path key={angle} className="floral__petal" d="M0 0C-13-8-12-24 0-23C12-24 13-8 0 0Z" transform={`rotate(${angle})`} />
          ))}
          <circle className="floral__heart" r="4.5" />
        </g>
      ))}
    </svg>
  )
}

// A glowing mehrab arch for the couple's initials, used where no venue photograph
// exists. The arch draws itself when it scrolls into view; a khatam star turns
// slowly behind the monogram and small sparkles twinkle around it.
export function Arch({ monogram }) {
  const sparkles = [
    [38, 96],
    [204, 118],
    [52, 232],
    [192, 246],
    [120, 270],
  ]
  return (
    <svg className="arch" viewBox="0 0 240 300" aria-hidden="true">
      <path className="arch__line" pathLength="1" d="M20 292V128C20 76 70 52 120 12c50 40 100 64 100 116v164Z" />
      <path className="arch__line arch__line--inner" pathLength="1" d="M34 280V132c0-42 42-66 86-101 44 35 86 59 86 101v148Z" />
      <path className="arch__crescent" d="M128 62A15 15 0 1 0 128 90A12 12 0 1 1 128 62Z" />
      <g transform="translate(120 178)">
        <g className="arch__star">
          <rect x="-58" y="-58" width="116" height="116" />
          <rect x="-58" y="-58" width="116" height="116" transform="rotate(45)" />
        </g>
        <circle className="arch__ring" r="74" />
      </g>
      {sparkles.map(([x, y], index) => (
        <path
          key={index}
          className="arch__sparkle"
          style={{ '--i': index }}
          d={`M${x} ${y - 7}Q${x} ${y} ${x + 7} ${y}Q${x} ${y} ${x} ${y + 7}Q${x} ${y} ${x - 7} ${y}Q${x} ${y} ${x} ${y - 7}Z`}
        />
      ))}
      <text x="120" y="190" textAnchor="middle">
        {monogram[0]}
        <tspan className="arch__amp"> & </tspan>
        {monogram[1]}
      </text>
    </svg>
  )
}
