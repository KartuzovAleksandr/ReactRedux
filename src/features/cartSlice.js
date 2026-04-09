import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  products: [
    { id: 1, name: 'Яблоко', price: 150 },
    { id: 2, name: 'Хлеб', price: 42 },
    { id: 3, name: 'Молоко', price: 84 },
    { id: 4, name: 'Сыр', price: 220 }
  ],
  cart: {} // { [productId]: { id, name, price, qty } }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const p = action.payload // { id }
      const product = state.products.find(x => x.id === p.id)
      if (!product) return
      const existing = state.cart[p.id]
      if (existing) {
        existing.qty += 1
      } else {
        state.cart[p.id] = { id: product.id, name: product.name, price: product.price, qty: 1 }
      }
    },
    removeFromCart(state, action) {
      const id = action.payload.id
      delete state.cart[id]
    },
    increaseQty(state, action) {
      const id = action.payload.id
      if (state.cart[id]) state.cart[id].qty += 1
    },
    decreaseQty(state, action) {
      const id = action.payload.id
      if (state.cart[id]) {
        state.cart[id].qty -= 1
        if (state.cart[id].qty <= 0) delete state.cart[id]
      }
    },
    setQty(state, action) {
      const { id, qty } = action.payload
      if (qty <= 0) {
        delete state.cart[id]
      } else if (state.cart[id]) {
        state.cart[id].qty = qty
      }
    },
    clearCart(state) {
      state.cart = {}
    }
  }
})

export const {
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
  setQty,
  clearCart
} = cartSlice.actions

export default cartSlice.reducer