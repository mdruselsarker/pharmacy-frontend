'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'

const StorefrontContext = createContext(null)

function readStorage(key, fallback) {
  try {
    const value = window.localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function useStorefront() {
  const context = useContext(StorefrontContext)
  if (!context) throw new Error('useStorefront must be used inside StorefrontProvider')
  return context
}

export default function StorefrontProvider({ children }) {
  const router = useRouter()
  const [cartItems, setCartItems] = useState([])
  const [orders, setOrders] = useState([])
  const [bookings, setBookings] = useState([])
  const [profile, setProfile] = useState({ name: '', phone: '' })
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setCartItems(readStorage('pharmaeasy-cart', []))
    setOrders(readStorage('pharmaeasy-orders', []))
    setBookings(readStorage('pharmaeasy-bookings', []))
    setProfile(readStorage('pharmaeasy-profile', { name: '', phone: '' }))
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    window.localStorage.setItem('pharmaeasy-cart', JSON.stringify(cartItems))
    window.localStorage.setItem('pharmaeasy-orders', JSON.stringify(orders))
    window.localStorage.setItem('pharmaeasy-bookings', JSON.stringify(bookings))
    window.localStorage.setItem('pharmaeasy-profile', JSON.stringify(profile))
  }, [cartItems, orders, bookings, profile, hydrated])

  function addToCart(product) {
    setCartItems((items) => {
      const current = items.find((item) => item.id === product.id)
      if (current) return items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      return [...items, { ...product, quantity: 1 }]
    })
  }

  function removeFromCart(productId) {
    setCartItems((items) => items.filter((item) => item.id !== productId))
  }

  function placeOrder(details) {
    const order = {
      id: `PE-${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      status: 'Received · demo',
      items: cartItems,
      total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      ...details,
    }
    setOrders((current) => [order, ...current])
    setCartItems([])
    setProfile((current) => ({ ...current, name: details.name, phone: details.phone }))
    return order
  }

  function saveProfile(nextProfile) {
    setProfile(nextProfile)
  }

  function bookService(details) {
    const booking = {
      id: `BK-${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      status: 'Requested · demo',
      ...details,
    }
    setBookings((current) => [booking, ...current])
    return booking
  }

  function handleSearch(term) {
    const query = term ? `?q=${encodeURIComponent(term)}` : ''
    if (window.location.pathname === '/products') {
      window.dispatchEvent(new CustomEvent('pharmaeasy-search', { detail: term }))
    }
    router.push(`/products${query}`)
  }

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0)
  const contextValue = {
    addToCart,
    bookService,
    bookings,
    cartItems,
    orders,
    placeOrder,
    profile,
    removeFromCart,
    saveProfile,
  }

  return (
    <StorefrontContext.Provider value={contextValue}>
      <Navbar
        cartCount={cartCount}
        cartItems={cartItems}
        orders={orders}
        profile={profile}
        onRemoveCartItem={removeFromCart}
        onPlaceOrder={placeOrder}
        onSaveProfile={saveProfile}
        onSearch={handleSearch}
      />
      {children}
    </StorefrontContext.Provider>
  )
}