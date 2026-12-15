import { useCallback, useEffect, useMemo, useReducer } from 'react'
import products from '../data/products.json'
import { CartContext } from './cartContextInstance'
import {
  addCartItem,
  getCartTotals,
  loadCartFromStorage,
  removeCartItem,
  saveCartToStorage,
  updateCartItemQuantity,
} from '../utils/cartHelpers'

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: addCartItem(
          state.items,
          action.payload.product,
          action.payload.selectedWeight,
          action.payload.quantity,
          products
        ),
      }
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: updateCartItemQuantity(
          state.items,
          action.payload.productId,
          action.payload.selectedWeight,
          action.payload.quantity
        ),
      }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: removeCartItem(
          state.items,
          action.payload.productId,
          action.payload.selectedWeight
        ),
      }
    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
      }
    default:
      return state
  }
}

function initCartState() {
  return {
    items: loadCartFromStorage(products),
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, initCartState)

  useEffect(() => {
    saveCartToStorage(state.items)
  }, [state.items])

  const addItem = useCallback((product, selectedWeight, quantity = 1) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: { product, selectedWeight, quantity },
    })
  }, [])

  const updateQuantity = useCallback((productId, selectedWeight, quantity) => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { productId, selectedWeight, quantity },
    })
  }, [])

  const removeItem = useCallback((productId, selectedWeight) => {
    dispatch({
      type: 'REMOVE_ITEM',
      payload: { productId, selectedWeight },
    })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' })
  }, [])

  const { totalQuantity, subtotal } = useMemo(
    () => getCartTotals(state.items),
    [state.items]
  )

  const value = useMemo(
    () => ({
      items: state.items,
      totalQuantity,
      subtotal,
      grandTotal: subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [state.items, totalQuantity, subtotal, addItem, updateQuantity, removeItem, clearCart]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
