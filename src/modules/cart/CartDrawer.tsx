import { ChevronRight, Minus, Plus, X } from 'lucide-react'
import type { User } from '@/types/auth'
import type { CartItem } from '@/types/cart'
import { money } from '@/utils/currency'

type CartDrawerProps = { open: boolean; items: CartItem[]; subtotal: number; user: User | null; onClose: () => void; onUpdate: (id: string, change: number) => void; onCheckout: () => void }

export function CartDrawer({ open, items, subtotal, user, onClose, onUpdate, onCheckout }: CartDrawerProps) {
  return <><div className={`drawer-backdrop ${open ? 'open' : ''}`} onClick={onClose} /><aside className={`cart-drawer ${open ? 'open' : ''}`}><div className="drawer-head"><div><p className="eyebrow">Your selection</p><h2>Carrito ({items.reduce((total, item) => total + item.quantity, 0)})</h2></div><button className="close" onClick={onClose}><X /></button></div><div className="cart-items">{items.map((item) => <article className="cart-item" key={item.perfume.id}><img src={item.perfume.image} alt="" /><div><p>{item.perfume.brand}</p><h3>{item.perfume.name}</h3><span>{money.format(item.perfume.price)}</span><div className="quantity"><button onClick={() => onUpdate(item.perfume.id, -1)}><Minus size={13} /></button><b>{item.quantity}</b><button onClick={() => onUpdate(item.perfume.id, 1)}><Plus size={13} /></button></div></div></article>)}{!items.length && <div className="cart-empty">Tu cesta todavía no tiene fragancias.<br />Encuentra tu siguiente firma olfativa.</div>}</div><div className="drawer-footer"><div><span>Subtotal</span><strong>{money.format(subtotal)}</strong></div><p>Envío gratis en Ecuador.</p><button className="checkout" disabled={!items.length} onClick={onCheckout}>{user ? 'Realizar pedido' : 'Finalizar compra'} <ChevronRight size={17} /></button></div></aside></>
}
