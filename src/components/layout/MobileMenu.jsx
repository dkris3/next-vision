import { navigationItems } from '../../data/navigation'
import { siteConfig } from '../../data/site'

function MobileMenu({ onClose }) {
  const navigateToSection = (event, target) => { event.preventDefault(); onClose(); document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' }) }
  return <div className="mobile-menu"><button className="close" onClick={onClose}>CLOSE ×</button><div>{navigationItems.map((item) => <a key={item.target} href={`#${item.target}`} onClick={(event) => navigateToSection(event, item.target)}>{item.label}</a>)}<a className="social-link" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${siteConfig.name} on Instagram`}>INSTAGRAM</a><a className="social-link" href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label={`${siteConfig.name} on Facebook`}>FACEBOOK</a></div><small>EST. 2026 / FIND SOMETHING WITH A STORY</small></div>
}

export default MobileMenu
