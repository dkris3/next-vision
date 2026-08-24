function ProductCard({ product, index = 0, onSelect }) {
  return (
    <article className="product-card" onClick={() => onSelect(product)}>
      <div className="product-image">
        <img src={product.image} loading="lazy" alt={product.name} />
        <span className="product-index">{String(index + 1).padStart(2, '0')} / {product.id}</span>
        <span className="view-tag">VIEW ↗</span>
      </div>
      <div className="product-info">
        <span>{product.category} / SIZE {product.size}</span>
        <h3>{product.name}</h3>
        <strong>₱{product.price.toLocaleString()}</strong>
        <small>{product.condition || product.availability}</small>
      </div>
    </article>
  )
}

export default ProductCard
