import type { Perfume } from '@/types/catalog'
import { ProductCard } from '@/modules/catalog/ProductCard'

type CatalogSectionProps = { categories: string[]; collection: string; perfumes: Perfume[]; onCollectionChange: (collection: string) => void; onSelect: (perfume: Perfume) => void; onAdd: (perfume: Perfume) => void }

export function CatalogSection({ categories, collection, perfumes, onCollectionChange, onSelect, onAdd }: CatalogSectionProps) {
  return <section className="catalog-section" id="catalogo"><div className="section-head"><div><p className="eyebrow">Shop fragrances</p><h2>La selección</h2></div><span>{perfumes.length} piezas</span></div><div className="filter-row">{['Todo', ...categories].map((item) => <button key={item} className={collection === item ? 'active' : ''} onClick={() => onCollectionChange(item)}>{item}</button>)}</div><div className="product-grid">{perfumes.map((perfume, index) => <ProductCard key={perfume.id} perfume={perfume} index={index} onSelect={onSelect} onAdd={onAdd} />)}</div>{!perfumes.length && <div className="empty-state">No encontramos fragancias con esos filtros.</div>}</section>
}
