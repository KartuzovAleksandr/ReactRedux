import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice.js'

const Store = configureStore({
  reducer: {
    cart: cartReducer
  }
})

export default Store