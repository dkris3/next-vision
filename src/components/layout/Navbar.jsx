import { navigationItems } from '../../data/navigation'
import { siteConfig } from '../../data/site'

function Navbar({ onMenuOpen }) {
  const scrollToSection = (event, target) => { event.preventDefault(); document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' }) }
  return <header className="nav"><a className="logo-link" href="#top" aria-label={`${siteConfig.name} home`}><img className="logo" src={siteConfig.logo} alt={siteConfig.name} /></a><nav>{navigationItems.map((item) => <a key={item.target} href={`#${item.target}`} onClick={(event) => scrollToSection(event, item.target)}>{item.label}</a>)}</nav><button className="menu-button" onClick={onMenuOpen}>MENU <i>+</i></button></header>
}

export default Navbar
