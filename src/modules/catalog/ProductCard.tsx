import { Heart, Plus } from 'lucide-react'
import type { Perfume } from '@/types/catalog'
import { money } from '@/utils/currency'

export function ProductCard({ perfume, index, onSelect, onAdd }: { perfume: Perfume; index: number; onSelect: (perfume: Perfume) => void; onAdd: (perfume: Perfume) => void }) {
  return <article className="product-card" style={{ '--delay': `${index * 45}ms` } as React.CSSProperties}><button className="product-image" onClick={() => onSelect(perfume)}><span>{perfume.collection}</span><Heart size={19} /><img src={perfume.image} alt={perfume.name} /></button><div className="product-info"><button onClick={() => onSelect(perfume)}><p>{perfume.brand}</p><h3>{perfume.name}</h3></button><div><span>{money.format(perfume.price)}</span><button className="add-small" onClick={() => onAdd(perfume)} aria-label={`Añadir ${perfume.name}`}><Plus size={17} /></button></div></div></article>
}
