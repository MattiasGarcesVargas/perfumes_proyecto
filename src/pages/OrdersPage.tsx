import { ArrowLeft } from 'lucide-react'
import { useEffect, useState } from 'react'
import { fetchOrdersForEmail } from '@/services/orderService'
import type { CustomerOrder } from '@/types/order'
import { money } from '@/utils/currency'

export function OrdersPage({ email, onBack }: { email: string; onBack: () => void }) {
  const [orders, setOrders] = useState<CustomerOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null)
  useEffect(() => { void fetchOrdersForEmail(email).then(setOrders).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'No se pudieron obtener tus pedidos.')).finally(() => setLoading(false)) }, [email])
  return <main className="orders-page"><header className="topbar"><button className="wordmark" onClick={onBack}>L’ESSENCE<span>®</span></button><button className="back-link checkout-back" onClick={onBack}><ArrowLeft size={16} /> Volver a la tienda</button></header><section className="orders-content"><p className="eyebrow">Your account</p><h1>Mis pedidos</h1><p className="orders-lede">Historial de compras de {email}.</p>{loading && <div className="orders-state">Cargando tus pedidos...</div>}{error && <div className="orders-state form-error">{error}</div>}{!loading && !error && !orders.length && <div className="orders-state">Aún no has realizado ningún pedido.</div>}<div className="orders-list">{orders.map((order) => <article className="order-card" key={order.id_pedido}><div className="order-row"><div><p>Pedido #{order.id_pedido}</p><h2>{new Date(order.fecha_pedido).toLocaleDateString('es-EC', { day: '2-digit', month: 'long', year: 'numeric' })}</h2></div><span className="order-status">{order.estado_pedido}</span><span>{order.itemCount} {order.itemCount === 1 ? 'artículo' : 'artículos'}</span><strong>{money.format(Number(order.total))}</strong><button className="order-detail-trigger" onClick={() => setExpandedOrder((current) => current === order.id_pedido ? null : order.id_pedido)}>{expandedOrder === order.id_pedido ? 'Ocultar detalle' : 'Ver detalle'}</button></div>{expandedOrder === order.id_pedido && <div className="order-details"><p className="eyebrow">Detalle del pedido #{order.id_pedido}</p>{order.details.map((detail) => <article key={detail.idProducto}><div><p>{detail.brand} · Producto #{detail.idProducto}</p><h3>{detail.name}</h3></div><span>{detail.quantity} × {money.format(detail.unitPrice)}</span><strong>{money.format(detail.subtotal)}</strong></article>)}</div>}</article>)}</div></section></main>
}
