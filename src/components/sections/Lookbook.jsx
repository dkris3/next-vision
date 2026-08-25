import { lookbookItems } from '../../data/lookbook'
import { siteConfig } from '../../data/site'

function Lookbook() {
  return <section className="lookbook" id="lookbook"><div className="lookbook-title"><p className="eyebrow">05 / VISUAL DIARY</p><h2>LOOK<br /><i>BOOK</i></h2></div><div className="lookbook-images">{lookbookItems.map((item) => <figure key={item.id}><img src={item.image} loading="lazy" alt={`${siteConfig.name} ${item.title.toLowerCase()}`} /><figcaption>{item.title}</figcaption></figure>)}</div><a className="section-cta" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">FOLLOW THE VISION →</a></section>
}

export default Lookbook
