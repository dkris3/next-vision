import { useState } from 'react'
import { brandMarqueeItems, findMarqueeItems, madeMarqueeItems, marqueeItems } from '../data/marquee'
import Archive from '../components/sections/Archive'
import ArchiveModal from '../components/sections/ArchiveModal'
import Feature from '../components/sections/Feature'
import Hero from '../components/sections/Hero'
import Lookbook from '../components/sections/Lookbook'
import Made from '../components/sections/Made'
import Process from '../components/sections/Process'
import Thrift from '../components/sections/Thrift'
import Why from '../components/sections/Why'
import Footer from '../components/layout/Footer'
import MobileMenu from '../components/layout/MobileMenu'
import Navbar from '../components/layout/Navbar'
import Marquee from '../components/common/Marquee'
import ProductModal from '../components/products/ProductModal'

function Home() {
  const [mode, setMode] = useState('THRIFT')
  const [selected, setSelected] = useState(null)
  const [archiveOpen, setArchiveOpen] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  return <main><Navbar onMenuOpen={() => setMenuOpen(true)} />{menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}<Hero /><Marquee items={marqueeItems} /><Thrift mode={mode} onModeChange={setMode} onSelect={setSelected} /><Marquee items={findMarqueeItems} direction="right" tone="black" /><Made onSelect={setSelected} /><Marquee items={madeMarqueeItems} tone="red" /><Feature onSelect={setSelected} /><Process /><Lookbook /><Archive onSelect={setArchiveOpen} /><Why /><Marquee items={brandMarqueeItems} direction="right" tone="white" /><Footer />{selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}{archiveOpen && <ArchiveModal item={archiveOpen} onClose={() => setArchiveOpen(null)} />}</main>
}

export default Home
