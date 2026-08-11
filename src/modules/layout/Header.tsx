import { Search, ShoppingBag, UserRound } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import type { User } from '@/types/auth'

type HeaderProps = {
  user: User | null
  search: string
  totalItems: number
  profileOpen: boolean
  onSearchChange: (value: string) => void
  onProfileOpenChange: (open: boolean) => void
  onLogin: () => void
  onLogout: () => void
  onOrders: () => void
  onCart: () => void
  onHome: () => void
}

export function Header({ user, search, totalItems, profileOpen, onSearchChange, onProfileOpenChange, onLogin, onLogout, onOrders, onCart, onHome }: HeaderProps) {
  return <header className="topbar"><button className="wordmark" onClick={onHome}>L’ESSENCE<span>®</span></button><nav aria-label="Navegación principal"><a href="#catalogo">Shop</a><a href="#catalogo">Novedades</a><a href="#editorial">Colecciones</a><button className="nav-link" onClick={onOrders}>Mis pedidos</button></nav><div className="header-tools"><label className="search"><Search size={16} /><input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Buscar" /></label>{user ? <Popover open={profileOpen} onOpenChange={onProfileOpenChange}><PopoverTrigger asChild><button className="icon-button account" title="Opciones de cuenta"><UserRound size={19} /><span>{user.nombre.split(' ')[0]}</span></button></PopoverTrigger><PopoverContent align="end" sideOffset={14} className="account-popover"><p>¿Deseas cerrar sesión?</p><button onClick={onLogout}>Cerrar sesión</button></PopoverContent></Popover> : <button className="icon-button" onClick={onLogin} title="Iniciar sesión"><UserRound size={19} /></button>}<button className="bag-button" onClick={onCart} aria-label="Abrir carrito"><ShoppingBag size={19} /><span>({totalItems})</span></button></div></header>
}
