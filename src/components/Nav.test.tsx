import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { PRESENTATION_URL, navLinks } from '../data/content'
import Nav from './Nav'

const menuButton = () => screen.getByRole('button', { name: /menu/i })

describe('Nav', () => {
  it('mostra a marca, os links principais e o botão de baixar', () => {
    render(<Nav />)
    expect(screen.getByRole('link', { name: 'Alerta Cidadão, início' })).toHaveAttribute('href', '#topo')
    const main = screen.getByRole('navigation', { name: 'Principal' })
    const links = within(main).getAllByRole('link')
    expect(links.map((a) => a.getAttribute('href'))).toEqual(navLinks.map(([h]) => h))
    expect(screen.getAllByRole('link', { name: 'Baixar o app' })[0]).toHaveAttribute('href', '#baixar')
  })

  it('tem o botão Apresentação no topo e no menu do celular, apontando para a apresentação', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    expect(screen.getByRole('link', { name: 'Apresentação' })).toHaveAttribute('href', PRESENTATION_URL)
    await user.click(menuButton())
    const menu = screen.getByRole('navigation', { name: 'Menu' })
    expect(within(menu).getByRole('link', { name: 'Apresentação' })).toHaveAttribute('href', '/apresentacao/')
  })

  it('começa com o menu do celular fechado', () => {
    render(<Nav />)
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton()).toHaveAccessibleName('Abrir menu')
    expect(screen.queryByRole('navigation', { name: 'Menu' })).not.toBeInTheDocument()
  })

  it('abre o menu, trava a rolagem e mostra todos os links', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    await user.click(menuButton())
    expect(menuButton()).toHaveAttribute('aria-expanded', 'true')
    expect(menuButton()).toHaveAccessibleName('Fechar menu')
    expect(document.body.style.overflow).toBe('hidden')
    const menu = screen.getByRole('navigation', { name: 'Menu' })
    for (const [href, label] of navLinks) {
      expect(within(menu).getByRole('link', { name: new RegExp(label) })).toHaveAttribute('href', href)
    }
  })

  it('fecha ao clicar num link e devolve a rolagem', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    await user.click(menuButton())
    const menu = screen.getByRole('navigation', { name: 'Menu' })
    await user.click(within(menu).getByRole('link', { name: /Privacidade/ }))
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false')
    expect(document.body.style.overflow).toBe('')
  })

  it('fecha com a tecla Esc', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    await user.click(menuButton())
    await user.keyboard('{Escape}')
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false')
  })

  it('fecha ao clicar no botão de novo', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    await user.click(menuButton())
    await user.click(menuButton())
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false')
  })

  it('ganha fundo depois de rolar a página', () => {
    const { container } = render(<Nav />)
    const header = container.querySelector('header')!
    expect(header).not.toHaveClass('scrolled')
    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 300, configurable: true })
      fireEvent.scroll(window)
    })
    expect(header).toHaveClass('scrolled')
    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 0, configurable: true })
      fireEvent.scroll(window)
    })
    expect(header).not.toHaveClass('scrolled')
  })
})
