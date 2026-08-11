import { request, type ListResponse } from '@/services/http'
import type { CustomerOrder, CustomerPayload, OrderResponse } from '@/types/order'

type ApiCustomer = { id_cliente: number }
type ApiOrder = { id_pedido: number; fecha_pedido: string; total: number | string; estado_pedido: string }
type ApiOrderDetail = { id_producto: number; cantidad: number; precio_unitario: number | string; subtotal: number | string }
type ApiProduct = { id_producto: number; id_marca: number; nombre: string }
type ApiBrand = { id_marca: number; nombre: string }

export async function createCustomer(customer: CustomerPayload): Promise<{ id_cliente: number }> {
  return request<{ id_cliente: number }>('/clientes/', { method: 'POST', body: JSON.stringify(customer) })
}

export async function createOrder(idCliente: number, details: Array<{ id_producto: number; cantidad: number }>): Promise<OrderResponse> {
  return request<OrderResponse>('/pedidos/', {
    method: 'POST',
    body: JSON.stringify({ id_cliente: idCliente, costo_envio: 0, descuento: 0, observacion: 'Pedido realizado desde L’Essence.', detalles: details }),
  })
}

export async function fetchOrdersForEmail(email: string): Promise<CustomerOrder[]> {
  const [customers, products, brands] = await Promise.all([
    request<ListResponse<ApiCustomer>>(`/clientes/?email=${encodeURIComponent(email)}&limit=100`),
    request<ListResponse<ApiProduct>>('/productos/?limit=100'),
    request<ListResponse<ApiBrand>>('/marcas/?limit=100'),
  ])
  const productById = new Map(products.items.map((product) => [product.id_producto, product]))
  const brandById = new Map(brands.items.map((brand) => [brand.id_marca, brand.nombre]))
  const orderLists = await Promise.all(customers.items.map((customer) => request<ListResponse<ApiOrder>>(`/pedidos/?id_cliente=${customer.id_cliente}&limit=100`)))
  const orders = orderLists.flatMap((list) => list.items)
  const withDetails = await Promise.all(orders.map(async (order) => {
    const details = await request<ApiOrderDetail[]>(`/pedidos/${order.id_pedido}/detalles`)
    return {
      ...order,
      itemCount: details.reduce((total, detail) => total + detail.cantidad, 0),
      details: details.map((detail) => {
        const product = productById.get(detail.id_producto)
        return { idProducto: detail.id_producto, name: product?.nombre ?? `Producto #${detail.id_producto}`, brand: product ? brandById.get(product.id_marca) ?? 'L’Essence' : 'Producto no disponible', quantity: detail.cantidad, unitPrice: Number(detail.precio_unitario), subtotal: Number(detail.subtotal) }
      }),
    }
  }))
  return withDetails.sort((first, second) => new Date(second.fecha_pedido).getTime() - new Date(first.fecha_pedido).getTime())
}
