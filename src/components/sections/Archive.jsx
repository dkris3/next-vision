import { archiveItems } from '../../data/archive'

function Archive({ onSelect }) {
  return <section className="archive-section" id="archive"><div className="section-heading"><p className="eyebrow">06 / THE RECORD</p><h2>THE<br /><i>ARCHIVE</i></h2></div><div className="archive-list">{archiveItems.map((item) => <button key={item.id} onClick={() => onSelect({ year: item.year, drop: `DROP ${item.number}`, title: item.title })}><span>{item.year}</span><b>DROP {item.number}</b><strong>{item.title}</strong><small>{item.category} ↗</small></button>)}</div></section>
}

export default Archive
