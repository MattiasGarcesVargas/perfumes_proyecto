import { request, type ListResponse } from '@/services/http'
import { imageForProduct } from '@/services/productImages'
import type { Perfume } from '@/types/catalog'

type ApiProduct = { id_producto: number; id_marca: number; id_categoria: number; nombre: string; descripcion: string | null; genero: string; volumen_ml: number; precio: number | string; imagen_url: string | null }
type ApiInventory = { id_producto: number; stock_actual: number }
type ApiBrand = { id_marca: number; nombre: string; estado: boolean }
type ApiCategory = { id_categoria: number; nombre: string; estado: boolean }

export type CatalogData = { perfumes: Perfume[]; categories: string[] }

export async function fetchCatalog(): Promise<CatalogData> {
  const [products, inventory, brands, categories] = await Promise.all([
    request<ListResponse<ApiProduct>>('/productos/?estado=true&limit=100'),
    request<ListResponse<ApiInventory>>('/inventario/?limit=100'),
    request<ListResponse<ApiBrand>>('/marcas/?estado=true&limit=100'),
    request<ListResponse<ApiCategory>>('/categorias/?estado=true&limit=100'),
  ])
  const stockByProduct = new Map(inventory.items.map((item) => [item.id_producto, item.stock_actual]))
  const brandById = new Map(brands.items.map((brand) => [brand.id_marca, brand.nombre]))
  const categoryById = new Map(categories.items.map((category) => [category.id_categoria, category.nombre]))
  const perfumes = products.items.flatMap((product) => {
    const stock = stockByProduct.get(product.id_producto) ?? 0
    const image = imageForProduct(product.nombre) ?? product.imagen_url
    if (stock <= 0 || !image) return []
    return [{
      id: `api-${product.id_producto}`, apiId: product.id_producto, name: product.nombre,
      brand: brandById.get(product.id_marca) ?? 'L’Essence', collection: categoryById.get(product.id_categoria) ?? 'Sin categoría',
      price: Number(product.precio), volume: product.volumen_ml, gender: product.genero,
      description: product.descripcion ?? 'Una selección disponible en L’Essence.', notes: ['Selección', 'Eau de parfum', 'Importado'],
      image, gallery: [image], stock,
    }]
  })
  return { perfumes, categories: categories.items.map((category) => category.nombre) }
}
