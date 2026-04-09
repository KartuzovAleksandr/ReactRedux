import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increaseQty, decreaseQty, setQty, removeFromCart, clearCart } from '../features/cartSlice'
import CartItem from './CartItem'

export default function Cart() {
  const cartMap = useSelector(state => state.cart.cart)
  const items = Object.values(cartMap)
  const dispatch = useDispatch()

  const total = items.reduce((s, it) => s + it.price * it.qty, 0)

  return (
    <div className="panel">
      <h2>Корзина</h2>
      {items.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          <div>
            {items.map(it => (
              <CartItem key={it.id} item={it}
                onInc={() => dispatch(increaseQty({ id: it.id }))}
                onDec={() => dispatch(decreaseQty({ id: it.id }))}
                onRemove={() => dispatch(removeFromCart({ id: it.id }))}
                onSetQty={(qty) => dispatch(setQty({ id: it.id, qty }))}
              />
            ))}
          </div>
          <div className="summary">
            <strong>Итого: {total} ₽</strong>
            <button className="clear" onClick={() => dispatch(clearCart())}>Очистить</button>
          </div>
        </>
      )}
    </div>
  )
}