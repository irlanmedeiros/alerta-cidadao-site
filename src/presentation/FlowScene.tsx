import { useEffect, useState } from 'react'
import { img } from '../assets/img'
import praca from '../assets/img/praca-banco.svg'
import type { SceneProps } from './scenes'

const PROTOCOL = 'CHM-2026-004817'

/** Fases da demonstração "Do celular à Guarda" (tocam sozinhas quando a cena entra). */
export const flowPhases = [
  {
    id: 'capture',
    hold: 2100,
    phone: 'Vídeo anexado',
    desk: 'Fila da central',
    field: 'Aguardando despacho',
    caption: 'Um morador registra o dano a um banco da praça e anexa um vídeo.',
  },
  {
    id: 'send',
    hold: 2000,
    phone: 'Enviando o relato',
    desk: 'Fila da central',
    field: 'Aguardando despacho',
    caption: 'O celular envia o relato, o vídeo e a localização. O cidadão recebe um protocolo.',
  },
  {
    id: 'filter',
    hold: 2800,
    phone: 'Protocolo gerado',
    desk: 'Fila da central',
    field: 'Aguardando despacho',
    caption: 'A triagem verifica a origem do vídeo, a localização informada e sinais de repetição.',
  },
  {
    id: 'classify',
    hold: 2700,
    phone: 'Registro recebido',
    desk: 'Fila da central',
    field: 'Aguardando despacho',
    caption:
      'O relato entrou como “Outros”. A IA identifica indícios de dano ao patrimônio e sugere essa categoria à central.',
  },
  {
    id: 'route',
    hold: 2200,
    phone: 'Encaminhado à Guarda',
    desk: 'Recebendo o chamado',
    field: 'Aguardando despacho',
    caption: 'A regra de encaminhamento envia o registro de segurança à central da Guarda de João Pessoa.',
  },
  {
    id: 'receive',
    hold: 3000,
    phone: 'Recebido na central',
    desk: 'Operador em avaliação',
    field: 'Aguardando despacho',
    caption: 'O operador abre o protocolo, assiste ao vídeo e confere onde o fato foi relatado.',
  },
  {
    id: 'dispatch',
    hold: 2300,
    phone: 'Em atendimento',
    desk: 'Equipe despachada',
    field: 'Recebendo o chamado',
    caption: 'Após avaliar a ocorrência, o operador despacha a equipe pelo sistema.',
  },
  {
    id: 'field',
    hold: 0,
    phone: 'Em atendimento',
    desk: 'Recebimento confirmado',
    field: 'Protocolo e local recebidos',
    caption:
      'O agente recebe o vídeo e a localização. A central vê a confirmação, e o cidadão acompanha o andamento pelo protocolo.',
  },
] as const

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
  const inbox = phase < 5 ? '0 novos' : phase === 5 ? '1 novo' : 'Em atendimento'
  const done = flowPhases
    .slice(0, phase + 1)
    .map((p) => p.id)
    .join(' ')

  return (
    <div className="cx" data-phase={ph.id} data-done={done}>
      <div className="cx-heading">
        <div>
          <p className="p-kicker">Ocorrência de segurança pública</p>
          <h2>
            Do celular <em>à Guarda.</em>
          </h2>
        </div>
        <span className="p-demo">Fluxo proposto · João Pessoa</span>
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
                <img src={praca} alt="" />
                <i className="cx-target" />
                <i className="cx-scan" />
                <span>Vídeo ilustrativo</span>
              </div>
              <div className="cx-message">
                <small>Relato · Outros</small>
                <p>“Estão danificando um banco aqui na praça.”</p>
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
                <span>Origem do vídeo</span>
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
              <small>Sugestão de triagem</small>
              <b>Relato de dano em praça</b>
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
            Central da Guarda · JP
          </h3>
          <div className="cx-monitor">
            <div className="cx-window">
              <i />
              <span>Painel da Guarda Civil Metropolitana</span>
            </div>
            <div className="cx-inbox">
              <div className="cx-inbox-head">
                <div>
                  <small>Órgão destinatário</small>
                  <h4>Guarda Municipal</h4>
                </div>
                <b>{inbox}</b>
              </div>
              <div className="cx-slot">
                <div className="cx-waiting">
                  <i />
                  <span>Aguardando o envio</span>
                </div>
                <div className="cx-received">
                  <img src={praca} alt="" />
                  <div>
                    <small>Novo chamado</small>
                    <strong>Relato de dano em praça</strong>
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
          <div className="cx-field">
            <span className="cx-field-ico">
              <i />
            </span>
            <div>
              <small>Aplicativo do agente</small>
              <b>{ph.field}</b>
            </div>
          </div>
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
      <p className="p-credit">
        Cenário e registros fictícios · Proposta de integração com a Guarda Municipal de João Pessoa
      </p>
    </div>
  )
}
