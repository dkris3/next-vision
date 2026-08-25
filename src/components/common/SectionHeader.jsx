function SectionHeader({ eyebrow, children, note }) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{children}</h2>{note && <p className="heading-note">{note}</p>}</div>
}

export default SectionHeader
