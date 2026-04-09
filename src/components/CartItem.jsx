import React from 'react'

export default function CartItem({ item, onInc, onDec, onRemove, onSetQty }) {
  return (
    <div className="cart-row">
      <div className="cart-info">
        <div className="cart-name">{item.name}</div>
        <div>Цена: {item.price} ₽</div>
      </div>
      <div className="cart-controls">
        <button onClick={onDec}>-</button>
        <input
          type="number"
          value={item.qty}
          min="1"
          onChange={(e) => {
            const v = parseInt(e.target.value || '0', 10)
            if (!isNaN(v)) onSetQty(v)
          }}
        />
        <button onClick={onInc}>+</button>
        <div className="cart-sum">{item.price * item.qty} ₽</div>
        <button className="remove" onClick={onRemove}>Удалить</button>
      </div>
    </div>
  )
}