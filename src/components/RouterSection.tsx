import { useRef, useState } from 'react'
import { FIRST_PROTOCOL, ROUTER_DEFAULT, formatProtocol, routerOptions } from '../data/content'
import { ArrowRight } from './icons'

/* Linhas vermelhas decorativas em volta do painel (posição em % da área) */
const links = [
  { left: '4%', top: '18%', width: '9%', transform: 'rotate(4deg)' },
  { left: '62%', top: '10%', width: '14%', transform: 'rotate(-12deg)' },
  { left: '83%', top: '30%', width: '12%', transform: 'rotate(3deg)' },
  { left: '30%', top: '8%', width: '4%', transform: 'rotate(-70deg)' },
  { left: '8%', top: '84%', width: '7%', transform: 'rotate(-2deg)' },
  { left: '78%', top: '82%', width: '9%', transform: 'rotate(-30deg)' },
]

/** "Para onde vai o meu chamado?": escolha o tipo e veja o órgão de destino. */
export default function RouterSection() {
  const [selected, setSelected] = useState(ROUTER_DEFAULT)
  const [shown, setShown] = useState(ROUTER_DEFAULT)
  const [proto, setProto] = useState(FIRST_PROTOCOL)
  const [swapping, setSwapping] = useState(false)
  const timer = useRef<number>(undefined)

  const pick = (key: string) => {
    setSelected(key)
    setSwapping(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setShown(key)
      setProto((n) => n + 1 + Math.floor(Math.random() * 6))
      setSwapping(false)
    }, 180)
  }

  const result = routerOptions.find((o) => o.key === shown)!

  return (
    <section className="router" id="para-onde">
      <div className="router-head rv">
        <h2 className="title">
          Cada caso tem
          <br />
          <span className="red">um destino certo.</span>
        </h2>
        <p className="sub">
          Você não precisa saber a quem ligar. Escolha o que está acontecendo e veja para onde o chamado vai.
        </p>
      </div>
      <div className="router-stage">
        <div className="giant" aria-hidden="true">
          Para onde?
        </div>
        <div className="links" aria-hidden="true">
          {links.map((s, i) => (
            <span key={i} style={s}></span>
          ))}
        </div>
        <div className="panel" data-ui role="group" aria-label="Escolha o tipo de ocorrência">
          <div className="panel-top">
            <b>Novo chamado</b>
            <span>O que está acontecendo?</span>
          </div>
          <div className="opts">
            {routerOptions.map((o) => (
              <button
                key={o.key}
                className="opt"
                type="button"
                aria-pressed={selected === o.key}
                onClick={() => pick(o.key)}
              >
                {o.label} {o.emergency ? <span className="em">Emergência</span> : <small>Chamado</small>}
              </button>
            ))}
          </div>
          <div className={'result' + (swapping ? ' swap' : '')} aria-live="polite">
            <div>
              <span className="proto">{formatProtocol(proto)}</span>
              <p className="to">{result.to}</p>
            </div>
            <span className="go" aria-hidden="true">
              <ArrowRight width={2.6} />
            </span>
            <p className="note">{result.note}</p>
          </div>
        </div>
      </div>
      <p className="router-note">
        Destinos de exemplo. Cada órgão e cada regra são configurados pela administração da plataforma.
      </p>
    </section>
  )
}
