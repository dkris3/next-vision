const defaultItems = ['NEXT VISION', 'THRIFT', 'REWORK', 'CREATE', 'ONE OF ONE']

function Marquee({ items = defaultItems, direction = 'left', tone = 'yellow' }) {
  const content = items.map((item, index) => (
    <span className="marquee-item" key={`${item}-${index}`}>
      {item}<b aria-hidden="true">✦</b>
    </span>
  ))

  return (
    <div className={`marquee marquee-${tone} marquee-${direction}`} role="region" aria-label={`${items.join(', ')} marquee`}>
      <div className="marquee-track">
        <div className="marquee-group">{content}</div>
        <div className="marquee-group" aria-hidden="true">{content}</div>
      </div>
    </div>
  )
}

export default Marquee
