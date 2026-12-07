import type { CSSProperties, ReactNode } from 'react'
import { CountUp, Decode } from './fx'
import FlowScene from './FlowScene'

export type SceneProps = { active: boolean; step: number; reduce: boolean }

export type Scene = {
  id: string
  /** nome curto que aparece no rodapé */
  label: string
  tone: 'dark' | 'paper'
  /** efeito de entrada: varredura, círculo ou deslize com falha digital */
  fx: 'scan' | 'iris' | 'glitch'
  /** quantas vezes o botão de avançar fica nesta cena (etapas) */
  steps: number
  Body: (p: SceneProps) => ReactNode
}

/** O mesmo chamado acompanha a apresentação inteira. */
const PROTOCOL = 'CHM-2026-004817'

/** Etapas da cena "Como funciona", no exemplo da praça em João Pessoa. */
export const guardaSteps: { title: string; text: string; tag: string; sub: string; on: number }[] = [
  {
    title: 'O cidadão registra',
    text: 'Descrição, vídeo ou foto e localização, com ou sem cadastro. O protocolo sai na hora.',
    tag: 'Recebido',
    sub: 'Banco danificado na praça',
    on: 1,
  },
  {
    title: 'O sistema avalia',
    text: 'Origem da mídia, GPS e repetições formam uma pontuação de confiança que ajuda a ordenar a fila.',
    tag: 'Alta confiança',
    sub: 'Vídeo do app · GPS coerente · sem repetição',
    on: 2,
  },
  {
    title: 'Chega à central da Guarda',
    text: 'A regra municipal envia as ocorrências de segurança em espaços públicos à central, que decide o despacho.',
    tag: 'Encaminhado',
    sub: 'Regra: segurança em praça → Guarda Municipal',
    on: 3,
  },
  {
    title: 'O cidadão acompanha',
    text: 'Pelo protocolo, cada etapa aparece com data e hora. As anotações internas da equipe ficam só com a Guarda.',
    tag: 'Em atendimento',
    sub: 'Equipe no local',
    on: 5,
  },
]

const guardaTimeline: [string, string][] = [
  ['Relato registrado', '14:02'],
  ['Confiança avaliada', '14:02'],
  ['Recebido na central da Guarda', '14:03'],
  ['Equipe despachada', '14:05'],
  ['Equipe no local', '14:12'],
]

/* -------------------------------------------------------------------------- */

function Kicker({ children }: { children: string }) {
  return <p className="p-kicker">{children}</p>
}

function Demo({ children = 'Simulação' }: { children?: string }) {
  return <span className="p-demo">{children}</span>
}

/** Cantos de mira (HUD) em volta de um elemento */
function Reticle() {
  return (
    <span className="reticle" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  )
}

const Ico = {
  pin: (
    <>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  check: <path d="m4 12 5 5L20 6" />,
  phone: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <path d="M10 5h4m-3 14h2" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="12" rx="2" />
      <path d="M7 10V7a5 5 0 1 1 10 0v3m-5 5v3" />
    </>
  ),
}
function Icon({ d }: { d: keyof typeof Ico }) {
  return (
    <svg className="p-ico" viewBox="0 0 24 24" aria-hidden="true">
      {Ico[d]}
    </svg>
  )
}

/** Coluna de quadro: rótulo, título e itens */
function col(meta: string, title: string, items: string[]) {
  return (
    <>
      <span className="meta">{meta}</span>
      <h3>{title}</h3>
      <ul>
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </>
  )
}

/** Quadro de três colunas que aparecem uma por vez a cada clique. */
function Matrix({ step, cols }: { step: number; cols: ReactNode[] }) {
  return (
    <div className="matrix">
      {cols.map((c, i) => (
        <article key={i} className={i <= step ? 'shown' : undefined} aria-hidden={i > step || undefined}>
          {c}
        </article>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------- */

function Abertura({ active, reduce }: SceneProps) {
  return (
    <div className="hero-scene">
      <div className="hero-copy">
        <Kicker>Proposta de integração · João Pessoa</Kicker>
        <h1 className="glitch">
          Da praça à <br />
          <em>central da Guarda.</em>
        </h1>
        <p className="p-lead">
          Alerta Cidadão para a Guarda Civil Metropolitana de João Pessoa. Um protocolo conecta o relato da
          população, a decisão da central e o atendimento em campo.
        </p>
      </div>
      <div className="hero-radar" aria-hidden="true">
        <span className="hero-tag">
          <i /> GCM · JOÃO PESSOA ·{' '}
          <Decode text="CENTRAL ONLINE" active={active} reduce={reduce} delay={500} />
        </span>
        <div className="radar">
          <span className="radar-sweep" />
          <i className="blip b1" />
          <i className="blip b2" />
          <i className="blip b3" />
          <b className="radar-core" />
          <Reticle />
        </div>
        <p className="radar-label">Central da Guarda</p>
        <div className="radar-stations">
          <span>Cidadão</span>
          <span>Central</span>
          <span>Agente</span>
        </div>
      </div>
    </div>
  )
}

function ComoFunciona({ step }: SceneProps) {
  const st = guardaSteps[step]
  const last = step === guardaSteps.length - 1
  return (
    <div className="split">
      <div className="copy">
        <Kicker>Como funciona</Kicker>
        <h2>
          Do celular <br />
          <em>à central da Guarda.</em>
        </h2>
        <ol className="how-steps" aria-label="Etapas de um chamado">
          {guardaSteps.map((s, i) => (
            <li
              key={s.title}
              className={i === step ? 'now' : i < step ? 'done' : undefined}
              aria-current={i === step ? 'step' : undefined}
            >
              <b>{String(i + 1).padStart(2, '0')}</b>
              <span>
                <strong>{s.title}</strong>
                <small>{s.text}</small>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div className="how-device">
        <div className="device">
          <div className="device-top">
            <span>14:02</span>
            <i />
          </div>
          <p className="device-title">Meus protocolos</p>
          <div className="device-card">
            <div className="device-row">
              <b className="mono">{PROTOCOL}</b>
              <span className={'chip' + (last || step === 1 ? ' ok' : step === 2 ? ' warn' : '')}>
                {st.tag}
              </span>
            </div>
            <h3>Dano em praça</h3>
            <p>{st.sub}</p>
            <ul className="device-tl">
              {guardaTimeline.map(([label, time], k) => (
                <li key={label} className={k < st.on ? (k === st.on - 1 && !last ? 'now' : 'on') : undefined}>
                  <span>{label}</span>
                  <time>{time}</time>
                </li>
              ))}
            </ul>
          </div>
          <div className="device-meter" aria-hidden="true">
            <i style={{ width: ((step + 1) / guardaSteps.length) * 100 + '%' }} />
          </div>
        </div>
        <Demo>Tela do app do cidadão · simulação</Demo>
      </div>
    </div>
  )
}

function Registro({ active, reduce }: SceneProps) {
  return (
    <div className="split">
      <div className="copy">
        <Kicker>Registro do cidadão</Kicker>
        <h2>
          Um pedido de apoio <br />
          <em>chega da praça.</em>
        </h2>
        <p className="p-lead">
          Um morador relata que bancos de uma praça estão sendo danificados. Ele envia um vídeo e a
          localização pelo celular. A central recebe a descrição original, e o morador guarda o protocolo para
          acompanhar o atendimento.
        </p>
      </div>
      <div className="p-card">
        <div className="p-card-head">
          <span className="meta">App do cidadão</span>
          <Demo />
        </div>
        <div className="p-card-body">
          <span className="icon-tile">
            <Icon d="pin" />
          </span>
          <span className="meta">Relato fictício · João Pessoa</span>
          <h3>Pedido de apoio à Guarda</h3>
          <p className="quote">“Estão danificando um banco aqui na praça.”</p>
          <div className="data-row">
            <span>Anexos</span>
            <b>Vídeo e localização</b>
          </div>
          <div className="data-row">
            <span>Protocolo</span>
            <span className="ticket">
              <Decode text={PROTOCOL} active={active} reduce={reduce} delay={350} duration={900} />
            </span>
          </div>
        </div>
        <div className="p-card-foot">
          <Icon d="check" />
          Recebido às 14h02 · Cadastro opcional
        </div>
      </div>
    </div>
  )
}

function Encaminhamento({ active, reduce }: SceneProps) {
  return (
    <div className="split">
      <div className="copy">
        <Kicker>Roteamento</Kicker>
        <h2>
          A ocorrência entra <br />
          <em>na fila da Guarda.</em>
        </h2>
        <p className="p-lead">
          Na configuração proposta, os chamados de segurança em espaços municipais chegam à central da Guarda.
          O atendente abre o ponto no mapa, confere o relato e decide qual encaminhamento a situação exige.
        </p>
      </div>
      <div className="p-card">
        <div className="p-card-head">
          <span className="meta">Rota do chamado</span>
          <Demo />
        </div>
        <div className="map">
          <svg viewBox="0 0 560 248" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <pattern
                id="p-blocks"
                width="69"
                height="49"
                patternTransform="rotate(-17)"
                patternUnits="userSpaceOnUse"
              >
                <rect x="4" y="5" width="58" height="36" rx="3" fill="#ebe8e0" stroke="#d9d4c8" />
              </pattern>
            </defs>
            <rect width="560" height="248" fill="#f4f2ec" />
            <rect width="560" height="248" fill="url(#p-blocks)" />
            <path d="M-20 40Q152 13 247 129T600 210" fill="none" stroke="#c9dbe0" strokeWidth="23" />
            <path
              d="M-20 190 580 14M169-10l86 279M440-20l-49 289"
              stroke="#fbfaf7"
              strokeWidth="12"
              fill="none"
            />
            <path
              className="route"
              d="M102 169 208 136 226 153 389 105 424 77"
              fill="none"
              stroke="#ea1a23"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
            />
            <circle cx="102" cy="169" r="8" fill="#fff" stroke="#ea1a23" strokeWidth="4" />
            <circle className="ripple" cx="424" cy="77" r="25" fill="#ea1a23" />
            <circle className="ripple r2" cx="424" cy="77" r="25" fill="#ea1a23" />
            <circle cx="424" cy="77" r="11" fill="#ea1a23" stroke="#fff" strokeWidth="4" />
          </svg>
          <span className="map-coords" aria-hidden="true">
            <Decode text="-7.1153 · -34.8610" active={active} reduce={reduce} delay={300} />
          </span>
        </div>
        <div className="p-card-body compact">
          <span className="meta">Destino configurado · Mapa ilustrativo</span>
          <h3>Central da Guarda</h3>
          <p>Possível dano ao patrimônio público.</p>
        </div>
        <div className="p-card-foot spread">
          <span>Mesmo protocolo</span>
          <span className="ticket">{PROTOCOL}</span>
        </div>
      </div>
    </div>
  )
}

function Atendimento() {
  const items: [string, string][] = [
    ['14h02', 'Relato registrado'],
    ['14h03', 'Recebido na central da Guarda'],
    ['14h05', 'Equipe despachada pelo operador'],
    ['14h12', 'Equipe no local'],
  ]
  return (
    <div className="split">
      <div className="copy">
        <Kicker>Despacho e retorno</Kicker>
        <h2>
          A central despacha. <br />
          <em>O agente recebe.</em>
        </h2>
        <p className="p-lead">
          Depois de conferir o relato, o operador despacha a equipe. No aplicativo da Guarda, o agente recebe
          o local e o vídeo. A central atualiza o atendimento, e o cidadão vê o andamento público pelo
          protocolo.
        </p>
      </div>
      <div className="p-card">
        <div className="p-card-head">
          <span className="meta">Histórico do protocolo</span>
          <Demo />
        </div>
        <div className="p-card-body">
          <span className="ticket">{PROTOCOL}</span>
          <ol className="timeline">
            {items.map(([t, label], i) => (
              <li key={label} style={{ '--o': i } as CSSProperties}>
                <time>{t}</time>
                <b>{label}</b>
              </li>
            ))}
          </ol>
        </div>
        <div className="p-card-foot">
          <Icon d="phone" />
          Horários fictícios para demonstração
        </div>
      </div>
    </div>
  )
}

const BARS = [
  6, 13, 10, 22, 32, 16, 37, 29, 19, 35, 48, 31, 18, 26, 38, 14, 10, 22, 38, 47, 24, 30, 16, 10, 23, 36, 46,
  30, 24, 18, 12, 8, 22, 32, 45, 24, 16, 30, 39, 25, 13, 29, 20, 12, 6,
]

function Inteligencia({ active, reduce }: SceneProps) {
  return (
    <div className="split">
      <div className="copy">
        <Kicker>Inteligência artificial</Kicker>
        <h2>
          A fala do vídeo <br />
          <em>chega por escrito.</em>
        </h2>
        <p className="p-lead">
          O operador pode localizar o trecho do vídeo em que o morador explica o ocorrido. A triagem sugere a
          categoria e pode reclassificar “Outros” quando há confiança alta. A central avalia a urgência e
          decide o despacho.
        </p>
      </div>
      <figure className="console">
        <figcaption>
          <span>Vídeo do chamado</span>
          <Demo>Exemplo ilustrativo</Demo>
        </figcaption>
        <div className="sound" aria-hidden="true">
          <div className="bars">
            {BARS.map((h, n) => (
              <i key={n} style={{ '--h': h + '%', '--n': n } as CSSProperties} />
            ))}
          </div>
          <i className="playhead" />
        </div>
        <div className="console-body">
          <span className="console-label">Transcrição · 00:04</span>
          <blockquote className="typed">“Estão danificando um banco aqui na praça.”</blockquote>
          <div className="inference">
            <span>Tipo sugerido</span>
            <strong>
              <Decode text="Ocorrência de segurança" active={active} reduce={reduce} delay={1100} />
            </strong>
          </div>
          <div className="confidence" aria-hidden="true">
            <span>Confiança</span>
            <i>
              <b />
            </i>
            <em>alta</em>
          </div>
        </div>
      </figure>
    </div>
  )
}

function Verificacao({ active, reduce }: SceneProps) {
  return (
    <div className="split">
      <div className="copy">
        <Kicker>Verificação em campo · Acesso restrito</Kicker>
        <h2>
          Uma placa no vídeo. <br />
          <em>Um recorte para conferir.</em>
        </h2>
        <p className="p-lead">
          A leitura de placas compara os caracteres visíveis com a lista de veículos procurados. O
          reconhecimento facial compara rostos com a lista de pessoas procuradas. A central confere o recorte
          e confirma ou descarta a sugestão. Qualquer providência depende de avaliação humana.
        </p>
      </div>
      <figure className="console">
        <figcaption>
          <span>Verificação por vídeo</span>
          <Demo>Simulação visual</Demo>
        </figcaption>
        <div className="scan-field" aria-hidden="true">
          <div className="crop">
            <div className="plate">
              <b>BRASIL</b>
              <strong>ABC1D23</strong>
            </div>
            <i className="scanner" />
          </div>
        </div>
        <div className="console-body">
          <span className="console-label">Leitura ilustrativa</span>
          <strong className="plate-read">
            <Decode text="ABC1D23" active={active} reduce={reduce} delay={700} duration={800} />
          </strong>
          <span className="review">Recorte disponível para revisão</span>
        </div>
      </figure>
    </div>
  )
}

function Protecao() {
  return (
    <div className="split">
      <div className="copy">
        <Kicker>Proteção à mulher</Kicker>
        <h2>
          Um pedido discreto <br />
          <em>aciona a Guarda.</em>
        </h2>
        <p className="p-lead">
          Com a medida protetiva ativa cadastrada, a mulher pressiona o botão de socorro por 1,2 segundo. Na
          proposta para João Pessoa, a central recebe a emergência e coordena o atendimento com a equipe
          responsável.
        </p>
      </div>
      <div className="p-card">
        <div className="p-card-head">
          <span className="meta">Fluxo de proteção</span>
          <Demo />
        </div>
        <div className="p-card-body sos-body">
          <div className="signal" aria-hidden="true">
            <i />
            <i />
            <i />
            <b>SOS</b>
          </div>
          <h3>Um alerta, acessos definidos</h3>
          <p>
            O agente despachado consulta a última posição disponível. Cada acesso fica registrado. Até cinco
            contatos de confiança que aceitaram o convite podem receber um link temporário.
          </p>
        </div>
        <div className="p-card-foot">
          <Icon d="lock" />O pedido de socorro segue mesmo sem sinal de GPS.
        </div>
      </div>
    </div>
  )
}

function Frentes({ step }: SceneProps) {
  return (
    <div className="board inventory">
      <Kicker>Aplicação municipal</Kicker>
      <h2>
        Onde a Guarda <em>pode usar o sistema?</em>
      </h2>
      <Matrix
        step={step}
        cols={[
          col('Espaço público', 'Praças e patrimônio', [
            'Um morador relata dano em um equipamento público.',
            'A central confere o registro, despacha uma equipe e acompanha o atendimento.',
          ]),
          col('Comunidade escolar', 'Ronda Escolar', [
            'A comunidade registra um pedido de apoio no entorno da escola.',
            'A central avalia a demanda e orienta o despacho conforme o protocolo local.',
          ]),
          col('Proteção à mulher', 'Ronda Maria da Penha', [
            'Um pedido de socorro chega vinculado a uma medida ativa cadastrada.',
            'A central organiza o atendimento e restringe a consulta da localização à equipe autorizada.',
          ]),
        ]}
      />
      <p className="board-note">
        Aplicações propostas com base nas frentes de atuação divulgadas pela Secretaria de Segurança Urbana e
        Cidadania de João Pessoa.
      </p>
    </div>
  )
}

function Confianca({ step }: SceneProps) {
  return (
    <div className="board inventory">
      <Kicker>Inteligência e controle</Kicker>
      <h2>
        Quem pode ver <em>e decidir?</em>
      </h2>
      <Matrix
        step={step}
        cols={[
          col('Entrada', 'Confiança do relato', [
            'Validação da conta, origem da mídia, GPS e repetição de arquivos ajudam a ordenar a fila.',
            'Emergências recebem prioridade mesmo sem cadastro ou GPS.',
          ]),
          col('Análise', 'Revisão humana', [
            'O operador revisa alertas de rostos, placas, fogo ou fumaça no material recebido.',
            'A IA pode sugerir a categoria. O despacho é decidido pela central.',
          ]),
          col('Acesso', 'Registro de ações', [
            'Mídias ficam em armazenamento privado com acesso autenticado ou link temporário.',
            'Análises são processadas na infraestrutura da operação. A auditoria registra quem fez cada ação.',
          ]),
        ]}
      />
    </div>
  )
}

function Plataforma({ step }: SceneProps) {
  return (
    <div className="board inventory">
      <Kicker>Visão geral</Kicker>
      <h2>
        O que a operação <em>tem à disposição?</em>
      </h2>
      <Matrix
        step={step}
        cols={[
          col('Quem pede ajuda', 'App do cidadão', [
            'Registro com ou sem cadastro, vídeo ou foto, descrição e localização.',
            'Emergências, protocolo e histórico público do atendimento.',
            'Validação de conta e proteção à mulher quando há medida ativa cadastrada.',
          ]),
          col('Quem coordena', 'Central da Guarda', [
            'Fila, mapa, filtros e indicadores dos chamados do órgão.',
            'Mídias, transcrições, prioridade e revisão dos alertas de IA.',
            'Transferência, despacho, atualização de status e auditoria por permissão.',
          ]),
          col('Quem atende', 'App da Guarda', [
            'Aviso de despacho com mídia e localização da ocorrência.',
            'Verificação por vídeo e histórico dos resultados.',
            'Consulta registrada da posição da vítima no despacho de socorro.',
          ]),
        ]}
      />
    </div>
  )
}

function Gestao({ active, reduce }: SceneProps) {
  const stats: [number, string][] = [
    [18, 'Abertos'],
    [3, 'Urgentes'],
    [7, 'Em atendimento'],
  ]
  return (
    <div className="split">
      <div className="copy">
        <Kicker>Gestão da central</Kicker>
        <h2>
          O que a central <br />
          <em>precisa priorizar?</em>
        </h2>
        <p className="p-lead">
          A coordenação acompanha os chamados da Guarda no mapa e na fila. Os filtros mostram casos urgentes,
          em atendimento e concluídos. No detalhe, a equipe consulta o protocolo e verifica o despacho.
        </p>
      </div>
      <div className="p-card dash">
        <div className="p-card-head">
          <span className="meta">Guarda Municipal · João Pessoa</span>
          <span className="live">
            <i /> Ao vivo · dados simulados
          </span>
        </div>
        <div className="dash-stats">
          {stats.map(([n, label]) => (
            <div key={label}>
              <b>
                <CountUp value={n} active={active} reduce={reduce} />
              </b>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="desk-list">
          {[
            ['Dano em praça', 'Confiança alta', ''],
            ['Pedido de socorro', 'Urgente', 'red'],
            ['Apoio no entorno escolar', 'Confiança média', ''],
          ].map(([t, b, c], i) => (
            <div key={t} style={{ '--o': i } as CSSProperties}>
              <span>{t}</span>
              <b className={c || undefined}>{b}</b>
            </div>
          ))}
        </div>
        <div className="p-card-foot">
          A pontuação considera a validação da conta, a mídia, o GPS e repetições. Emergências seguem como
          urgentes mesmo sem GPS.
        </div>
      </div>
    </div>
  )
}

function Piloto() {
  const rows: [string, string][] = [
    ['Central', 'Recebe e revisa o chamado'],
    ['Equipe', 'Recebe mídia, local e protocolo'],
    ['Cidadão', 'Acompanha o status público'],
  ]
  return (
    <div className="split">
      <div className="copy">
        <Kicker>Próximo passo proposto</Kicker>
        <h2>
          Um exercício conjunto <br />
          <em>com a Guarda.</em>
        </h2>
        <p className="p-lead">
          A equipe da central e os agentes percorrem um atendimento simulado, do registro até o retorno ao
          cidadão. O teste permite validar os responsáveis, as regras de encaminhamento e o que cada perfil
          consegue consultar.
        </p>
      </div>
      <div className="p-card">
        <div className="p-card-head">
          <span className="meta">Roteiro do piloto</span>
          <Demo />
        </div>
        <div className="p-card-body">
          <h3>O que verificar</h3>
          {rows.map(([k, v], i) => (
            <div key={k} className="data-row pilot-row" style={{ '--o': i } as CSSProperties}>
              <span>{k}</span>
              <b>
                <Icon d="check" />
                {v}
              </b>
            </div>
          ))}
        </div>
        <div className="p-card-foot">Critérios de avaliação a pactuar com a Guarda.</div>
      </div>
    </div>
  )
}

function Encerramento() {
  return (
    <div className="closing">
      <Kicker>Alerta Cidadão · João Pessoa</Kicker>
      <h2>
        Do pedido de apoio <br />
        <em>ao agente em campo.</em>
      </h2>
      <p className="p-lead">
        Qual atendimento a Guarda quer testar primeiro? Podemos começar por uma praça, uma escola municipal ou
        um pedido de proteção à mulher.
      </p>
      <a className="p-btn" href="/">
        Conhecer o site
      </a>
    </div>
  )
}

export const scenes: Scene[] = [
  { id: 'abertura', label: 'João Pessoa', tone: 'dark', fx: 'glitch', steps: 1, Body: Abertura },
  {
    id: 'como-funciona',
    label: 'Como funciona',
    tone: 'paper',
    fx: 'glitch',
    steps: guardaSteps.length,
    Body: ComoFunciona,
  },
  { id: 'registro', label: 'Registro do cidadão', tone: 'paper', fx: 'glitch', steps: 1, Body: Registro },
  {
    id: 'encaminhamento',
    label: 'Entrada na central',
    tone: 'paper',
    fx: 'glitch',
    steps: 1,
    Body: Encaminhamento,
  },
  { id: 'conexao', label: 'Do celular à Guarda', tone: 'dark', fx: 'scan', steps: 1, Body: FlowScene },
  { id: 'atendimento', label: 'Despacho em campo', tone: 'paper', fx: 'glitch', steps: 1, Body: Atendimento },
  {
    id: 'inteligencia',
    label: 'Transcrição e triagem',
    tone: 'dark',
    fx: 'scan',
    steps: 1,
    Body: Inteligencia,
  },
  { id: 'verificacao', label: 'Verificação em campo', tone: 'dark', fx: 'scan', steps: 1, Body: Verificacao },
  { id: 'protecao', label: 'Proteção à mulher', tone: 'paper', fx: 'iris', steps: 1, Body: Protecao },
  { id: 'frentes', label: 'Aplicações em João Pessoa', tone: 'paper', fx: 'scan', steps: 3, Body: Frentes },
  { id: 'confianca', label: 'Revisão e privacidade', tone: 'dark', fx: 'scan', steps: 3, Body: Confianca },
  { id: 'plataforma', label: 'Recursos integrados', tone: 'paper', fx: 'scan', steps: 3, Body: Plataforma },
  { id: 'gestao', label: 'Painel de gestão', tone: 'paper', fx: 'glitch', steps: 1, Body: Gestao },
  { id: 'piloto', label: 'Proposta de piloto', tone: 'paper', fx: 'glitch', steps: 1, Body: Piloto },
  { id: 'encerramento', label: 'Encerramento', tone: 'dark', fx: 'iris', steps: 1, Body: Encerramento },
]
