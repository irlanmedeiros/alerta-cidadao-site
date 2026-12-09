import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { FIRST_PROTOCOL, HERO_SCENE_MS, formatProtocol, heroScenes } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { ArrowRight } from './icons'

/**
 * Primeira tela. À esquerda o título; à direita uma foto grande com um cartão de chamado
 * que troca de órgão a cada HERO_SCENE_MS. Ao clicar numa aba, a troca automática para.
 */
export default function Hero() {
  const reduce = useReducedMotion()
  const [ready, setReady] = useState(false)
  const [cur, setCur] = useState(0) // foto e aba selecionadas
  const [shown, setShown] = useState(0) // conteúdo do cartão (troca com pequeno atraso)
  const [proto, setProto] = useState(FIRST_PROTOCOL)
  const [out, setOut] = useState(false)
  const [paused, setPaused] = useState(false)
  const swapTimer = useRef<number>(undefined)

  // dispara as animações de entrada depois do primeiro paint. O timeout é reserva para quando
  // o navegador não pinta quadros (aba aberta em segundo plano): o hero nunca fica vazio.
  useEffect(() => {
    let inner = 0
    const go = () => setReady(true)
    const outer = requestAnimationFrame(() => (inner = requestAnimationFrame(go)))
    const fallback = window.setTimeout(go, 600)
    return () => {
      cancelAnimationFrame(outer)
      cancelAnimationFrame(inner)
      clearTimeout(fallback)
    }
  }, [])

  const show = (i: number) => {
    setCur(i)
    setOut(true)
    clearTimeout(swapTimer.current)
    swapTimer.current = window.setTimeout(
      () => {
        setShown(i)
        setProto((p) => p + 1)
        setOut(false)
      },
      reduce ? 0 : 280,
    )
  }

  // troca automática
  useEffect(() => {
    if (reduce || paused) return
    const id = window.setTimeout(() => show((cur + 1) % heroScenes.length), HERO_SCENE_MS)
    return () => clearTimeout(id)
  }, [cur, paused, reduce])

  useEffect(() => () => clearTimeout(swapTimer.current), [])

  const sc = heroScenes[shown]
  const isPaused = paused || reduce

  return (
    <section className={'hero' + (ready ? ' ready' : '')} id="topo">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 aria-label="Viu o problema? A cidade resolve.">
            <span className="line">
              <span>Viu o problema?</span>
            </span>
            <span className="line">
              <span>A cidade resolve.</span>
            </span>
          </h1>
          <p className="hero-sub fu">
            O Cidadão Alerta leva sua ocorrência, com foto, vídeo e localização, direto ao órgão responsável.
          </p>
          <div className="hero-actions fu">
            <a className="btn" href="#baixar">
              Baixar o app
              <ArrowRight />
            </a>
            <a className="btn btn-soft" href="#para-onde">
              Para onde vai o meu chamado?
            </a>
          </div>
          <p className="hero-pill fu">
            <i aria-hidden="true"></i>Pode usar sem cadastro. Emergência nunca é bloqueada.
          </p>
          <p className="hero-orgs fu">
            <span>
              <b>5</b>órgãos conectados:
            </span>
            <span>Bombeiros</span>
            <span>SAMU</span>
            <span>Defesa Civil</span>
            <span>Guarda</span>
            <span>Prefeitura</span>
          </p>
        </div>

        <div
          className={'stage' + (isPaused ? ' paused' : '')}
          style={{ '--dur': HERO_SCENE_MS + 'ms' } as CSSProperties}
        >
          <div className="stage-frame">
            {heroScenes.map((s, i) => (
              <img
                key={s.photo}
                className={i === cur ? 'on' : undefined}
                src={s.photo}
                alt={s.alt}
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            ))}
            <span className="stage-place">{heroScenes[cur].place}</span>
          </div>
          <div className={'ticket' + (out ? ' out' : '')} aria-live="polite">
            <div className="ticket-top">
              <span>{formatProtocol(proto)}</span>
              <span className={'tag swap ' + sc.tag[1]}>{sc.tag[0]}</span>
            </div>
            <h2 className="swap">{sc.type}</h2>
            <div className="ticket-to">
              <span className="go" aria-hidden="true">
                <ArrowRight width={2.6} />
              </span>
              <span className="swap">
                <small>Encaminhado para</small>
                <b>{sc.to}</b>
              </span>
            </div>
            <div className="ticket-steps">
              <span className="done">Recebido</span>
              <span className="done">Encaminhado</span>
              <span className="now">A caminho</span>
            </div>
          </div>
          <div className="stage-tabs" role="tablist" aria-label="Tipos de chamado">
            {heroScenes.map((s, i) => (
              <button
                key={s.tab}
                type="button"
                role="tab"
                aria-selected={i === cur}
                onClick={() => {
                  setPaused(true)
                  show(i)
                }}
              >
                {s.tab}
                {/* a key reinicia a barra de progresso a cada troca */}
                <i key={i === cur ? 'on' : 'off'}></i>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
