"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"

interface CartItem {
  id: number | string // Allow string for domain names
  name: string
  price: string // Price is stored as a formatted string
  currency: string
  image_url: string
  quantity: number
  selectedOptions?: { [key: string]: string }
}

interface CartState {
  items: CartItem[]
  totalItems: number
  totalPrice: number
}

type CartAction =
  | { type: "ADD_ITEM"; payload: Omit<CartItem, "quantity"> }
  | { type: "REMOVE_ITEM"; payload: number | string } // Allow string for domain names
  | { type: "UPDATE_QUANTITY"; payload: { id: number | string; quantity: number } } // Allow string for domain names
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; payload: CartState }

const initialState: CartState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      console.log("[v0] Adding item to cart:", action.payload.name)
      console.log("[v0] Item price string:", action.payload.price)

      const existingItem = state.items.find(
        (item) =>
          item.id === action.payload.id &&
          JSON.stringify(item.selectedOptions) === JSON.stringify(action.payload.selectedOptions),
      )

      let newItems: CartItem[]
      if (existingItem) {
        newItems = state.items.map((item) =>
          item.id === action.payload.id &&
          JSON.stringify(item.selectedOptions) === JSON.stringify(action.payload.selectedOptions)
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      } else {
        newItems = [...state.items, { ...action.payload, quantity: 1 }]
      }

      const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0)
      const totalPrice = newItems.reduce((sum, item) => {
        const priceString = String(item.price)
          .replace(/[^0-9.-]+/g, "")
          .replace(/^\.+/, "")
        const price = Number.parseFloat(priceString) || 0
        console.log(
          `[v0] Item: ${item.name}, Price string: ${item.price}, Parsed price: ${price}, Quantity: ${item.quantity}`,
        )
        return sum + price * item.quantity
      }, 0)

      console.log("[v0] Cart total items:", totalItems)
      console.log("[v0] Cart total price:", totalPrice)

      return {
        items: newItems,
        totalItems,
        totalPrice,
      }
    }

    case "REMOVE_ITEM": {
      const newItems = state.items.filter((item) => item.id !== action.payload)
      const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0)
      const totalPrice = newItems.reduce((sum, item) => {
        const priceString = String(item.price)
          .replace(/[^0-9.-]+/g, "")
          .replace(/^\.+/, "")
        const price = Number.parseFloat(priceString) || 0
        return sum + price * item.quantity
      }, 0)

      console.log("[v0] Removed item from cart, new total:", totalPrice)

      return {
        items: newItems,
        totalItems,
        totalPrice,
      }
    }

    case "UPDATE_QUANTITY": {
      const newItems = state.items
        .map((item) =>
          item.id === action.payload.id ? { ...item, quantity: Math.max(0, action.payload.quantity) } : item,
        )
        .filter((item) => item.quantity > 0)

      const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0)
      const totalPrice = newItems.reduce((sum, item) => {
        const priceString = String(item.price)
          .replace(/[^0-9.-]+/g, "")
          .replace(/^\.+/, "")
        const price = Number.parseFloat(priceString) || 0
        return sum + price * item.quantity
      }, 0)

      console.log("[v0] Updated quantity, new total:", totalPrice)

      return {
        items: newItems,
        totalItems,
        totalPrice,
      }
    }

    case "CLEAR_CART":
      return initialState

    case "LOAD_CART":
      return action.payload

    default:
      return state
  }
}

interface CartContextType {
  state: CartState
  addItem: (item: Omit<CartItem, "quantity">) => void
  removeItem: (id: number | string) => void
  updateQuantity: (id: number | string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export { CartContext }

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  useEffect(() => {
    const savedCart = localStorage.getItem("shopping-cart")
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart)
        dispatch({ type: "LOAD_CART", payload: parsedCart })
      } catch (error) {
        console.error("Error loading cart from localStorage:", error)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("shopping-cart", JSON.stringify(state))
  }, [state])

  const addItem = (item: Omit<CartItem, "quantity">) => {
    dispatch({ type: "ADD_ITEM", payload: item })
  }

  const removeItem = (id: number | string) => {
    dispatch({ type: "REMOVE_ITEM", payload: id })
  }

  const updateQuantity = (id: number | string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })
  }

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" })
  }

  return (
    <CartContext.Provider value={{ state, addItem, removeItem, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
