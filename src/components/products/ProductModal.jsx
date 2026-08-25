import { siteConfig } from '../../data/site'

function ProductModal({ product, onClose }) {
  return <div className="overlay" onClick={onClose}><div className="product-modal" onClick={(event) => event.stopPropagation()}><button className="close" onClick={onClose}>CLOSE ×</button><img src={product.image} alt={product.name} /><div><p className="eyebrow">{siteConfig.name} / {product.category}</p><h2>{product.name}</h2><p>{product.description}</p><dl><dt>SIZE</dt><dd>{product.size}</dd><dt>CONDITION</dt><dd>{product.condition || product.availability}</dd><dt>PRODUCT ID</dt><dd>{product.id}</dd></dl><a className="view-button" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">VIEW ON INSTAGRAM →</a></div></div></div>
}

export default ProductModal
