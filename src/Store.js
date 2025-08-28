import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './components/slice/CartSlice'

export const Store = configureStore({
  reducer: {
    cart: cartReducer,
  },
})