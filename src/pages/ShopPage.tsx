import type { RefObject } from 'react'
import { CartDrawer } from '@/modules/cart/CartDrawer'
import { CatalogSection } from '@/modules/catalog/CatalogSection'
import { ProductDetailModal } from '@/modules/catalog/ProductDetailModal'
import { Toast } from '@/modules/feedback/Toast'
import { Footer } from '@/modules/layout/Footer'
import { Header } from '@/modules/layout/Header'
import { Hero } from '@/modules/layout/Hero'
import type { ToastState } from '@/app/types'
import type { User } from '@/types/auth'
import type { CartItem } from '@/types/cart'
import type { Perfume } from '@/types/catalog'

type ShopPageProps = {
  user: User | null; search: string; totalItems: number; profileOpen: boolean; drawerOpen: boolean; heroRef: RefObject<HTMLElement | null>; categories: string[]; collection: string; perfumes: Perfume[]; selected: Perfume | null; cart: CartItem[]; subtotal: number; toast: ToastState
  onSearchChange: (value: string) => void; onProfileOpenChange: (open: boolean) => void; onLogin: () => void; onLogout: () => void; onOrders: () => void; onCartOpen: () => void; onCartClose: () => void; onHome: () => void; onCollectionChange: (collection: string) => void; onSelect: (perfume: Perfume | null) => void; onAdd: (perfume: Perfume) => void; onUpdateQuantity: (id: string, change: number) => void; onCheckout: () => void
}

export function ShopPage(props: ShopPageProps) {
  return <main><Header user={props.user} search={props.search} totalItems={props.totalItems} profileOpen={props.profileOpen} onSearchChange={props.onSearchChange} onProfileOpenChange={props.onProfileOpenChange} onLogin={props.onLogin} onLogout={props.onLogout} onOrders={props.onOrders} onCart={props.onCartOpen} onHome={props.onHome} /><Hero heroRef={props.heroRef} /><section className="intro" id="editorial"><p className="eyebrow">A curated edit</p><h2>No elegimos aromas.<br /><i>Elegimos recuerdos.</i></h2><p>Una selección personal de casas árabes, diseñadores contemporáneos y perfumería de autor.</p></section><CatalogSection categories={props.categories} collection={props.collection} perfumes={props.perfumes} onCollectionChange={props.onCollectionChange} onSelect={props.onSelect} onAdd={props.onAdd} /><Footer />{props.selected && <ProductDetailModal perfume={props.selected} onClose={() => props.onSelect(null)} onAdd={props.onAdd} />}<CartDrawer open={props.drawerOpen} items={props.cart} subtotal={props.subtotal} user={props.user} onClose={props.onCartClose} onUpdate={props.onUpdateQuantity} onCheckout={props.onCheckout} /><Toast toast={props.toast} /></main>
}
