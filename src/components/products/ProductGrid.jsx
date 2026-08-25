import ProductCard from './ProductCard'

function ProductGrid({ products, onSelect, className = '' }) {
  return <div className={`product-grid ${className}`.trim()}>{products.map((product, index) => <ProductCard key={product.id} product={product} index={index} onSelect={onSelect} />)}</div>
}

export default ProductGrid
