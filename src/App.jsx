import products from './products'
import ProductCard from './ProductCard'

function App() {
  return (
    <div>
      <h1><em>Bienvenue chez éclat d'orient by emmanès.k</em></h1>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default App