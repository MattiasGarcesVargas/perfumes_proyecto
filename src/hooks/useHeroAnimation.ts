import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export function useHeroAnimation(active: boolean) {
  const heroRef = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!heroRef.current || !active) return
    const context = gsap.context(() => {
      gsap.fromTo('.hero-copy > *', { y: 28, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: 'power3.out' })
      gsap.fromTo('.hero-bottle', { rotate: -8, scale: 0.9, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, duration: 1, ease: 'power3.out' })
    }, heroRef)
    return () => context.revert()
  }, [active])
  return heroRef
}
