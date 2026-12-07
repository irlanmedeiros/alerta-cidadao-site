import { useEffect, useMemo, useState } from 'react'
import { img } from '../assets/img'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Clock, TechField } from './fx'
import { scenes } from './scenes'
import { useDeck } from './useDeck'

export const BOOT_MS = 1500

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Apresentação em cenas, em tela cheia. Feita para ser conduzida com um único botão
 * (teclado, passador de slides ou o botão "Avançar" na tela).
 */
export default function Presentation() {
  const reduce = useReducedMotion()
  const ids = useMemo(() => scenes.map((s) => s.id), [])
  const steps = useMemo(() => scenes.map((s) => s.steps), [])
  const deck = useDeck(ids, steps, reduce)
  const { cur, prev, dir, step } = deck
  const scene = scenes[cur]

  // abertura "ligando o sistema"; some sozinha, ou com qualquer tecla ou clique
  const [booting, setBooting] = useState(!reduce)
  useEffect(() => {
    if (!booting) return
    const t = window.setTimeout(() => setBooting(false), BOOT_MS)
    const skip = (e: Event) => {
      e.preventDefault()
      setBooting(false)
    }
    window.addEventListener('keydown', skip, true)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', skip, true)
    }
  }, [booting])

  // esconde o cursor quando o mouse fica parado (fica mais limpo no telão)
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    let t = 0
    const wake = () => {
      setIdle(false)
      clearTimeout(t)
      t = window.setTimeout(() => setIdle(true), 2500)
    }
    window.addEventListener('mousemove', wake)
    return () => {
      clearTimeout(t)
      window.removeEventListener('mousemove', wake)
    }
  }, [])

  // F liga e desliga a tela cheia
  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen?.()
    else void document.documentElement.requestFullscreen?.().catch(() => {})
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey) toggleFull()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.title = `${scene.label} · Alerta Cidadão — Apresentação`
  }, [scene.label])

  const moving = prev >= 0
  const last = deck.atEnd

  return (
    <div className={'deck tone-' + scene.tone + (idle ? ' idle' : '') + (reduce ? ' still' : '')}>
      <TechField reduce={reduce} tone={scene.tone} />

      <header className="p-head">
        <a className="p-brand" href="/" aria-label="Alerta Cidadão, voltar ao site">
          <img src={img.logo} alt="" width="30" height="30" />
          <b>Alerta Cidadão</b>
        </a>
        <span className="p-hud" aria-hidden="true">
          <i className="dot" /> SISTEMA ONLINE · <Clock />
        </span>
        <div className="p-head-end">
          <button type="button" className="p-icon-btn" onClick={toggleFull} aria-label="Tela cheia (F)">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
            </svg>
          </button>
          <a className="p-exit" href="/">
            Voltar ao site
          </a>
        </div>
      </header>

      <main className="stage" aria-roledescription="apresentação" aria-label="Apresentação do Alerta Cidadão">
        {scenes.map((s, i) => {
          const isCur = i === cur
          const isPrev = i === prev
          const cls = [
            'scene',
            'tone-' + s.tone,
            isCur && 'active',
            isCur && moving && 'enter fx-' + s.fx + (dir > 0 ? ' fwd' : ' bwd'),
            isPrev && 'leave fx-' + scene.fx + (dir > 0 ? ' fwd' : ' bwd'),
          ]
            .filter(Boolean)
            .join(' ')
          return (
            <section
              key={s.id}
              id={s.id}
              className={cls}
              hidden={!isCur && !isPrev}
              inert={!isCur}
              aria-roledescription="cena"
              aria-label={`${i + 1} de ${scenes.length}: ${s.label}`}
            >
              <s.Body active={isCur && !booting} step={isCur ? step : i < cur ? s.steps - 1 : 0} reduce={reduce} />
            </section>
          )
        })}
        {moving && scene.fx === 'scan' && !reduce && <i key={cur} className={'sweep' + (dir > 0 ? '' : ' bwd')} aria-hidden="true" />}
        <span className="hud-corners" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </main>

      <footer className="p-foot">
        <div className="p-progress" aria-label="Cenas">
          {scenes.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={i === cur ? 'now' : i < cur ? 'done' : undefined}
              aria-label={`Ir para a cena ${i + 1}: ${s.label}`}
              aria-current={i === cur ? 'step' : undefined}
              onClick={() => deck.go(i)}
            >
              {i === cur && s.steps > 1 && <b style={{ width: ((step + 1) / s.steps) * 100 + '%' }} />}
            </button>
          ))}
        </div>
        <p className="p-pos" aria-live="polite" aria-atomic="true">
          <span className="mono">
            {pad(cur + 1)} / {pad(scenes.length)}
          </span>{' '}
          · {scene.label}
          {scene.steps > 1 && (
            <span className="p-sub">
              {' '}
              · etapa {step + 1} de {scene.steps}
            </span>
          )}
        </p>
        <p className="p-hint">
          {last ? (
            'Fim da apresentação'
          ) : (
            <>
              <kbd>→</kbd> ou passador para avançar
            </>
          )}
        </p>
        <div className="p-nav">
          <button type="button" className="p-back" onClick={deck.back} disabled={deck.position === 1} aria-label="Voltar">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className="p-next" onClick={deck.next} disabled={last}>
            Avançar
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </footer>

      {booting && (
        <div className="boot" role="status" onClick={() => setBooting(false)}>
          <div className="boot-box">
            <img src={img.logo} alt="" width="56" height="56" />
            <p className="boot-line">
              <span>ALERTA CIDADÃO</span> // apresentação
            </p>
            <ul aria-hidden="true">
              <li>conectando órgãos ............ ok</li>
              <li>carregando {pad(scenes.length)} cenas ........... ok</li>
              <li>triagem por IA ............... ok</li>
            </ul>
            <span className="boot-bar" aria-hidden="true">
              <i />
            </span>
            <span className="sr-only">Carregando a apresentação</span>
          </div>
        </div>
      )}
    </div>
  )
}
