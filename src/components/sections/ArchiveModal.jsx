function ArchiveModal({ item, onClose }) {
  return <div className="overlay" onClick={onClose}><div className="archive-modal" onClick={(event) => event.stopPropagation()}><button className="close" onClick={onClose}>CLOSE ×</button><p className="eyebrow">{item.year} / {item.drop}</p><h2>{item.title}</h2><p>A recorded moment in the NEXT VISION archive. A collection of pieces found, changed and made next.</p></div></div>
}

export default ArchiveModal
