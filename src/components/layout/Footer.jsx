import { siteConfig } from '../../data/site'
import SocialLinks from '../common/SocialLinks'

function Footer() {
  return <footer><a className="logo-link" href="#top" aria-label={`${siteConfig.name} home`}><img className="logo" src={siteConfig.logo} alt={siteConfig.name} /></a><p>THRIFT<br />REWORK<br />CREATE<br /><b>ONE OF ONE</b></p><SocialLinks /><a className="footer-cta social-link" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">SEE MORE OF THE VISION →</a><small>© 2026 {siteConfig.name}</small><a href="#top">BACK TO TOP ↑</a></footer>
}

export default Footer
