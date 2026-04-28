import styles from "../App.module.css"

export default function ProductCard({ product, onRemove, onInc, onDec }) {
  const { id, name, price, qty } = product

  return (
    <li className={styles.card}>
      <span className={styles.cardName}>{name}</span>
      <span className={styles.cardPrice}>{price.toLocaleString()} ₸/шт</span>
      <div className={styles.qtyControl}>
        <button onClick={() => onDec(id)}>−</button>
        <span>{qty}</span>
        <button onClick={() => onInc(id)}>+</button>
      </div>
      <span className={styles.subtotal}>
        {(price * qty).toLocaleString()} ₸
      </span>
      <button className={styles.remove} onClick={() => onRemove(id)}>
        ×
      </button>
    </li>
  )
}