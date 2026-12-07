import { useEffect, useState } from 'react'
import { img } from '../assets/img'
import { PRESENTATION_URL, navLinks } from '../data/content'

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
    </svg>
  )
}

/**
 * Barra de navegação fixa no topo. Transparente sobre o hero; ganha fundo ao rolar.
 * Abaixo de 1400 px os links somem e entra o botão de menu, que abre um painel de tela cheia.
 */
export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // menu aberto: trava a rolagem da página e fecha com Esc
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  // se a janela crescer até o layout de desktop, fecha o menu
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1400px)')
    const on = () => mq.matches && setOpen(false)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={'nav' + (scrolled ? ' scrolled' : '') + (open ? ' open' : '')}>
      <div className="wrap">
        <a className="brand" href="#topo" aria-label="Alerta Cidadão, início" onClick={close}>
          <img src={img.logo} alt="" width="40" height="40" />
          <b>
            Alerta
            <br />
            Cidadão<span className="dot">.</span>
          </b>
        </a>
        <nav className="nav-links" aria-label="Principal">
          <ul>
            {navLinks.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-end">
          <a className="btn btn-present" href={PRESENTATION_URL}>
            <PlayIcon />
            Apresentação
          </a>
          <a className="btn" href="#baixar" onClick={close}>
            Baixar o app
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <i aria-hidden="true"></i>
            <i aria-hidden="true"></i>
          </button>
        </div>
      </div>
      <nav id="menu-movel" className="menu" aria-label="Menu" hidden={!open}>
        <ul>
          {navLinks.map(([href, label], i) => (
            <li key={href} style={{ transitionDelay: open ? 60 + i * 40 + 'ms' : '0ms' }}>
              <a href={href} onClick={close}>
                <small>{String(i + 1).padStart(2, '0')}</small>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="menu-actions">
          <a className="btn btn-present" href={PRESENTATION_URL}>
            <PlayIcon />
            Apresentação
          </a>
          <a className="btn" href="#baixar" onClick={close}>
            Baixar o app
          </a>
        </div>
      </nav>
    </header>
  )
}
