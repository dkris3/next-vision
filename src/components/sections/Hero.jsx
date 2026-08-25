import { heroContent, siteConfig } from '../../data/site'
import { featureImage } from '../../data/lookbook'

function Hero() {
  return <section className="hero-section" id="top"><div className="hero-copy"><p className="eyebrow">{heroContent.eyebrow}</p><h1>NEXT<br /><em>VISION</em></h1><p className="hero-statement">{heroContent.statement[0]}<br />{heroContent.statement[1]}<br /><span>{heroContent.statement[2]}</span></p></div><div className="hero-photo"><img src={featureImage} alt={`${siteConfig.name} portrait in denim and cap`} /><b className="burst">ONE<br />OF<br />ONE</b><span className="photo-label">CURATED THRIFT / 001</span></div><div className="hero-meta"><span>EST. 2026</span><span>{siteConfig.tagline}</span><span>SCROLL TO EXPLORE ↓</span></div></section>
}

export default Hero
