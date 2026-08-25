import { siteConfig } from '../../data/site'

function SocialLinks({ className = '' }) {
  return (
    <div className={`footer-socials ${className}`}>
      <a className="social-link" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${siteConfig.name} on Instagram`}><span>INSTAGRAM</span><small>@nxtvsn</small></a>
      <a className="social-link" href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label={`${siteConfig.name} on Facebook`}><span>FACEBOOK</span><small>{siteConfig.name}</small></a>
    </div>
  )
}

export default SocialLinks
