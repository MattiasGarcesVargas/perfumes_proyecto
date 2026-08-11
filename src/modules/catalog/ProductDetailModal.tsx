import { Plus, X } from 'lucide-react'
import { useState } from 'react'
import type { Perfume } from '@/types/catalog'
import { money } from '@/utils/currency'

export function ProductDetailModal({ perfume, onClose, onAdd }: { perfume: Perfume; onClose: () => void; onAdd: (perfume: Perfume) => void }) {
  const [image, setImage] = useState(perfume.gallery[0])
  return <div className="modal-backdrop" onClick={onClose}><section className="product-modal" onClick={(event) => event.stopPropagation()}><button className="close" onClick={onClose}><X /></button><div className="detail-gallery"><div className="detail-image"><img src={image} alt={perfume.name} /></div><div className="thumbs">{perfume.gallery.map((photo, index) => <button key={photo} className={photo === image ? 'selected' : ''} onClick={() => setImage(photo)}><img src={photo} alt={`${perfume.name}, vista ${index + 1}`} /></button>)}</div></div><div className="detail-copy"><p className="eyebrow">{perfume.collection} / {perfume.gender}</p><h2>{perfume.brand}<br /><i>{perfume.name}</i></h2><p className="detail-price">{money.format(perfume.price)} <span>{perfume.volume} ml</span></p><p className="description">{perfume.description}</p><div className="notes"><span>Notas clave</span><div>{perfume.notes.map((note) => <b key={note}>{note}</b>)}</div></div><p className="stock">{perfume.stock} unidades disponibles</p><button className="add-main" onClick={() => onAdd(perfume)}>Añadir a la cesta <Plus size={18} /></button></div></section></div>
}
