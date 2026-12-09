import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'

/*
 * O jsdom não implementa matchMedia, IntersectionObserver nem Element.animate.
 * Os componentes usam os três, então criamos versões mínimas aqui.
 * `setReducedMotion(true)` simula o "reduzir movimento" do sistema.
 */
let reducedMotion = false
export const setReducedMotion = (v: boolean) => {
  reducedMotion = v
}

class IO {
  static instances: IO[] = []
  observed: Element[] = []
  constructor(public cb: IntersectionObserverCallback) {
    IO.instances.push(this)
  }
  observe = (el: Element) => {
    this.observed.push(el)
  }
  unobserve = () => {}
  disconnect = vi.fn()
  takeRecords = () => []
  /** dispara a callback como se os elementos observados tivessem entrado na tela */
  trigger(isIntersecting = true) {
    this.cb(
      this.observed.map((target) => ({ target, isIntersecting }) as IntersectionObserverEntry),
      this as unknown as IntersectionObserver,
    )
  }
}
export const intersectionObservers = IO.instances

beforeEach(() => {
  reducedMotion = false
  IO.instances.length = 0
  window.matchMedia = vi.fn((query: string) => ({
    matches: query.includes('prefers-reduced-motion') ? reducedMotion : false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia
  globalThis.matchMedia = window.matchMedia
  window.IntersectionObserver = IO as unknown as typeof IntersectionObserver
  globalThis.IntersectionObserver = window.IntersectionObserver
  Element.prototype.animate = vi.fn(() => ({ cancel: vi.fn() }) as unknown as Animation)
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo
  // sem canvas no jsdom: o fundo animado da apresentação simplesmente não desenha
  HTMLCanvasElement.prototype.getContext = vi.fn(() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext
})

afterEach(() => {
  cleanup()
  document.body.style.overflow = ''
})
