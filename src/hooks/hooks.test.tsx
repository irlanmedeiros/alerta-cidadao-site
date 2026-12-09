import { act, render, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { setReducedMotion } from '../test/setup'
import { useReducedMotion } from './useReducedMotion'
import { useReveal } from './useReveal'

describe('useReducedMotion', () => {
  it('retorna false quando o sistema não pede menos movimento', () => {
    const { result } = renderHook(() => useReducedMotion())
    expect(result.current).toBe(false)
  })

  it('retorna true quando o sistema pede menos movimento', () => {
    setReducedMotion(true)
    const { result } = renderHook(() => useReducedMotion())
    expect(result.current).toBe(true)
  })

  it('remove o listener ao desmontar', () => {
    const { unmount } = renderHook(() => useReducedMotion())
    const mq = vi.mocked(window.matchMedia).mock.results.at(-1)!.value as MediaQueryList
    unmount()
    expect(mq.removeEventListener).toHaveBeenCalledWith('change', expect.any(Function))
  })
})

/* posição vertical falsa para cada elemento .rv (o jsdom não tem layout) */
const tops = new Map<string, number>()
function Page() {
  useReveal()
  return (
    <div>
      <p className="rv" data-k="a">
        a
      </p>
      <p className="rv" data-k="b">
        b
      </p>
      <p className="rv" data-k="c">
        c
      </p>
    </div>
  )
}

describe('useReveal', () => {
  beforeEach(() => {
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
      const top = tops.get((this as HTMLElement).dataset.k ?? '') ?? 0
      return { top, bottom: top + 10, left: 0, right: 0, width: 0, height: 10, x: 0, y: top } as DOMRect
    })
    Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true })
  })
  afterEach(() => tops.clear())

  const el = (c: HTMLElement, k: string) => c.querySelector<HTMLElement>(`[data-k="${k}"]`)!

  it('revela o que já está na tela e espera o resto', () => {
    tops.set('a', 100).set('b', 300).set('c', 2000)
    const { container } = render(<Page />)
    expect(el(container, 'a')).toHaveClass('in')
    expect(el(container, 'b')).toHaveClass('in')
    expect(el(container, 'c')).not.toHaveClass('in')
  })

  it('aplica atraso em cascata (70 ms) entre irmãos que entram juntos', () => {
    tops.set('a', 100).set('b', 200).set('c', 300)
    const { container } = render(<Page />)
    expect(el(container, 'a').style.transitionDelay).toBe('0ms')
    expect(el(container, 'b').style.transitionDelay).toBe('70ms')
    expect(el(container, 'c').style.transitionDelay).toBe('140ms')
  })

  it('um irmão que entra sozinho depois não herda atraso', () => {
    vi.useFakeTimers()
    tops.set('a', 100).set('b', 200).set('c', 3000)
    const { container } = render(<Page />)
    tops.set('c', 400)
    act(() => {
      window.dispatchEvent(new Event('scroll'))
      vi.advanceTimersByTime(20)
    })
    expect(el(container, 'c')).toHaveClass('in')
    expect(el(container, 'c').style.transitionDelay).toBe('0ms')
    vi.useRealTimers()
  })

  it('revela ao rolar até o elemento', () => {
    vi.useFakeTimers()
    tops.set('a', 100).set('b', 2000).set('c', 3000)
    const { container } = render(<Page />)
    expect(el(container, 'b')).not.toHaveClass('in')
    tops.set('b', 500)
    act(() => {
      window.dispatchEvent(new Event('scroll'))
      vi.advanceTimersByTime(20)
    })
    expect(el(container, 'b')).toHaveClass('in')
    expect(el(container, 'c')).not.toHaveClass('in')
    vi.useRealTimers()
  })

  it('revela elementos que já ficaram para trás (salto por âncora)', () => {
    tops.set('a', -5000).set('b', -3000).set('c', 5000)
    const { container } = render(<Page />)
    expect(el(container, 'a')).toHaveClass('in')
    expect(el(container, 'b')).toHaveClass('in')
  })

  it('para de ouvir a rolagem ao desmontar', () => {
    const spy = vi.spyOn(window, 'removeEventListener')
    const { unmount } = render(<Page />)
    unmount()
    expect(spy).toHaveBeenCalledWith('scroll', expect.any(Function))
    expect(spy).toHaveBeenCalledWith('resize', expect.any(Function))
  })
})
