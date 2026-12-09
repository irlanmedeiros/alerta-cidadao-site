import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { FIRST_PROTOCOL, HERO_SCENE_MS, formatProtocol, heroScenes } from '../data/content'
import { setReducedMotion } from '../test/setup'
import Hero from './Hero'

const ticket = () => document.querySelector('.ticket')!
const tab = (name: string) => screen.getByRole('tab', { name })
const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms))

describe('Hero', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('mostra o título e as chamadas principais', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1, name: 'Viu o problema? A cidade resolve.' })).toBeVisible()
    expect(screen.getByRole('link', { name: /Baixar o app/ })).toHaveAttribute('href', '#baixar')
    expect(screen.getByRole('link', { name: 'Para onde vai o meu chamado?' })).toHaveAttribute(
      'href',
      '#para-onde',
    )
  })

  it('começa na primeira cena com o protocolo inicial', () => {
    render(<Hero />)
    expect(tab(heroScenes[0].tab)).toHaveAttribute('aria-selected', 'true')
    expect(ticket()).toHaveTextContent(formatProtocol(FIRST_PROTOCOL))
    expect(ticket()).toHaveTextContent(heroScenes[0].to)
  })

  it('carrega só a primeira foto de imediato', () => {
    render(<Hero />)
    const imgs = heroScenes.map((s) => screen.getByAltText(s.alt))
    expect(imgs[0]).toHaveAttribute('loading', 'eager')
    for (const img of imgs.slice(1)) expect(img).toHaveAttribute('loading', 'lazy')
  })

  it('marca a seção como pronta depois do primeiro quadro (dispara as animações)', () => {
    const { container } = render(<Hero />)
    expect(container.querySelector('.hero')).not.toHaveClass('ready')
    advance(50)
    expect(container.querySelector('.hero')).toHaveClass('ready')
  })

  it('fica pronta mesmo se o navegador não pintar quadros (aba em segundo plano)', () => {
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 0)
    const { container } = render(<Hero />)
    advance(599)
    expect(container.querySelector('.hero')).not.toHaveClass('ready')
    advance(1)
    expect(container.querySelector('.hero')).toHaveClass('ready')
  })

  it('troca de cena sozinha e gera um novo protocolo', () => {
    render(<Hero />)
    advance(HERO_SCENE_MS)
    expect(tab(heroScenes[1].tab)).toHaveAttribute('aria-selected', 'true')
    advance(300)
    expect(ticket()).toHaveTextContent(heroScenes[1].to)
    expect(ticket()).toHaveTextContent(formatProtocol(FIRST_PROTOCOL + 1))
  })

  it('volta para a primeira cena depois da última', () => {
    render(<Hero />)
    for (let i = 0; i < heroScenes.length; i++) advance(HERO_SCENE_MS + 300)
    expect(tab(heroScenes[0].tab)).toHaveAttribute('aria-selected', 'true')
  })

  it('ao clicar numa aba mostra a cena e pausa a troca automática', () => {
    const { container } = render(<Hero />)
    const last = heroScenes.at(-1)!
    fireEvent.click(tab(last.tab))
    advance(300)
    expect(tab(last.tab)).toHaveAttribute('aria-selected', 'true')
    expect(ticket()).toHaveTextContent(last.type)
    expect(container.querySelector('.stage')).toHaveClass('paused')
    advance(HERO_SCENE_MS * 3)
    expect(tab(last.tab)).toHaveAttribute('aria-selected', 'true')
  })

  it('com "reduzir movimento" não troca sozinho e troca sem atraso', () => {
    setReducedMotion(true)
    const { container } = render(<Hero />)
    expect(container.querySelector('.stage')).toHaveClass('paused')
    advance(HERO_SCENE_MS * 2)
    expect(tab(heroScenes[0].tab)).toHaveAttribute('aria-selected', 'true')
    fireEvent.click(tab(heroScenes[2].tab))
    advance(0)
    expect(ticket()).toHaveTextContent(heroScenes[2].to)
  })

  it('não deixa temporizadores pendentes ao desmontar', () => {
    const { unmount } = render(<Hero />)
    fireEvent.click(tab(heroScenes[1].tab))
    unmount()
    expect(() => advance(HERO_SCENE_MS * 2)).not.toThrow()
  })
})
