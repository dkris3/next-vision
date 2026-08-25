import { madeProducts } from '../../data/products'
import { siteConfig } from '../../data/site'
import ProductGrid from '../products/ProductGrid'

function Made({ onSelect }) {
  return <section className="made-section" id="made"><div className="made-intro"><p className="eyebrow">02 / THE MAKING</p><h2>NEXT<br />VISION<br /><i>MADE</i></h2><p>REWORKED.<br /><b>DESIGNED. CREATED.</b></p></div><ProductGrid className="made-products" products={madeProducts} onSelect={onSelect} /><div className="made-stamp">DESIGNED<br />REWORKED<br />CREATED<br />LIMITED</div><a className="section-cta" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">SEE MORE ON INSTAGRAM →</a></section>
}

export default Made
