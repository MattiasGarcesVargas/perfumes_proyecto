import type { RefObject } from 'react'
import { ChevronRight } from 'lucide-react'

export function Hero({ heroRef }: { heroRef: RefObject<HTMLElement | null> }) {
  return <section className="hero" ref={heroRef}><div className="hero-copy"><p className="eyebrow">Curated fragrance house</p><h1>El aroma<br />de tu presencia.</h1><p>Perfumes importados con una selección que no pasa desapercibida.</p><a href="#catalogo" className="outline-link">Explorar selección <ChevronRight size={16} /></a></div><div className="hero-visual"><span className="hero-stamp">01 / 03<br />L’ESSENCE<br />GUAYAQUIL</span><img className="hero-bottle" src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1200&q=90" alt="Frasco de perfume sobre una superficie de piedra" /></div></section>
}
