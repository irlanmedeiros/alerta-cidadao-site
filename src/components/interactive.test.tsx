/* Seções com interação: Como funciona, Dúvidas, Proteção e a consulta de protocolo do rodapé. */
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { HOW_STEP_MS, faqs, howSteps } from '../data/content'
import { intersectionObservers, setReducedMotion } from '../test/setup'
import Faq from './Faq'
import Footer from './Footer'
import HowItWorks from './HowItWorks'
import Protection from './Protection'

describe('HowItWorks', () => {
  afterEach(() => vi.useRealTimers())
  const steps = () => within(screen.getByRole('tablist', { name: 'Etapas de um chamado' })).getAllByRole('tab')
  const selected = () => steps().findIndex((s) => s.getAttribute('aria-selected') === 'true')
  const phone = () => screen.getByRole('tabpanel')

  it('mostra todas as etapas com a primeira ativa', () => {
    render(<HowItWorks />)
    expect(steps()).toHaveLength(howSteps.length)
    expect(selected()).toBe(0)
    expect(phone()).toHaveTextContent(howSteps[0].tag[0])
  })

  it('avança as etapas sozinho e volta ao início', () => {
    vi.useFakeTimers()
    render(<HowItWorks />)
    act(() => vi.advanceTimersByTime(HOW_STEP_MS))
    expect(selected()).toBe(1)
    expect(phone()).toHaveTextContent(howSteps[1].sub)
    act(() => vi.advanceTimersByTime(HOW_STEP_MS * (howSteps.length - 1)))
    expect(selected()).toBe(0)
  })

  it('clicar numa etapa atualiza a tela do celular e reinicia o tempo', () => {
    vi.useFakeTimers()
    render(<HowItWorks />)
    act(() => vi.advanceTimersByTime(HOW_STEP_MS - 100))
    fireEvent.click(steps()[3])
    expect(selected()).toBe(3)
    expect(phone()).toHaveTextContent(howSteps[3].tag[0])
    act(() => vi.advanceTimersByTime(HOW_STEP_MS - 100))
    expect(selected()).toBe(3)
    act(() => vi.advanceTimersByTime(200))
    expect(selected()).toBe(0)
  })

  it('pausa com o mouse em cima', () => {
    vi.useFakeTimers()
    const { container } = render(<HowItWorks />)
    fireEvent.mouseEnter(container.querySelector('.how')!)
    act(() => vi.advanceTimersByTime(HOW_STEP_MS * 3))
    expect(selected()).toBe(0)
    fireEvent.mouseLeave(container.querySelector('.how')!)
    act(() => vi.advanceTimersByTime(HOW_STEP_MS))
    expect(selected()).toBe(1)
  })

  it('com "reduzir movimento" não avança sozinho', () => {
    vi.useFakeTimers()
    setReducedMotion(true)
    render(<HowItWorks />)
    act(() => vi.advanceTimersByTime(HOW_STEP_MS * 3))
    expect(selected()).toBe(0)
  })
})

describe('Faq', () => {
  const buttons = () => screen.getAllByRole('button')

  it('lista todas as perguntas fechadas', () => {
    render(<Faq />)
    expect(buttons()).toHaveLength(faqs.length)
    for (const b of buttons()) expect(b).toHaveAttribute('aria-expanded', 'false')
  })

  it('liga cada pergunta à sua resposta', () => {
    render(<Faq />)
    const [q, a] = faqs[2]
    const btn = screen.getByRole('button', { name: q })
    const region = document.getElementById(btn.getAttribute('aria-controls')!)!
    expect(region).toHaveTextContent(a)
    expect(region).toHaveAttribute('aria-labelledby', btn.id)
  })

  it('abre uma por vez e fecha ao clicar de novo', async () => {
    const user = userEvent.setup()
    render(<Faq />)
    await user.click(buttons()[0])
    expect(buttons()[0]).toHaveAttribute('aria-expanded', 'true')
    await user.click(buttons()[1])
    expect(buttons()[0]).toHaveAttribute('aria-expanded', 'false')
    expect(buttons()[1]).toHaveAttribute('aria-expanded', 'true')
    await user.click(buttons()[1])
    expect(buttons()[1]).toHaveAttribute('aria-expanded', 'false')
  })

  it('não mexe na className dos itens (o useReveal controla a classe "in")', async () => {
    const user = userEvent.setup()
    const { container } = render(<Faq />)
    const li = container.querySelector('li')!
    li.classList.add('in')
    await user.click(buttons()[0])
    expect(li).toHaveClass('rv', 'in')
  })
})

describe('Footer: consulta de protocolo', () => {
  const input = () => screen.getByLabelText('Número do protocolo')
  const submit = () => screen.getByRole('button', { name: 'Consultar' })

  it('recusa formato inválido com instrução', async () => {
    const user = userEvent.setup()
    render(<Footer />)
    await user.type(input(), '12345')
    await user.click(submit())
    expect(screen.getByText(/no formato CHM-ANO-NÚMERO/)).toBeInTheDocument()
  })

  it('aceita minúsculas e espaços e normaliza o protocolo', async () => {
    const user = userEvent.setup()
    render(<Footer />)
    await user.type(input(), '  chm-2026-004817 {Enter}')
    expect(screen.getByText('CHM-2026-004817').tagName).toBe('B')
    expect(screen.getByRole('link', { name: 'Baixar o app' })).toHaveAttribute('href', '#baixar')
  })

  it('não mostra mensagem antes de enviar', () => {
    render(<Footer />)
    expect(document.querySelector('.lookup-msg')).toBeEmptyDOMElement()
  })

  it('tem links legais e créditos das fotos', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: 'Termos de Uso' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Política de Privacidade' })).toBeInTheDocument()
    const credits = document.querySelector('.credits')!
    expect(within(credits as HTMLElement).getAllByRole('link').length).toBeGreaterThanOrEqual(4)
  })
})

describe('Protection', () => {
  it('anima o anel do botão quando a seção entra na tela', () => {
    render(<Protection />)
    const io = intersectionObservers.at(-1)!
    expect(Element.prototype.animate).not.toHaveBeenCalled()
    act(() => io.trigger(false))
    expect(Element.prototype.animate).not.toHaveBeenCalled()
    act(() => io.trigger(true))
    expect(Element.prototype.animate).toHaveBeenCalledTimes(1)
    expect(io.disconnect).toHaveBeenCalled()
  })

  it('com "reduzir movimento" mostra o anel cheio, sem animar', () => {
    setReducedMotion(true)
    const { container } = render(<Protection />)
    const ring = container.querySelectorAll('circle')[1] as SVGCircleElement
    expect(ring.style.strokeDashoffset).toBe('0')
    expect(intersectionObservers).toHaveLength(0)
  })

  it('cancela a animação ao desmontar', () => {
    const { unmount } = render(<Protection />)
    act(() => intersectionObservers.at(-1)!.trigger(true))
    const anim = vi.mocked(Element.prototype.animate).mock.results[0].value as Animation
    unmount()
    expect(anim.cancel).toHaveBeenCalled()
  })

  it('explica as quatro regras de compartilhamento', () => {
    render(<Protection />)
    for (const t of ['Só a última posição', 'Alerta de sinal perdido', 'Contatos de confiança']) {
      expect(screen.getByText(t)).toBeInTheDocument()
    }
  })
})
