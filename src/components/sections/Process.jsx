import { processItems } from '../../data/site'
import SectionHeader from '../common/SectionHeader'

function Process() {
  return <section className="process-section"><SectionHeader eyebrow="04 / HOW IT HAPPENS">THE<br /><i>PROCESS</i></SectionHeader><div className="process-list">{processItems.map(([number, title, text]) => <div className="process-row" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></div>)}</div></section>
}

export default Process
