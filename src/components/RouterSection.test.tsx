import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { FIRST_PROTOCOL, ROUTER_DEFAULT, formatProtocol, routerOptions } from '../data/content'
import RouterSection from './RouterSection'

const result = () => document.querySelector('.result')!
const option = (label: string) => screen.getByRole('button', { name: new RegExp('^' + label) })
const byKey = (k: string) => routerOptions.find((o) => o.key === k)!

describe('RouterSection ("Para onde vai o meu chamado?")', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('lista todas as opções e começa na padrão', () => {
    render(<RouterSection />)
    for (const o of routerOptions) expect(option(o.label)).toBeInTheDocument()
    const def = byKey(ROUTER_DEFAULT)
    expect(option(def.label)).toHaveAttribute('aria-pressed', 'true')
    expect(result()).toHaveTextContent(def.to)
    expect(result()).toHaveTextContent(formatProtocol(FIRST_PROTOCOL))
  })

  it('marca emergências com o selo "Emergência"', () => {
    render(<RouterSection />)
    for (const o of routerOptions) {
      const badge = option(o.label).querySelector('.em')
      if (o.emergency) expect(badge).toHaveTextContent('Emergência')
      else expect(badge).toBeNull()
    }
  })

  it('ao escolher um tipo mostra o órgão de destino e a regra', () => {
    render(<RouterSection />)
    const fogo = byKey('incendio')
    fireEvent.click(option(fogo.label))
    expect(option(fogo.label)).toHaveAttribute('aria-pressed', 'true')
    expect(result()).toHaveClass('swap')
    act(() => vi.advanceTimersByTime(200))
    expect(result()).not.toHaveClass('swap')
    expect(result()).toHaveTextContent('Corpo de Bombeiros')
    expect(result()).toHaveTextContent(fogo.note)
  })

  it('só uma opção fica marcada por vez', () => {
    render(<RouterSection />)
    fireEvent.click(option(byKey('lixo').label))
    const pressed = screen.getAllByRole('button').filter((b) => b.getAttribute('aria-pressed') === 'true')
    expect(pressed).toHaveLength(1)
    expect(pressed[0]).toHaveTextContent(byKey('lixo').label)
  })

  it('cada troca gera um protocolo maior que o anterior', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    render(<RouterSection />)
    fireEvent.click(option(byKey('ferido').label))
    act(() => vi.advanceTimersByTime(200))
    expect(result()).toHaveTextContent(formatProtocol(FIRST_PROTOCOL + 4))
  })

  it('cliques rápidos mostram só a última escolha', () => {
    render(<RouterSection />)
    fireEvent.click(option(byKey('incendio').label))
    fireEvent.click(option(byKey('outros').label))
    act(() => vi.advanceTimersByTime(200))
    expect(result()).toHaveTextContent('Triagem manual')
    expect(result()).not.toHaveTextContent('Corpo de Bombeiros')
  })
})
