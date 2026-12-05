import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Kicker } from './icons'

/** Proteção à mulher: botão de pânico e regras de compartilhamento de posição. */
export default function Protection() {
  const reduce = useReducedMotion()
  const ring = useRef<SVGCircleElement>(null)

  // anel do botão de pânico enche e esvazia quando a seção aparece
  useEffect(() => {
    const el = ring.current
    if (!el) return
    if (reduce) {
      el.style.strokeDashoffset = '0'
      return
    }
    let anim: Animation | undefined
    const o = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return
      anim = el.animate(
        [{ strokeDashoffset: 578 }, { strokeDashoffset: 0, offset: 0.5 }, { strokeDashoffset: 0 }],
        { duration: 2400, iterations: Infinity, easing: 'cubic-bezier(.4,0,.2,1)' },
      )
      o.disconnect()
    })
    o.observe(el)
    return () => {
      o.disconnect()
      anim?.cancel()
    }
  }, [reduce])

  return (
    <section className="sec" id="protecao" style={{ background: 'var(--bg)' }}>
      <div className="wrap">
        <div className="rv">
          <Kicker>Proteção à mulher</Kicker>
          <h2 className="title">
            Socorro com
            <br />
            <span className="red">um toque.</span>
          </h2>
          <p className="sub">
            Para mulheres com medida protetiva de urgência ativa, o app vira um botão de socorro e uma forma
            de compartilhar a posição com a guarda e com pessoas de confiança.
          </p>
        </div>
        <div className="prot-grid">
          <div className="prot-main rv">
            <div className="hold" aria-hidden="true">
              <svg viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="92" fill="none" stroke="#2e2e2e" strokeWidth="8" />
                <circle
                  ref={ring}
                  cx="100"
                  cy="100"
                  r="92"
                  fill="none"
                  stroke="#ea1a23"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="578"
                  strokeDashoffset="578"
                />
              </svg>
              <div className="hold-btn">
                <div>
                  <span>1,2 s</span>segure
                </div>
              </div>
            </div>
            <h3>Botão de pânico</h3>
            <p>
              Segurar o botão por 1,2 segundo abre uma emergência despachada à guarda, mesmo sem GPS. O tempo
              evita acionamentos por engano.
            </p>
            <p>
              A medida é cadastrada por um administrador autorizado, para uma cidadã que já tem conta. A tela
              só aparece com a medida ativa e tem um nome discreto no app. O chamado tem descrição neutra.
            </p>
          </div>
          <div className="prot-list">
            <div className="pi rv">
              <span className="k">1</span>
              <b>Só a última posição</b>
              <p>
                Com o compartilhamento ligado, o celular envia a posição de tempos em tempos. Cada nova
                substitui a anterior.
              </p>
            </div>
            <div className="pi rv">
              <span className="k">20 min</span>
              <b>Alerta de sinal perdido</b>
              <p>
                Se a posição ficar parada por mais de 20 minutos com o compartilhamento ligado, o painel abre
                um alerta.
              </p>
            </div>
            <div className="pi rv">
              <span className="k">5</span>
              <b>Contatos de confiança</b>
              <p>
                Convidados por SMS, precisam aceitar. No pânico, recebem um link que mostra só a posição e
                expira ao fim do alerta. Dados do agressor nunca são enviados.
              </p>
            </div>
            <div className="pi rv">
              <span className="k">0</span>
              <b>Encerramentos pela vítima</b>
              <p>
                A própria vítima não encerra o alerta, para evitar coação. Quem encerra é a administração, ou
                o alerta termina quando o chamado é finalizado.
              </p>
            </div>
            <p className="prot-foot rv">
              A lista de alertas no painel não mostra a posição. Ela aparece só no detalhe, e cada abertura é
              registrada, inclusive a consulta do guarda despachado.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
