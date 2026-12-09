/* Testes da página inteira: estrutura, âncoras, acessibilidade básica e conteúdo-chave. */
import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

const renderApp = () => render(<App />).container

describe('App (página inteira)', () => {
  it('renderiza todas as seções na ordem certa', () => {
    const c = renderApp()
    const ids = Array.from(c.querySelectorAll('main > section')).map((s) => s.id)
    expect(ids).toEqual([
      'topo',
      'para-onde',
      'como-funciona',
      'aplicativos',
      'situacoes',
      'confianca',
      'ia',
      'protecao',
      'privacidade',
      'duvidas',
      'baixar',
    ])
  })

  it('não tem ids repetidos', () => {
    const c = renderApp()
    const ids = Array.from(c.querySelectorAll('[id]')).map((e) => e.id)
    const dup = ids.filter((id, i) => ids.indexOf(id) !== i)
    expect(dup).toEqual([])
  })

  it('toda âncora interna aponta para um elemento que existe', () => {
    const c = renderApp()
    const hrefs = new Set(
      Array.from(c.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')).map((a) => a.getAttribute('href')!),
    )
    expect(hrefs.size).toBeGreaterThan(10)
    const missing = [...hrefs].filter((h) => !c.querySelector(h))
    expect(missing).toEqual([])
  })

  it('tem um único h1 e um link para pular para o conteúdo', () => {
    renderApp()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    const skip = screen.getByRole('link', { name: 'Pular para o conteúdo' })
    expect(skip).toHaveAttribute('href', '#conteudo')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'conteudo')
  })

  it('toda imagem tem atributo alt (vazio só nas decorativas)', () => {
    const c = renderApp()
    const imgs = Array.from(c.querySelectorAll('img'))
    expect(imgs.length).toBeGreaterThan(0)
    for (const img of imgs) expect(img).toHaveAttribute('alt')
  })

  it('todo botão tem nome acessível', () => {
    renderApp()
    for (const b of screen.getAllByRole('button')) expect(b).toHaveAccessibleName()
  })

  it('links externos usam https', () => {
    const c = renderApp()
    const ext = Array.from(c.querySelectorAll<HTMLAnchorElement>('a[href^="http"]'))
    expect(ext.length).toBeGreaterThan(0)
    for (const a of ext) expect(a.getAttribute('href')).toMatch(/^https:\/\//)
  })

  it('cada seção com título usa duas linhas e termina com ponto', () => {
    const c = renderApp()
    const titles = Array.from(c.querySelectorAll('h2.title'))
    expect(titles.length).toBeGreaterThanOrEqual(8)
    for (const t of titles) {
      expect(t.querySelector('br')).not.toBeNull()
      expect(t.textContent!.trim()).toMatch(/\.$/)
    }
  })

  it('mostra os números de emergência no CTA final', () => {
    renderApp()
    const cta = document.getElementById('baixar')!
    for (const [n, org] of [
      ['190', 'Polícia Militar'],
      ['192', 'SAMU'],
      ['193', 'Bombeiros'],
      ['199', 'Defesa Civil'],
      ['180', 'Atendimento à Mulher'],
    ]) {
      expect(within(cta).getByText(n)).toBeInTheDocument()
      expect(within(cta).getByText(org)).toBeInTheDocument()
    }
    expect(within(cta).getByRole('link', { name: 'Baixar na Google Play' })).toBeInTheDocument()
    expect(within(cta).getByRole('link', { name: 'Baixar na App Store' })).toBeInTheDocument()
  })

  it('situações levam a seções da página', () => {
    renderApp()
    const sec = document.getElementById('situacoes')!
    const rows = within(sec).getAllByRole('link')
    expect(rows).toHaveLength(6)
  })
})
