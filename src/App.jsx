import { useState } from 'react'
import { heroImage, lookbookImages, madeProducts, thriftProducts } from './data/products'
import logo from './pic/nx-logo.jpg'
import Marquee from './components/Marquee'
import ProductCard from './components/ProductCard'
import './App.css'

function App() {
  const [mode, setMode] = useState('THRIFT')
  const [selected, setSelected] = useState(null)
  const [cart, setCart] = useState([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [archiveOpen, setArchiveOpen] = useState(null)
  const products = mode === 'THRIFT' ? thriftProducts : madeProducts
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)

  const addToCart = (product) => {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id)
      return existing
        ? items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { ...product, quantity: 1 }]
    })
    setSelected(null)
    setCartOpen(true)
  }

  const updateQuantity = (id, delta) => setCart((items) => items.map((item) => item.id === id ? { ...item, quantity: item.quantity + delta } : item).filter((item) => item.quantity > 0))

  return (
    <main>
      <header className="nav"><a className="logo" href="#top" aria-label="NEXT VISION home"><img src={logo} alt="NEXT VISION" /></a><nav>{['SHOP', 'MADE', 'LOOKBOOK', 'ARCHIVE', 'ABOUT'].map((link) => <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>)}</nav><button className="cart-button" onClick={() => setCartOpen(true)}>CART ({cartCount})</button><button className="menu-button" onClick={() => setMenuOpen(true)}>MENU <i>+</i></button></header>
      {menuOpen && <div className="mobile-menu"><button className="close" onClick={() => setMenuOpen(false)}>CLOSE ×</button><div>{['SHOP', 'MADE', 'LOOKBOOK', 'ARCHIVE', 'ABOUT'].map((link) => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{link}</a>)}<a className="social-link" href="https://www.instagram.com/nxtvsn/" target="_blank" rel="noopener noreferrer" aria-label="NEXT VISION on Instagram">INSTAGRAM</a><a className="social-link" href="https://www.facebook.com/profile.php?id=100090529754600&ref=NONE_xav_ig_profile_page_web#" target="_blank" rel="noopener noreferrer" aria-label="NEXT VISION on Facebook">FACEBOOK</a><button onClick={() => { setCartOpen(true); setMenuOpen(false) }}>CART ({cartCount})</button></div><small>EST. 2026 / FIND SOMETHING WITH A STORY</small></div>}

      <section className="hero-section" id="top"><div className="hero-copy"><p className="eyebrow">INDEPENDENT CLOTHING BRAND / MANILA — 2026</p><h1>NEXT<br /><em>VISION</em></h1><p className="hero-statement">WE FIND IT.<br />WE CHANGE IT.<br /><span>WE MAKE IT NEXT.</span></p></div><div className="hero-photo"><img src={heroImage} alt="NEXT VISION portrait in denim and cap" /><b className="burst">ONE<br />OF<br />ONE</b><span className="photo-label">CURATED THRIFT / 001</span></div><div className="hero-meta"><span>EST. 2026</span><span>THRIFT / REWORKED / ORIGINAL</span><span>SCROLL TO EXPLORE ↓</span></div></section>
      <Marquee />

      <section className="shop-section" id="shop"><div className="section-heading"><p className="eyebrow">01 / THE FIND</p><h2>THRIFT</h2><p className="heading-note">FOUND.<br />CURATED.<br /><strong>READY.</strong></p></div><div className="mode-switch"><button className={mode === 'THRIFT' ? 'active' : ''} onClick={() => setMode('THRIFT')}>THRIFT</button><button className={mode === 'MADE' ? 'active' : ''} onClick={() => setMode('MADE')}>MADE</button></div><div className="product-grid">{products.map((product, index) => <ProductCard product={product} index={index} onSelect={setSelected} key={product.id} />)}</div></section>
      <Marquee items={['FOUND', 'CURATED', 'SECONDHAND', 'VINTAGE', 'ONE OF ONE']} direction="right" tone="black" />

      <section className="made-section" id="made"><div className="made-intro"><p className="eyebrow">02 / THE MAKING</p><h2>NEXT<br />VISION<br /><i>MADE</i></h2><p>NOT JUST FOUND.<br /><b>MADE.</b></p></div><div className="made-products product-grid">{madeProducts.map((product, index) => <ProductCard product={product} index={index} onSelect={setSelected} key={product.id} />)}</div><div className="made-stamp">DESIGNED<br />REWORKED<br />CREATED<br />LIMITED</div></section>
      <Marquee items={['DESIGNED', 'REWORKED', 'CREATED', 'LIMITED', 'NEXT VISION MADE']} tone="red" />
      <section className="feature-section"><div className="feature-image"><img src={thriftProducts[3].image} loading="lazy" alt="Vintage work jacket detail" /><span>← 01 / 01 →</span></div><div className="feature-copy"><p className="eyebrow">03 / FEATURED PIECE</p><h2>ONE<br /><i>OF ONE</i></h2><p className="feature-id">NV-004 / REWORKED DENIM JACKET</p><p>Built from a found silhouette and pushed somewhere new. No repeats. No restocks.</p><div className="feature-price">₱2,800 <button onClick={() => setSelected(thriftProducts[3])}>VIEW PIECE ↗</button></div></div></section>

      <section className="process-section"><div className="section-heading"><p className="eyebrow">04 / HOW IT HAPPENS</p><h2>THE<br /><i>PROCESS</i></h2></div><div className="process-list">{[['01', 'FIND', 'We search for garments with potential.'], ['02', 'SELECT', 'Every piece is curated individually.'], ['03', 'REWORK', 'Some garments are cut, altered, patched or redesigned.'], ['04', 'CREATE', 'Original pieces developed from concept to garment.'], ['05', 'RELEASE', 'Limited pieces released in small quantities.']].map(([number, title, text]) => <div className="process-row" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></div>)}</div></section>
      <section className="lookbook" id="lookbook"><div className="lookbook-title"><p className="eyebrow">05 / VISUAL DIARY</p><h2>LOOK<br /><i>BOOK</i></h2></div><div className="lookbook-images"><figure><img src={lookbookImages[0]} loading="lazy" alt="NEXT VISION pop-up storefront" /><figcaption>LOOK 001 / THE POP-UP</figcaption></figure><figure><img src={lookbookImages[1]} loading="lazy" alt="NEXT VISION garment detail" /><figcaption>LOOK 002 / FOUND</figcaption></figure><figure><img src={lookbookImages[2]} loading="lazy" alt="NEXT VISION night portrait" /><figcaption>LOOK 003 / AFTER DARK</figcaption></figure></div></section>
      <section className="archive-section" id="archive"><div className="section-heading"><p className="eyebrow">06 / THE RECORD</p><h2>THE<br /><i>ARCHIVE</i></h2></div><div className="archive-list">{['FIRST VISION', 'FOUND OBJECTS', 'REWORKED', 'AFTER DARK', 'ONE OF ONE'].map((title, index) => <button key={title} onClick={() => setArchiveOpen({ year: '2026', drop: `DROP 00${index + 1}`, title })}><span>2026</span><b>DROP 00{index + 1}</b><strong>{title}</strong><small>{index % 2 ? 'REWORK' : 'THRIFT'} ↗</small></button>)}</div></section>
      <section className="about-section" id="about"><p className="eyebrow">07 / THE WHY</p><h2>WE BELIEVE<br />CLOTHES<br />SHOULD HAVE<br /><i>A SECOND LIFE.</i></h2><div><p>NEXT VISION is a thrift and independent clothing label built around finding, reworking and creating pieces that feel different.</p><p>We believe the best clothes don't always come from a new collection. Sometimes they're already out there. You just have to see them differently.</p></div><strong>THRIFT / REWORK / CREATE / REPEAT</strong></section>
      <Marquee items={['THRIFT', 'REWORK', 'CREATE', 'REPEAT', 'NEXT VISION']} direction="right" tone="white" />
      <footer><a className="logo" href="#top" aria-label="NEXT VISION home"><img src={logo} alt="NEXT VISION" /></a><p>THRIFT<br />REWORK<br />CREATE<br /><b>ONE OF ONE</b></p><div className="footer-socials"><a className="social-link" href="https://www.instagram.com/nxtvsn/" target="_blank" rel="noopener noreferrer" aria-label="NEXT VISION on Instagram"><span>INSTAGRAM</span><small>@nxtvsn</small></a><a className="social-link" href="https://www.facebook.com/profile.php?id=100090529754600&ref=NONE_xav_ig_profile_page_web#" target="_blank" rel="noopener noreferrer" aria-label="NEXT VISION on Facebook"><span>FACEBOOK</span><small>NEXT VISION</small></a></div><small>© 2026 NEXT VISION</small><a href="#top">BACK TO TOP ↑</a></footer>

      {selected && <div className="overlay" onClick={() => setSelected(null)}><div className="product-modal" onClick={(event) => event.stopPropagation()}><button className="close" onClick={() => setSelected(null)}>CLOSE ×</button><img src={selected.image} alt={selected.name} /><div><p className="eyebrow">{selected.id} / {selected.category}</p><h2>{selected.name}</h2><p>{selected.description}</p><dl><dt>SIZE</dt><dd>{selected.size}</dd><dt>CONDITION</dt><dd>{selected.condition || selected.availability}</dd><dt>PRICE</dt><dd>₱{selected.price.toLocaleString()}</dd></dl><button className="add-button" onClick={() => addToCart(selected)}>ADD TO CART +</button></div></div></div>}
      {archiveOpen && <div className="overlay" onClick={() => setArchiveOpen(null)}><div className="archive-modal" onClick={(event) => event.stopPropagation()}><button className="close" onClick={() => setArchiveOpen(null)}>CLOSE ×</button><p className="eyebrow">{archiveOpen.year} / {archiveOpen.drop}</p><h2>{archiveOpen.title}</h2><p>A recorded moment in the NEXT VISION archive. A collection of pieces found, changed and made next.</p></div></div>}
      {cartOpen && <aside className="cart-drawer"><button className="close" onClick={() => setCartOpen(false)}>CLOSE ×</button><p className="eyebrow">YOUR SELECTION</p><h2>CART ({cartCount})</h2>{cart.length === 0 ? <p className="empty">Nothing here yet.<br />The good stuff is still out there.</p> : <>{cart.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt="" /><div><b>{item.name}</b><small>{item.id} / ₱{item.price.toLocaleString()}</small><div><button onClick={() => updateQuantity(item.id, -1)}>-</button> {item.quantity} <button onClick={() => updateQuantity(item.id, 1)}>+</button></div></div></div>)}<div className="cart-total"><span>SUBTOTAL</span><b>₱{subtotal.toLocaleString()}</b></div><button className="add-button">CHECKOUT ↗</button></>}</aside>}
    </main>
  )
}

export default App
