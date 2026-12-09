import { useEffect } from 'react'

/**
 * Revela os elementos com a classe `.rv` quando entram na tela (ou já ficaram para trás,
 * caso o usuário role rápido). Irmãos entram em cascata, 70 ms de diferença.
 * Usa rolagem + requestAnimationFrame em vez de IntersectionObserver de propósito:
 * assim nada fica escondido depois de um salto por âncora.
 */
export function useReveal() {
  useEffect(() => {
    let pending = Array.from(document.querySelectorAll<HTMLElement>('.rv:not(.in)'))
    const reveal = () => {
      const lim = innerHeight * 0.94
      // quantos irmãos (mesmo pai) já entraram nesta mesma passada
      const batch = new Map<Element | null, number>()
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top > lim) return true
        const n = batch.get(el.parentElement) ?? 0
        batch.set(el.parentElement, n + 1)
        el.style.transitionDelay = Math.min(n, 6) * 70 + 'ms'
        el.classList.add('in')
        return false
      })
    }
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        reveal()
        ticking = false
      })
    }
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', reveal)
    reveal()
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', reveal)
    }
  }, [])
}
