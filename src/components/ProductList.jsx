import ProductCard from "./ProductCard"
import styles from "../App.module.css"

export default function ProductList({ products, onRemove, onInc, onDec }) {
  if (products.length === 0) {
    return <p className={styles.empty}>Корзина пуста</p>
  }

  return (
    <ul className={styles.list}>
      {products.map(p => (
        <ProductCard
          key={p.id}
          product={p}
          onRemove={onRemove}
          onInc={onInc}
          onDec={onDec}
        />
      ))}
    </ul>
  )
}