function ProductCard({ product }) {
  return (
    <div style={{ border: "1px solid #f7f7f7", padding: "10px", borderRadius: "8px" }}>
      <img src={product.image} alt={product.name} style={{ width: "100%" }} />
      <h3>{product.name}</h3>
      <p>{product.price} Francs cfa</p>
    </div>
  )
}

export default ProductCard