import React from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../features/cartSlice'

export default function ProductItem({ product }) {
  const dispatch = useDispatch()
  return (
    <div className="card">
      <div className="card-body">
        <h3>{product.name}</h3>
        <p>Цена: {product.price} ₽</p>
        <button onClick={() => dispatch(addToCart({ id: product.id }))}>Добавить</button>
      </div>
    </div>
  )
}