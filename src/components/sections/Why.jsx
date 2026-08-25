import { whyContent } from '../../data/site'

function Why() {
  return <section className="about-section why-section" id="why"><div className="section-label"><span>{whyContent.number}</span> / {whyContent.label}</div><div className="why-content"><h2>{whyContent.title.map((line, index) => <span className={index === whyContent.title.length - 1 ? 'accent' : ''} key={line}>{line}</span>)}</h2><div className="why-copy">{whyContent.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="why-statement">{whyContent.statement}</div></div></section>
}

export default Why