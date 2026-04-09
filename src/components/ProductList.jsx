import React from 'react'
import { useSelector } from 'react-redux'
import ProductItem from './ProductItem'

export default function ProductList() {
  const products = useSelector(state => state.cart.products)
  return (
    <div className="panel">
      <h2>Продукты</h2>
      <div className="grid">
        {products.map(p => (
          <ProductItem key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}