import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { HOW_STEP_MS, howSteps, howTimeline } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Kicker } from './icons'

const RING = 138.2 // circunferência do anel (r = 22)

/** O que é + quem usa + como funciona (etapas clicáveis que atualizam a tela do celular). */
export default function HowItWorks() {
  const reduce = useReducedMotion()
  const [cur, setCur] = useState(0)
  const [hover, setHover] = useState(false)
  const [tick, setTick] = useState(0) // reinicia o temporizador após um clique

  useEffect(() => {
    if (reduce || hover) return
    const id = window.setInterval(() => setCur((c) => (c + 1) % howSteps.length), HOW_STEP_MS)
    return () => clearInterval(id)
  }, [reduce, hover, tick])

  const st = howSteps[cur]
  const last = cur === howSteps.length - 1

  return (
    <section className="sec paper" id="como-funciona">
      <div className="wrap">
        <div className="about-grid">
          <div className="about-left rv">
            <Kicker>O que é</Kicker>
            <h2 className="title">
              Um canal direto
              <br />
              <span className="red">com a cidade.</span>
            </h2>
            <p className="lead">
              O Alerta Cidadão recebe <strong>ocorrências públicas</strong> enviadas por cidadãos, com foto,
              vídeo e localização, e <strong>encaminha cada uma ao órgão responsável</strong>, com apoio de
              inteligência artificial e revisão humana.
            </p>
          </div>
          <div className="about-right rv">
            <p className="who-title">Quem usa o sistema</p>
            <ul className="who">
              <li>
                <b>Cidadão sem cadastro</b>
                <span>App do cidadão</span>
                <p>Qualquer pessoa. Pode abrir chamados e emergências.</p>
              </li>
              <li>
                <b>Cidadão cadastrado</b>
                <span>App do cidadão</span>
                <p>Pode validar e-mail, telefone e documento, o que dá mais confiança aos chamados.</p>
              </li>
              <li>
                <b>Guarda em campo</b>
                <span>App da guarda</span>
                <p>Cadastrado pelo administrador. Recebe despachos e verifica cenas por vídeo.</p>
              </li>
              <li>
                <b>Equipe de órgão</b>
                <span>Painel, no navegador</span>
                <p>Gestor ou atendente. Vê só os chamados do próprio órgão.</p>
              </li>
              <li>
                <b>Administrador geral</b>
                <span>Painel, no navegador</span>
                <p>Gerencia órgãos, regras, usuários e permissões.</p>
              </li>
              <li>
                <b>Rede de apoio</b>
                <span>SMS e link</span>
                <p>Pessoa de confiança indicada por uma vítima com medida protetiva. Não tem conta.</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="how" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          <div className="steps-wrap rv">
            <Kicker>Como funciona</Kicker>
            <h2 className="title" style={{ marginBottom: 40 }}>
              Do celular
              <br />
              <span className="red">ao órgão certo.</span>
            </h2>
            <ol className="steps" role="tablist" aria-label="Etapas de um chamado">
              {howSteps.map((s, i) => {
                const done = i === howSteps.length - 1
                const offset = RING * (1 - (i + 1) / howSteps.length)
                return (
                  <li key={s.title}>
                    <button
                      className="step"
                      type="button"
                      role="tab"
                      aria-selected={i === cur}
                      onClick={() => {
                        setCur(i)
                        setTick((t) => t + 1)
                      }}
                    >
                      <span className={'ring' + (done ? ' done' : '')} aria-hidden="true">
                        <svg viewBox="0 0 52 52">
                          <circle className="bg" cx="26" cy="26" r="22" fill="none" strokeWidth="5" />
                          <circle
                            className="fg"
                            cx="26"
                            cy="26"
                            r="22"
                            fill="none"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeDasharray={RING}
                            strokeDashoffset={offset}
                          />
                        </svg>
                        <b>{i + 1}</b>
                      </span>
                      <span>
                        <h3>{s.title}</h3>
                        <p>{s.text}</p>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="how-phone rv">
            <div
              className="phone"
              data-ui
              role="tabpanel"
              aria-label="Tela Meus protocolos do app do cidadão"
            >
              <div className="ph-status">
                <span>9:41</span>
                <i aria-hidden="true"></i>
              </div>
              <p className="ph-title">Meus protocolos</p>
              <div className="week" aria-hidden="true">
                <div>
                  <span>S</span>
                  <span className="r g"></span>
                  <span>30</span>
                </div>
                <div>
                  <span>T</span>
                  <span className="r"></span>
                  <span>1</span>
                </div>
                <div>
                  <span>Q</span>
                  <span className="r p" style={{ '--v': '60%' } as CSSProperties}></span>
                  <span>2</span>
                </div>
                <div>
                  <span>Q</span>
                  <span className="r"></span>
                  <span>3</span>
                </div>
                <div className="today">
                  <span>S</span>
                  <span
                    className={'r ' + (last ? 'g' : 'p')}
                    style={{ '--v': st.ring } as CSSProperties}
                  ></span>
                  <span>5</span>
                </div>
                <div>
                  <span>S</span>
                  <span className="r"></span>
                  <span>6</span>
                </div>
                <div>
                  <span>D</span>
                  <span className="r"></span>
                  <span>7</span>
                </div>
              </div>
              <div className="detail">
                <div className="detail-top">
                  <b>CHM-2026-004817</b>
                  <span className={'tag ' + st.tag[1]}>{st.tag[0]}</span>
                </div>
                <h4>Enchente</h4>
                <p className="s">{st.sub}</p>
                <ul className="tl">
                  {howTimeline.map(([label, time], k) => {
                    const cls = [k < st.on && 'on', k === st.on - 1 && !last && 'now']
                      .filter(Boolean)
                      .join(' ')
                    return (
                      <li key={label} className={cls || undefined}>
                        <span>{label}</span>
                        <span>{time}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
              <div className="ph-sec">
                <b>Anteriores</b>
                <span>2 chamados</span>
              </div>
              <div className="card">
                <span className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#a86a00" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="8" />
                    <path d="M8 13c1.5-2 6.5-2 8 0" />
                  </svg>
                </span>
                <span>
                  <b>Buraco na rua</b>
                  <small>Prefeitura · 28 nov</small>
                </span>
                <span className="tag tag-a">Em atendimento</span>
              </div>
              <div className="tabbar" aria-hidden="true">
                <div className="tabs">
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 11l8-7 8 7v9H4z" />
                    </svg>
                    Início
                  </span>
                  <span className="on">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="5" y="4" width="14" height="16" rx="2" />
                      <path d="M9 9h6M9 13h6" />
                    </svg>
                    Protocolos
                  </span>
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 20c1.5-4 14.5-4 16 0" />
                    </svg>
                    Conta
                  </span>
                </div>
                <span className="plus">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
