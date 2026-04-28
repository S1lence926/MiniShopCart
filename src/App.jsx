import { useState } from "react"
import ProductForm from "./components/ProductForm"
import ProductList from "./components/ProductList"
import styles from "./App.module.css"

let nextId = 1

export default function App() {
  const [products, setProducts] = useState([])

  function handleAdd(product) {
    setProducts(prev => [{ ...product, id: nextId++ }, ...prev])
  }

  function handleRemove(id) {
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  function handleInc(id) {
    setProducts(prev =>
      prev.map(p => p.id === id ? { ...p, qty: p.qty + 1 } : p)
    )
  }

  function handleDec(id) {
    setProducts(prev =>
      prev.map(p => p.id === id ? { ...p, qty: Math.max(1, p.qty - 1) } : p)
    )
  }

  const total = products.reduce((sum, p) => sum + p.price * p.qty, 0)

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Mini Shop Cart</h1>
      <ProductForm onAdd={handleAdd} />
      <ProductList
        products={products}
        onRemove={handleRemove}
        onInc={handleInc}
        onDec={handleDec}
      />
      {products.length > 0 && (
        <div className={styles.total}>
          Итого: <strong>{total.toLocaleString()} ₸</strong>
        </div>
      )}
    </div>
  )
}