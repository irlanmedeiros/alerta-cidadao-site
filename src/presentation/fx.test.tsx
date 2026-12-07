import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Clock, TechField } from './fx'
import Presentation, { BOOT_MS } from './Presentation'

const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms))

/** contexto 2D falso: registra as chamadas de desenho */
function fakeCanvas() {
  const ctx = {
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    fillRect: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    createRadialGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
    strokeStyle: '',
    fillStyle: '' as unknown,
    lineWidth: 1,
  }
  HTMLCanvasElement.prototype.getContext = vi.fn(
    () => ctx,
  ) as unknown as typeof HTMLCanvasElement.prototype.getContext
  return ctx
}

let resize: (() => void) | null = null
beforeEach(() => {
  vi.useFakeTimers()
  resize = null
  globalThis.ResizeObserver = class {
    constructor(cb: () => void) {
      resize = cb
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
  history.replaceState(null, '', '/apresentacao/')
})
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe('TechField (fundo de rede)', () => {
  it('desenha a rede e solta pulsos vermelhos a cada quadro', () => {
    const ctx = fakeCanvas()
    vi.spyOn(Math, 'random').mockReturnValue(0.01)
    render(<TechField reduce={false} tone="dark" />)
    advance(400)
    expect(ctx.clearRect).toHaveBeenCalled()
    expect(ctx.stroke).toHaveBeenCalled()
    expect(ctx.fillRect).toHaveBeenCalled()
    expect(ctx.createRadialGradient).toHaveBeenCalled()
    advance(2000) // pulsos chegam ao fim e são descartados
    expect(ctx.arc).toHaveBeenCalled()
  })

  it('no tema claro usa traço escuro', () => {
    const ctx = fakeCanvas()
    vi.spyOn(Math, 'random').mockReturnValue(0.9) // sem pulsos: o último preenchimento é o dos pontos
    render(<TechField reduce={false} tone="paper" />)
    advance(50)
    expect(String(ctx.fillStyle)).toContain('28,25,23')
  })

  it('para quando a aba fica escondida e volta quando aparece', () => {
    const ctx = fakeCanvas()
    render(<TechField reduce={false} tone="dark" />)
    advance(50)
    const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true)
    act(() => void document.dispatchEvent(new Event('visibilitychange')))
    ctx.clearRect.mockClear()
    advance(200)
    expect(ctx.clearRect).not.toHaveBeenCalled()
    hidden.mockReturnValue(false)
    act(() => void document.dispatchEvent(new Event('visibilitychange')))
    advance(50)
    expect(ctx.clearRect).toHaveBeenCalled()
  })

  it('com "reduzir movimento" desenha um quadro parado e redesenha ao redimensionar', () => {
    const ctx = fakeCanvas()
    render(<TechField reduce tone="dark" />)
    advance(50)
    const calls = ctx.clearRect.mock.calls.length
    advance(500)
    expect(ctx.clearRect.mock.calls.length).toBe(calls)
    act(() => resize?.())
    expect(ctx.clearRect.mock.calls.length).toBe(calls + 1)
    expect(ctx.createRadialGradient).not.toHaveBeenCalled()
  })

  it('sem canvas disponível não quebra', () => {
    expect(() => render(<TechField reduce={false} tone="dark" />)).not.toThrow()
  })
})

describe('detalhes da tela', () => {
  it('o relógio do topo anda a cada segundo', () => {
    vi.setSystemTime(new Date(2026, 11, 7, 14, 2, 0))
    render(<Clock />)
    expect(screen.getByText('14:02:00')).toBeInTheDocument()
    advance(1000)
    expect(screen.getByText('14:02:01')).toBeInTheDocument()
  })

  it('clicar na abertura do sistema também a fecha', () => {
    render(<Presentation />)
    fireEvent.click(screen.getByRole('status'))
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('esconde o cursor com o mouse parado e mostra ao mexer', () => {
    const { container } = render(<Presentation />)
    advance(BOOT_MS)
    const deck = container.querySelector('.deck')!
    fireEvent.mouseMove(window)
    advance(2600)
    expect(deck).toHaveClass('idle')
    fireEvent.mouseMove(window)
    expect(deck).not.toHaveClass('idle')
  })

  it('a tecla F e o botão ligam e desligam a tela cheia', () => {
    const request = vi.fn(() => Promise.resolve())
    const exit = vi.fn(() => Promise.resolve())
    document.documentElement.requestFullscreen = request
    document.exitFullscreen = exit
    render(<Presentation />)
    advance(BOOT_MS)
    fireEvent.keyDown(window, { key: 'f' })
    expect(request).toHaveBeenCalledTimes(1)
    Object.defineProperty(document, 'fullscreenElement', {
      value: document.documentElement,
      configurable: true,
    })
    fireEvent.click(screen.getByRole('button', { name: /Tela cheia/ }))
    expect(exit).toHaveBeenCalledTimes(1)
    Object.defineProperty(document, 'fullscreenElement', { value: null, configurable: true })
    fireEvent.keyDown(window, { key: 'f', ctrlKey: true })
    expect(request).toHaveBeenCalledTimes(1)
  })
})
