import { useEffect, useState } from 'react'
import type { View } from '@/app/types'
import { useCart } from '@/hooks/useCart'
import { useCatalog } from '@/hooks/useCatalog'
import { useHeroAnimation } from '@/hooks/useHeroAnimation'
import { useSessionUser } from '@/hooks/useSessionUser'
import { useToast } from '@/hooks/useToast'
import { CheckoutPage } from '@/pages/CheckoutPage'
import { LoginPage } from '@/pages/LoginPage'
import { OrdersPage } from '@/pages/OrdersPage'
import { ShopPage } from '@/pages/ShopPage'
import { createCustomer, createOrder } from '@/services/orderService'
import { sessionExpiredEvent } from '@/services/sessionStorage'
import type { Perfume } from '@/types/catalog'
import type { CustomerPayload } from '@/types/order'
import '@/App.css'

export default function App() {
  const { catalog, categories, refreshCatalog } = useCatalog()
  const { cart, addToCart, updateQuantity, clearCart, totalItems, subtotal } = useCart()
  const { user, startSession, signOut } = useSessionUser()
  const { toast, showToast } = useToast()
  const [view, setView] = useState<View>('shop')
  const [collection, setCollection] = useState('Todo')
  const [search, setSearch] = useState('')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [selected, setSelected] = useState<Perfume | null>(null)
  const [placingOrder, setPlacingOrder] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const heroRef = useHeroAnimation(view === 'shop')

  useEffect(() => {
    const handleSessionExpired = () => {
      setDrawerOpen(false)
      setProfileOpen(false)
      setSelected(null)
      setView('login')
      showToast('Tu sesión expiró. Inicia sesión nuevamente.')
    }
    window.addEventListener(sessionExpiredEvent, handleSessionExpired)
    return () => window.removeEventListener(sessionExpiredEvent, handleSessionExpired)
  }, [showToast])

  const visibleCatalog = catalog.filter((perfume) => (collection === 'Todo' || perfume.collection === collection) && `${perfume.name} ${perfume.brand}`.toLowerCase().includes(search.toLowerCase()))
  const handleAddToCart = (perfume: Perfume) => { addToCart(perfume); setDrawerOpen(true); showToast(`${perfume.name} se añadió a tu selección.`) }
  const handleLogout = async () => { await signOut(); setProfileOpen(false); showToast('Tu sesión se cerró correctamente.') }
  const startCheckout = () => {
    if (!cart.length) return
    if (!user) { setDrawerOpen(false); setView('login'); return }
    setDrawerOpen(false); setView('checkout')
  }
  const placeOrder = async (customer: CustomerPayload) => {
    setPlacingOrder(true)
    try {
      const createdCustomer = await createCustomer(customer)
      const order = await createOrder(createdCustomer.id_cliente, cart.map((item) => ({ id_producto: item.perfume.apiId, cantidad: item.quantity })))
      clearCart(); setView('shop'); showToast(`Pedido #${order.id_pedido} realizado con éxito.`)
      try { await refreshCatalog() } catch { /* The order is complete even if stock refresh fails. */ }
    } finally { setPlacingOrder(false) }
  }

  if (view === 'login') return <LoginPage toast={toast} onBack={() => setView('shop')} onLogin={(loginResult) => { startSession(loginResult); setView('shop'); setDrawerOpen(true); showToast(`Bienvenido, ${loginResult.user.nombre}.`) }} />
  if (view === 'checkout') return <CheckoutPage email={user?.email ?? ''} items={cart} subtotal={subtotal} placingOrder={placingOrder} onBack={() => { setView('shop'); setDrawerOpen(true) }} onPlaceOrder={placeOrder} />
  if (view === 'orders') return <OrdersPage email={user?.email ?? ''} onBack={() => setView('shop')} />

  return <ShopPage user={user} search={search} totalItems={totalItems} profileOpen={profileOpen} drawerOpen={drawerOpen} heroRef={heroRef} categories={categories} collection={collection} perfumes={visibleCatalog} selected={selected} cart={cart} subtotal={subtotal} toast={toast} onSearchChange={setSearch} onProfileOpenChange={setProfileOpen} onLogin={() => setView('login')} onLogout={() => void handleLogout()} onOrders={() => user ? setView('orders') : setView('login')} onCartOpen={() => setDrawerOpen(true)} onCartClose={() => setDrawerOpen(false)} onHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })} onCollectionChange={setCollection} onSelect={setSelected} onAdd={handleAddToCart} onUpdateQuantity={updateQuantity} onCheckout={startCheckout} />
}
