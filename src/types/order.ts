export type CustomerPayload = {
  nombres: string
  apellidos: string
  telefono: string
  email: string
  direccion: string
  ciudad: string
}

export type OrderResponse = { id_pedido: number; total: number | string }

export type CustomerOrderDetail = {
  idProducto: number
  name: string
  brand: string
  quantity: number
  unitPrice: number
  subtotal: number
}

export type CustomerOrder = {
  id_pedido: number
  fecha_pedido: string
  total: number | string
  estado_pedido: string
  itemCount: number
  details: CustomerOrderDetail[]
}
