import { useEffect, useState } from 'react'
import type { CartItem } from '@/types/cart'
import type { Perfume } from '@/types/catalog'

const storageKey = 'lessence-cart'

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>(() => (JSON.parse(localStorage.getItem(storageKey) ?? '[]') as CartItem[]).filter((item) => Number.isInteger(item.perfume.apiId)))
  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(cart)) }, [cart])
  const addToCart = (perfume: Perfume) => setCart((items) => {
    const current = items.find((item) => item.perfume.id === perfume.id)
    if (current) {
      if (current.quantity >= perfume.stock) return items
      return items.map((item) => item.perfume.id === perfume.id ? { ...item, quantity: item.quantity + 1 } : item)
    }
    return [...items, { perfume, quantity: 1 }]
  })
  const updateQuantity = (id: string, change: number) => setCart((items) => items.flatMap((item) => {
    if (item.perfume.id !== id) return [item]
    const quantity = item.quantity + change
    if (quantity <= 0) return []
    if (quantity > item.perfume.stock) return [item]
    return [{ ...item, quantity }]
  }))
  const clearCart = () => setCart([])
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cart.reduce((total, item) => total + item.perfume.price * item.quantity, 0)
  return { cart, addToCart, updateQuantity, clearCart, totalItems, subtotal }
}
