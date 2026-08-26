import { madeProducts, thriftProducts } from '../../data/products'
import { siteConfig } from '../../data/site'
import ProductGrid from '../products/ProductGrid'
import SectionHeader from '../common/SectionHeader'

function Thrift({ mode, onModeChange, onSelect }) {
  const products = mode === 'THRIFT' ? thriftProducts : madeProducts
  return <section className="shop-section" id="thrift"><SectionHeader eyebrow="01 /THE PIECES" note={<>FOUND.<br />CURATED.<br /><strong>ONE OF ONE.</strong></>}>THRIFT</SectionHeader><div className="mode-switch"><button className={mode === 'THRIFT' ? 'active' : ''} onClick={() => onModeChange('THRIFT')}>THRIFT</button><button className={mode === 'MADE' ? 'active' : ''} onClick={() => onModeChange('MADE')}>MADE</button></div><ProductGrid products={products} onSelect={onSelect} /><a className="section-cta" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">SEE MORE ON INSTAGRAM →</a></section>
}

export default Thrift
