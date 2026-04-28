import { useState } from "react"
import styles from "../App.module.css"

const INIT = { name: "", price: "", qty: 1 }

export default function ProductForm({ onAdd }) {
  const [form, setForm] = useState(INIT)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.price) return
    onAdd({
      name: form.name,
      price: parseFloat(form.price),
      qty: parseInt(form.qty) || 1
    })
    setForm(INIT)
  }

  const isValid = form.name.trim() && parseFloat(form.price) > 0

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Название товара"
      />
      <input
        name="price"
        type="number"
        min="0"
        step="0.01"
        value={form.price}
        onChange={handleChange}
        placeholder="Цена"
      />
      <input
        name="qty"
        type="number"
        min="1"
        value={form.qty}
        onChange={handleChange}
        placeholder="Кол-во"
      />
      <button type="submit" disabled={!isValid}>
        + Добавить
      </button>
    </form>
  )
}