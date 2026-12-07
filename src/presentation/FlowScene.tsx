import { useEffect, useState } from 'react'
import { img } from '../assets/img'
import type { SceneProps } from './scenes'

/** Fases da demonstração "Do celular à central" (tocam sozinhas quando a cena entra). */
export const flowPhases = [
  {
    id: 'capture',
    hold: 1800,
    phone: 'Foto anexada',
    desk: 'Fila de atendimento',
    caption: 'O cidadão registra o descarte como “Outros” e anexa a foto do local.',
  },
  {
    id: 'send',
    hold: 1900,
    phone: 'Enviando registro',
    desk: 'Fila de atendimento',
    caption: 'O celular envia o relato, a foto e o GPS. O registro ganha um protocolo.',
  },
  {
    id: 'filter',
    hold: 2600,
    phone: 'Protocolo gerado',
    desk: 'Fila de atendimento',
    caption: 'A triagem confere a origem da foto, a coerência do GPS e os sinais de repetição.',
  },
  {
    id: 'classify',
    hold: 2100,
    phone: 'Registro recebido',
    desk: 'Fila de atendimento',
    caption: 'Neste exemplo de alta confiança, a IA reclassifica “Outros” como “Lixo acumulado”.',
  },
  {
    id: 'route',
    hold: 1900,
    phone: 'Encaminhando',
    desk: 'Recebendo o chamado',
    caption: 'A regra de encaminhamento do município direciona o protocolo à limpeza urbana.',
  },
  {
    id: 'receive',
    hold: 0,
    phone: 'Encaminhado à prefeitura',
    desk: 'Disponível para atendimento',
    caption: 'A equipe recebe foto, localização e relato. O cidadão acompanha o mesmo protocolo.',
  },
] as const

const PROTOCOL = 'CHM-2026-004818'

export default function FlowScene({ active, reduce }: SceneProps) {
  const last = flowPhases.length - 1
  const [phase, setPhase] = useState(reduce ? last : 0)

  // recomeça a cada vez que a cena entra
  useEffect(() => {
    if (!active) return
    setPhase(reduce ? last : 0)
  }, [active, reduce, last])

  useEffect(() => {
    if (!active || reduce || phase >= last) return
    const t = window.setTimeout(() => setPhase((p) => p + 1), flowPhases[phase].hold)
    return () => clearTimeout(t)
  }, [active, reduce, phase, last])

  const ph = flowPhases[phase]
  const done = flowPhases
    .slice(0, phase + 1)
    .map((p) => p.id)
    .join(' ')

  return (
    <div className="cx" data-phase={ph.id} data-done={done}>
      <div className="cx-heading">
        <div>
          <p className="p-kicker">Triagem de um chamado</p>
          <h2>
            Do celular <em>à central.</em>
          </h2>
        </div>
        <span className="p-demo">Demonstração ilustrativa</span>
      </div>

      <div className="cx-stage" aria-hidden="true">
        <div className="cx-unit cx-origin">
          <h3 className="cx-node">
            <span />
            App do cidadão
          </h3>
          <div className="cx-phone">
            <div className="cx-screen">
              <div className="cx-top">
                <span>14:02</span>
                <i />
              </div>
              <div className="cx-brand">
                <img src={img.logo} alt="" />
                <b>Novo chamado</b>
              </div>
              <div className="cx-capture">
                <img src={img.rio} alt="" />
                <i className="cx-target" />
                <i className="cx-scan" />
                <span>Foto do local</span>
              </div>
              <div className="cx-message">
                <small>Relato · Outros</small>
                <p>“Tem lixo acumulado debaixo da ponte.”</p>
                <span className="cx-gps">
                  <i /> Localização anexada
                </span>
                <span className="cx-id">{PROTOCOL}</span>
              </div>
              <div className="cx-status">{ph.phone}</div>
            </div>
          </div>
        </div>

        <div className="cx-wire cx-up">
          <span />
          <i />
          <i />
          <i />
        </div>

        <div className="cx-unit cx-engine">
          <h3 className="cx-node">
            <span />
            Triagem por IA
          </h3>
          <div className="cx-processor">
            <div className="cx-circuit">
              <svg viewBox="0 0 250 110" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <path id="cx-a" d="M1 15 H32 L64 46 H108" />
                  <path id="cx-b" d="M1 55 H108" />
                  <path id="cx-c" d="M1 95 H32 L64 64 H108" />
                  <path id="cx-o" d="M140 55 H250" />
                </defs>
                <g className="cx-lanes">
                  <use href="#cx-a" />
                  <use href="#cx-b" />
                  <use href="#cx-c" />
                  <use href="#cx-o" />
                </g>
                <g className="cx-streams">
                  <use href="#cx-a" />
                  <use href="#cx-b" />
                  <use href="#cx-c" />
                  <use href="#cx-o" />
                </g>
                <g className="cx-pins">
                  <path d="M106 25v8m9-8v8m10-8v8m10-8v8m9-8v8M106 77v8m9-8v8m10-8v8m10-8v8m9-8v8M94 40h8m-8 10h8m-8 10h8m-8 10h8m46-30h8m-8 10h8m-8 10h8m-8 10h8" />
                </g>
                <rect className="cx-chip" x="99" y="31" width="52" height="48" rx="8" />
                <rect className="cx-chip-in" x="103" y="35" width="44" height="40" rx="5" />
                <text x="125" y="62" textAnchor="middle">
                  IA
                </text>
              </svg>
            </div>
            <div className="cx-checks">
              <div>
                <span>Origem da foto</span>
                <b>App do cidadão</b>
              </div>
              <div>
                <span>Localização</span>
                <b>GPS coerente</b>
              </div>
              <div>
                <span>Repetição</span>
                <b>Sem indícios</b>
              </div>
            </div>
            <div className="cx-result">
              <small>Tipo reconhecido</small>
              <b>Lixo acumulado</b>
            </div>
          </div>
        </div>

        <div className="cx-wire cx-down">
          <span />
          <i />
          <i />
          <i />
        </div>

        <div className="cx-unit cx-dest">
          <h3 className="cx-node">
            <span />
            Painel da prefeitura
          </h3>
          <div className="cx-monitor">
            <div className="cx-window">
              <i />
              <span>Central de atendimento</span>
            </div>
            <div className="cx-inbox">
              <div className="cx-inbox-head">
                <div>
                  <small>Órgão responsável</small>
                  <h4>Limpeza urbana</h4>
                </div>
                <b>{ph.id === 'receive' ? '1 novo' : '0 novos'}</b>
              </div>
              <div className="cx-slot">
                <div className="cx-waiting">
                  <i />
                  <span>Aguardando o envio</span>
                </div>
                <div className="cx-received">
                  <img src={img.rio} alt="" />
                  <div>
                    <small>Novo chamado</small>
                    <strong>Lixo acumulado</strong>
                    <span>{PROTOCOL}</span>
                  </div>
                </div>
              </div>
              <div className="cx-foot">
                <i />
                <span>{ph.desk}</span>
              </div>
            </div>
          </div>
          <div className="cx-stand" />
        </div>
      </div>

      <div className="cx-narration">
        <div className="cx-bars" aria-hidden="true">
          {flowPhases.map((p, i) => (
            <i key={p.id} className={i === phase ? 'now' : i < phase ? 'done' : undefined} />
          ))}
        </div>
        <p key={ph.id} className="cx-caption" aria-live="polite">
          {ph.caption}
        </p>
      </div>
      <p className="p-credit">Foto reenquadrada do Rio Acari · Tânia Rêgo/Agência Brasil · CC BY 3.0 BR</p>
    </div>
  )
}
