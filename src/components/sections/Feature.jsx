import { thriftProducts } from '../../data/products'

function Feature({ onSelect }) {
  const feature = thriftProducts[3]
  return <section className="feature-section"><div className="feature-image"><img src={feature.image} loading="lazy" alt="Vintage work jacket detail" /><span>← 01 / 01 →</span></div><div className="feature-copy"><p className="eyebrow">03 / FEATURED PIECE</p><h2>ONE<br /><i>OF ONE</i></h2><p className="feature-id">{feature.id} / REWORKED DENIM JACKET</p><p>{feature.description}</p><button className="view-button" onClick={() => onSelect(feature)}>VIEW PIECE ↗</button></div></section>
}

export default Feature
