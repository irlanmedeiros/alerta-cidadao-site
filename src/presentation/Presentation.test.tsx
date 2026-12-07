import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { setReducedMotion } from '../test/setup'
import FlowScene, { flowPhases } from './FlowScene'
import { CountUp, Decode } from './fx'
import Presentation, { BOOT_MS } from './Presentation'
import { guardaSteps, scenes } from './scenes'
import { SWAP_MS } from './useDeck'

const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms))
const press = (key: string) => act(() => void fireEvent.keyDown(window, { key }))
const nextBtn = () => screen.getByRole('button', { name: 'Avançar' })
const backBtn = () => screen.getByRole('button', { name: 'Voltar' })
const current = () => document.querySelector<HTMLElement>('.scene.active')!
const idx = (id: string) => scenes.findIndex((s) => s.id === id)

/** abre a apresentação já sem a tela de abertura */
function open() {
  const r = render(<Presentation />)
  advance(BOOT_MS)
  return r
}

beforeEach(() => {
  vi.useFakeTimers()
  history.replaceState(null, '', '/apresentacao/')
})
afterEach(() => vi.useRealTimers())

describe('cenas', () => {
  it('têm ids únicos, nome e ao menos uma etapa', () => {
    const ids = scenes.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const s of scenes) {
      expect(s.label.length).toBeGreaterThan(2)
      expect(s.steps).toBeGreaterThanOrEqual(1)
    }
  })

  it('"Como funciona" tem uma etapa para cada passo do chamado', () => {
    expect(scenes[idx('como-funciona')].steps).toBe(guardaSteps.length)
  })

  it('começa pela abertura e termina no encerramento', () => {
    expect(scenes[0].id).toBe('abertura')
    expect(scenes.at(-1)!.id).toBe('encerramento')
  })
})

describe('Apresentação', () => {
  it('mostra a abertura do sistema e some sozinha', () => {
    render(<Presentation />)
    expect(screen.getByRole('status')).toHaveTextContent('Carregando a apresentação')
    advance(BOOT_MS)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('uma tecla pula a abertura sem avançar a cena', () => {
    render(<Presentation />)
    press('ArrowRight')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(current().id).toBe('abertura')
  })

  it('começa na primeira cena, com o título e o contador', () => {
    open()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Da praça à central da Guarda.')
    expect(screen.getByText(/01 \/ 15/)).toBeInTheDocument()
    expect(backBtn()).toBeDisabled()
  })

  it('só a cena atual fica visível e acessível', () => {
    open()
    const visible = document.querySelectorAll('.scene:not([hidden])')
    expect(visible).toHaveLength(1)
    expect(current()).not.toHaveAttribute('inert')
  })

  it('o botão Avançar passa as etapas de "Como funciona" uma a uma antes de trocar de cena', () => {
    open()
    fireEvent.click(nextBtn())
    expect(current().id).toBe('como-funciona')
    const steps = () => within(current()).getAllByRole('listitem').slice(0, guardaSteps.length)
    expect(steps()[0]).toHaveAttribute('aria-current', 'step')
    for (let i = 1; i < guardaSteps.length; i++) {
      fireEvent.click(nextBtn())
      expect(current().id).toBe('como-funciona')
      expect(steps()[i]).toHaveAttribute('aria-current', 'step')
      expect(
        screen.getByText(`etapa ${i + 1} de ${guardaSteps.length}`, { exact: false }),
      ).toBeInTheDocument()
    }
    fireEvent.click(nextBtn())
    expect(current().id).toBe('registro')
  })

  it('aceita setas, Page Down/Up (passador de slides), espaço, Home e End', () => {
    open()
    press('PageDown')
    expect(current().id).toBe('como-funciona')
    press('PageUp')
    expect(current().id).toBe('abertura')
    press(' ')
    press('ArrowLeft')
    expect(current().id).toBe('abertura')
    press('End')
    expect(current().id).toBe('encerramento')
    press('Home')
    expect(current().id).toBe('abertura')
  })

  it('ignora teclas com Ctrl e repetição de tecla segurada', () => {
    open()
    act(() => void fireEvent.keyDown(window, { key: 'ArrowRight', ctrlKey: true }))
    act(() => void fireEvent.keyDown(window, { key: 'ArrowRight', repeat: true }))
    expect(current().id).toBe('abertura')
  })

  it('espaço num botão focado não avança duas vezes', () => {
    open()
    fireEvent.keyDown(nextBtn(), { key: ' ' })
    expect(current().id).toBe('abertura')
  })

  it('ao voltar para uma cena com etapas, ela aparece completa', () => {
    history.replaceState(null, '', '#registro')
    open()
    expect(current().id).toBe('registro')
    fireEvent.click(backBtn())
    expect(current().id).toBe('como-funciona')
    expect(
      screen.getByText(`etapa ${guardaSteps.length} de ${guardaSteps.length}`, { exact: false }),
    ).toBeInTheDocument()
  })

  it('a cena anterior some quando a transição termina', () => {
    open()
    fireEvent.click(nextBtn())
    expect(document.querySelectorAll('.scene:not([hidden])')).toHaveLength(2)
    expect(document.querySelector('.scene.leave')).toHaveAttribute('inert')
    advance(SWAP_MS)
    expect(document.querySelectorAll('.scene:not([hidden])')).toHaveLength(1)
  })

  it('cenas de IA entram com a linha de varredura', () => {
    history.replaceState(null, '', '#encaminhamento')
    open()
    fireEvent.click(nextBtn())
    expect(current().id).toBe('conexao')
    expect(document.querySelector('.sweep')).toBeInTheDocument()
  })

  it('o endereço acompanha a cena e um link #cena abre direto nela', () => {
    open()
    fireEvent.click(nextBtn())
    expect(location.hash).toBe('#como-funciona')
    act(() => {
      history.replaceState(null, '', '#gestao')
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })
    expect(current().id).toBe('gestao')
  })

  it('a barra de progresso leva a qualquer cena', () => {
    open()
    fireEvent.click(screen.getByRole('button', { name: /Ir para a cena 9: Proteção à mulher/ }))
    expect(current().id).toBe('protecao')
    expect(screen.getByRole('button', { name: /Ir para a cena 9/ })).toHaveAttribute('aria-current', 'step')
  })

  it('no fim, o Avançar fica desativado e o rodapé avisa', () => {
    open()
    press('End')
    expect(nextBtn()).toBeDisabled()
    expect(screen.getByText('Fim da apresentação')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Conhecer o site' })).toHaveAttribute('href', '/')
  })

  it('deslizar para a esquerda avança e para a direita volta', () => {
    open()
    const swipe = (from: number, to: number) =>
      act(() => {
        fireEvent.touchStart(window, { touches: [{ clientX: from, clientY: 300 }] })
        fireEvent.touchEnd(window, { changedTouches: [{ clientX: to, clientY: 305 }] })
      })
    swipe(300, 100)
    expect(current().id).toBe('como-funciona')
    swipe(100, 300)
    expect(current().id).toBe('abertura')
    swipe(100, 80) // curto demais
    expect(current().id).toBe('abertura')
  })

  it('tem link de volta ao site e o título da aba mostra a cena', () => {
    open()
    expect(screen.getByRole('link', { name: 'Voltar ao site' })).toHaveAttribute('href', '/')
    fireEvent.click(nextBtn())
    expect(document.title).toMatch(/^Como funciona/)
  })

  it('todas as imagens têm alt e cada cena tem um título', () => {
    open()
    for (const im of document.querySelectorAll('img')) expect(im).toHaveAttribute('alt')
    for (const s of document.querySelectorAll('.scene')) expect(s.querySelector('h1, h2')).not.toBeNull()
  })

  it('com "reduzir movimento" não mostra a abertura e troca de cena sem transição', () => {
    setReducedMotion(true)
    render(<Presentation />)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    fireEvent.click(nextBtn())
    advance(0)
    expect(document.querySelectorAll('.scene:not([hidden])')).toHaveLength(1)
    expect(document.querySelector('.sweep')).not.toBeInTheDocument()
  })
})

describe('Do celular à Guarda', () => {
  const phaseOf = (c: HTMLElement) => c.querySelector('.cx')!.getAttribute('data-phase')

  it('toca as fases sozinha, do relato ao agente, e para na última', () => {
    const { container } = render(<FlowScene active step={0} reduce={false} />)
    expect(phaseOf(container)).toBe('capture')
    expect(screen.getByText('0 novos')).toBeInTheDocument()
    const until = (id: string) => {
      while (phaseOf(container) !== id) advance(flowPhases.find((p) => p.id === phaseOf(container))!.hold)
    }
    until('receive')
    expect(screen.getByText('1 novo')).toBeInTheDocument()
    expect(screen.getByText('Operador em avaliação')).toBeInTheDocument()
    until('dispatch')
    expect(screen.getByText('Equipe despachada')).toBeInTheDocument()
    until('field')
    expect(screen.getAllByText('Em atendimento').length).toBeGreaterThan(0)
    expect(screen.getByText('Protocolo e local recebidos')).toBeInTheDocument()
    advance(10000)
    expect(phaseOf(container)).toBe('field')
  })

  it('recomeça do início quando a cena volta a entrar', () => {
    const { container, rerender } = render(<FlowScene active step={0} reduce={false} />)
    advance(flowPhases[0].hold)
    expect(phaseOf(container)).toBe('send')
    rerender(<FlowScene active={false} step={0} reduce={false} />)
    rerender(<FlowScene active step={0} reduce={false} />)
    expect(phaseOf(container)).toBe('capture')
  })

  it('com "reduzir movimento" mostra direto o resultado', () => {
    const { container } = render(<FlowScene active step={0} reduce />)
    expect(phaseOf(container)).toBe('field')
  })
})

describe('efeitos de texto', () => {
  it('Decode entrega o texto final a leitores de tela e termina mostrando o texto', () => {
    render(<Decode text="CHM-2026-004817" active reduce={false} duration={300} />)
    expect(screen.getByText('CHM-2026-004817', { selector: '.sr-only' })).toBeInTheDocument()
    advance(400)
    expect(screen.getAllByText('CHM-2026-004817')).toHaveLength(2)
  })

  it('CountUp conta até o valor', () => {
    const { container } = render(<CountUp value={18} active reduce={false} />)
    expect(container.querySelector('[aria-hidden]')).toHaveTextContent('0')
    advance(1000)
    expect(container.querySelector('[aria-hidden]')).toHaveTextContent('18')
  })

  it('sem movimento os dois mostram o valor final na hora', () => {
    render(
      <>
        <Decode text="ABC1D23" active reduce />
        <CountUp value={7} active reduce />
      </>,
    )
    expect(screen.getAllByText('ABC1D23')).toHaveLength(2)
    expect(screen.getAllByText('7')).toHaveLength(2)
  })
})
