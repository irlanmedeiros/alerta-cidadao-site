import type { CSSProperties, ReactNode } from 'react'
import { img } from '../assets/img'
import { howSteps, howTimeline } from '../data/content'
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

const PROTOCOL = 'CHM-2026-004817'

/* -------------------------------------------------------------------------- */

function Kicker({ children }: { children: string }) {
  return <p className="p-kicker">{children}</p>
}

function Demo({ children = 'Exemplo ilustrativo' }: { children?: string }) {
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
  water: <path d="M2.5 11q3-3 6 0t6 0 7 0M2.5 17q3-3 6 0t6 0 7 0M4.5 7 11 2l6.5 5" />,
  check: <path d="m4 12 5 5L20 6" />,
  phone: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <path d="M10 5h4m-3 14h2" />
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

/* -------------------------------------------------------------------------- */

function Abertura({ active, reduce }: SceneProps) {
  return (
    <div className="hero-scene">
      <div className="hero-photo">
        <img src={img.samu} alt="Ambulâncias do SAMU estacionadas na rua" />
        <Reticle />
        <span className="hero-tag" aria-hidden="true">
          <i /> SAMU · 192 · <Decode text="UNIDADE LOCALIZADA" active={active} reduce={reduce} delay={500} />
        </span>
      </div>
      <div className="hero-copy">
        <Kicker>Gestão de ocorrências públicas</Kicker>
        <h1 className="glitch">
          Da ocorrência{' '}
          <br />
          <em>à resposta.</em>
        </h1>
        <p className="p-lead">O Alerta Cidadão conecta quem vê um problema na rua à equipe que pode resolvê-lo.</p>
      </div>
      <small className="p-credit hero-credit">Foto · Vinícius de Melo/VGDF · CC0</small>
    </div>
  )
}

function ComoFunciona({ step }: SceneProps) {
  const st = howSteps[step]
  const last = step === howSteps.length - 1
  return (
    <div className="split">
      <div className="copy">
        <Kicker>Como funciona</Kicker>
        <h2>
          Do celular{' '}
          <br />
          <em>ao órgão certo.</em>
        </h2>
        <ol className="how-steps" aria-label="Etapas de um chamado">
          {howSteps.map((s, i) => (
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
            <span>9:41</span>
            <i />
          </div>
          <p className="device-title">Meus protocolos</p>
          <div className="device-card">
            <div className="device-row">
              <b className="mono">{PROTOCOL}</b>
              <span className={'chip' + (last || step === 1 ? ' ok' : step === 2 ? ' warn' : '')}>{st.tag[0]}</span>
            </div>
            <h3>Enchente</h3>
            <p>{st.sub}</p>
            <ul className="device-tl">
              {howTimeline.map(([label, time], k) => (
                <li key={label} className={k < st.on ? (k === st.on - 1 && !last ? 'now' : 'on') : undefined}>
                  <span>{label}</span>
                  <time>{time}</time>
                </li>
              ))}
            </ul>
          </div>
          <div className="device-meter" aria-hidden="true">
            <i style={{ width: ((step + 1) / howSteps.length) * 100 + '%' }} />
          </div>
        </div>
        <Demo>Tela do app do cidadão · exemplo</Demo>
      </div>
    </div>
  )
}

function Registro({ active, reduce }: SceneProps) {
  return (
    <div className="split">
      <div className="copy">
        <Kicker>O registro</Kicker>
        <h2>
          Uma moradora vê{' '}
          <br />
          <em>a rua alagar.</em>
        </h2>
        <p className="p-lead">
          Ela abre o aplicativo, descreve o que está vendo e anexa uma foto. Assim que envia o relato, recebe um
          protocolo. O registro pode ser feito mesmo sem cadastro.
        </p>
      </div>
      <div className="p-card">
        <div className="p-card-head">
          <span className="meta">App do cidadão</span>
          <Demo />
        </div>
        <div className="p-card-body">
          <span className="icon-tile">
            <Icon d="water" />
          </span>
          <h3>Rua alagada</h3>
          <p className="quote">“A água já cobre a calçada na esquina.”</p>
          <div className="data-row">
            <span>Registro</span>
            <b>Foto e localização</b>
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
          Recebido às 14h02
        </div>
      </div>
    </div>
  )
}

function Encaminhamento({ active, reduce }: SceneProps) {
  return (
    <div className="split">
      <div className="copy">
        <Kicker>O encaminhamento</Kicker>
        <h2>
          O tipo do chamado{' '}
          <br />
          <em>indica o destino.</em>
        </h2>
        <p className="p-lead">
          Neste exemplo, a regra do município envia o alagamento à Defesa Civil. A moradora pode relatar o problema
          mesmo sem saber qual órgão atende aquela rua.
        </p>
      </div>
      <div className="p-card">
        <div className="p-card-head">
          <span className="meta">Percurso do chamado</span>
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
            <path d="M-20 190 580 14M169-10l86 279M440-20l-49 289" stroke="#fbfaf7" strokeWidth="12" fill="none" />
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
            <Decode text="-15.7939 · -47.8828" active={active} reduce={reduce} delay={300} />
          </span>
        </div>
        <div className="p-card-body compact">
          <span className="meta">Alagamento</span>
          <h3>Defesa Civil</h3>
          <p>O atendente recebe a foto, o relato e o ponto no mapa.</p>
        </div>
        <div className="p-card-foot spread">
          <span>Rota do protocolo</span>
          <span className="ticket">{PROTOCOL}</span>
        </div>
      </div>
    </div>
  )
}

function Atendimento() {
  const items: [string, string][] = [
    ['14h02', 'Relato recebido'],
    ['14h03', 'Encaminhado à Defesa Civil'],
    ['14h20', 'Equipe a caminho'],
    ['16h45', 'Atendimento concluído'],
  ]
  return (
    <div className="split">
      <div className="copy">
        <Kicker>O atendimento</Kicker>
        <h2>
          A equipe atende.{' '}
          <br />
          <em>A moradora acompanha.</em>
        </h2>
        <p className="p-lead">
          O órgão organiza sua fila e atualiza cada atendimento. Se precisar da guarda, envia o despacho com mídia e
          localização. Pelo protocolo, a moradora vê como o caso avança.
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
          Histórico disponível no app do cidadão
        </div>
      </div>
    </div>
  )
}

const BARS = [
  6, 13, 10, 22, 32, 16, 37, 29, 19, 35, 48, 31, 18, 26, 38, 14, 10, 22, 38, 47, 24, 30, 16, 10, 23, 36, 46, 30, 24,
  18, 12, 8, 22, 32, 45, 24, 16, 30, 39, 25, 13, 29, 20, 12, 6,
]

function Inteligencia({ active, reduce }: SceneProps) {
  return (
    <div className="split">
      <div className="copy">
        <Kicker>Inteligência artificial</Kicker>
        <h2>
          O operador lê{' '}
          <br />
          <em>o que a rua contou.</em>
        </h2>
        <p className="p-lead">
          Ao abrir um vídeo, a equipe encontra a fala transcrita com marcações de tempo. Se o cidadão escolheu
          “Outros”, a triagem pode reclassificar o chamado quando a confiança é alta e encaminhá-lo ao órgão
          correspondente.
        </p>
      </div>
      <figure className="console">
        <figcaption>
          <span>Vídeo do chamado</span>
          <Demo />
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
          <blockquote className="typed">“A rua alagou na esquina.”</blockquote>
          <div className="inference">
            <span>Tipo sugerido</span>
            <strong>
              <Decode text="Alagamento" active={active} reduce={reduce} delay={1100} />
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
        <Kicker>App da guarda</Kicker>
        <h2>
          Uma placa no vídeo.{' '}
          <br />
          <em>Um recorte para conferir.</em>
        </h2>
        <p className="p-lead">
          A leitura de placas compara os caracteres visíveis com a lista de veículos procurados. O reconhecimento facial
          compara rostos com a lista de pessoas procuradas. Um operador revisa cada possível correspondência antes de
          qualquer ação.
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

function ModulosIA({ step }: SceneProps) {
  return (
    <div className="board">
      <Kicker>Inteligência artificial</Kicker>
      <h2>
        O que a IA <em>consegue analisar?</em>
      </h2>
      <Matrix
        step={step}
        cols={[
          <>
            <h3>Fala e triagem</h3>
            <dl>
              <dt>Transcrição</dt>
              <dd>Localiza no tempo a fala gravada em vídeo.</dd>
              <dt>Tipo de chamado</dt>
              <dd>Sugere a categoria a partir do material recebido.</dd>
            </dl>
          </>,
          <>
            <h3>Serviços urbanos</h3>
            <dl>
              <dt>Problemas na rua</dt>
              <dd>Sinaliza buraco, árvore caída ou poste apagado.</dd>
              <dt>Tipo de resíduo</dt>
              <dd>Sugere uma de cinco categorias de material.</dd>
              <dt>Incêndio</dt>
              <dd>Marca indícios de fogo ou fumaça para revisão.</dd>
            </dl>
          </>,
          <>
            <h3>Verificação em campo</h3>
            <dl>
              <dt>Reconhecimento facial</dt>
              <dd>Compara os rostos do vídeo com a lista de procurados.</dd>
              <dt>Leitura de placas</dt>
              <dd>Compara a placa lida com a lista de placas procuradas.</dd>
            </dl>
          </>,
        ]}
      />
      <p className="board-note">Fotos e vídeos são processados nas máquinas da própria operação.</p>
    </div>
  )
}

function Protecao() {
  return (
    <div className="split">
      <div className="copy">
        <Kicker>Proteção à mulher</Kicker>
        <h2>
          Um pedido de socorro{' '}
          <br />
          <em>chega à guarda.</em>
        </h2>
        <p className="p-lead">
          Com uma medida protetiva ativa cadastrada, a mulher pode pedir ajuda pressionando o botão de socorro por 1,2
          segundo. Até cinco pessoas de confiança que aceitaram o convite podem receber um link temporário com a última
          localização disponível.
        </p>
      </div>
      <figure className="photo">
        <img src={img.guarda} alt="Viatura da Guarda Municipal de Marabá" />
        <Reticle />
        <div className="signal" aria-hidden="true">
          <i />
          <i />
          <i />
          <b>SOS</b>
        </div>
        <figcaption>Foto · Hallel · CC BY-SA 4.0 · Reenquadramento</figcaption>
      </figure>
    </div>
  )
}

function Residuos() {
  return (
    <div className="split">
      <div className="copy">
        <Kicker>Serviços urbanos</Kicker>
        <h2>
          O que aconteceu{' '}
          <br />
          <em>com o resíduo?</em>
        </h2>
        <p className="p-lead">
          Os agentes registram cada etapa com GPS, foto e observação. Pelo aplicativo, quem fez o chamado pode ver até
          onde o material já chegou.
        </p>
        <ol className="waste-track" aria-label="Etapas do resíduo">
          {['Coleta', 'Transporte', 'Recebimento', 'Triagem', 'Destino final'].map((s, i) => (
            <li key={s} style={{ '--o': i } as CSSProperties}>
              {s}
            </li>
          ))}
        </ol>
      </div>
      <figure className="photo">
        <img src={img.rio} alt="Resíduos acumulados à margem do Rio Acari" />
        <Reticle />
        <figcaption>Foto · Tânia Rêgo/Agência Brasil · CC BY 3.0 BR · Reenquadramento</figcaption>
      </figure>
    </div>
  )
}

function Plataforma({ step }: SceneProps) {
  const col = (meta: string, title: string, items: string[]) => (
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
  return (
    <div className="board inventory">
      <Kicker>Visão geral da plataforma</Kicker>
      <h2>
        O que tem <em>no sistema?</em>
      </h2>
      <Matrix
        step={step}
        cols={[
          col('Para a população', 'App do cidadão', [
            'Ocorrências e emergências com ou sem conta',
            'Foto, vídeo, localização e contato opcional',
            'Protocolos, histórico e rastreio do lixo',
            'Validação de e-mail, telefone e documento, além da exclusão da conta',
            'Botão de socorro e rede de apoio para medida protetiva ativa',
          ]),
          col('Para quem vai a campo', 'App da guarda', [
            'Aviso de novo despacho com mídia e localização',
            'Verificação por vídeo e histórico de resultados',
            'Registro da coleta com GPS e foto',
            'Acesso à última posição da vítima no despacho de socorro',
            'Conta criada pela administração',
          ]),
          col('Para a gestão', 'Painel dos órgãos', [
            'Fila, mapa, filtros e indicadores',
            'Status, transferência e despacho à guarda',
            'Validação de documentos e revisão das detecções de IA',
            'Regras de destino, órgãos, usuários e permissões',
            'Registro das ações para auditoria',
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
        <Kicker>Painel dos órgãos</Kicker>
        <h2>
          O que pede atenção{' '}
          <br />
          <em>neste momento?</em>
        </h2>
        <p className="p-lead">
          No navegador, cada órgão acompanha a própria fila. O gestor filtra os casos, localiza ocorrências no mapa e
          confere o que está aberto, em atendimento ou concluído. A administração define os destinos e revisa as ações
          registradas.
        </p>
      </div>
      <div className="p-card dash">
        <div className="p-card-head">
          <span className="meta">Defesa Civil</span>
          <span className="live">
            <i /> Ao vivo · painel ilustrativo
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
            ['Alagamento', 'Confiança alta', ''],
            ['Desabamento', 'Urgente', 'red'],
            ['Árvore caída', 'Confiança média', ''],
          ].map(([t, b, c], i) => (
            <div key={t} style={{ '--o': i } as CSSProperties}>
              <span>{t}</span>
              <b className={c || undefined}>{b}</b>
            </div>
          ))}
        </div>
        <div className="p-card-foot">
          A pontuação considera a validação da conta, a mídia, o GPS e repetições. Emergências seguem como urgentes
          mesmo sem GPS.
        </div>
      </div>
    </div>
  )
}

function Encerramento() {
  return (
    <div className="closing">
      <Kicker>Alerta Cidadão</Kicker>
      <h2>
        Quem relatou acompanha.{' '}
        <br />
        <em>Quem atende tem contexto.</em>
      </h2>
      <p className="p-lead">
        Qual serviço da sua cidade ganharia mais se a população e a equipe pudessem acompanhar o mesmo chamado?
      </p>
      <a className="p-btn" href="/">
        Conhecer o site
      </a>
    </div>
  )
}

export const scenes: Scene[] = [
  { id: 'abertura', label: 'Abertura', tone: 'dark', fx: 'glitch', steps: 1, Body: Abertura },
  { id: 'como-funciona', label: 'Como funciona', tone: 'paper', fx: 'glitch', steps: howSteps.length, Body: ComoFunciona },
  { id: 'registro', label: 'Registro', tone: 'paper', fx: 'glitch', steps: 1, Body: Registro },
  { id: 'encaminhamento', label: 'Encaminhamento', tone: 'paper', fx: 'glitch', steps: 1, Body: Encaminhamento },
  { id: 'atendimento', label: 'Atendimento', tone: 'paper', fx: 'glitch', steps: 1, Body: Atendimento },
  { id: 'conexao', label: 'Do celular à central', tone: 'dark', fx: 'scan', steps: 1, Body: FlowScene },
  { id: 'inteligencia', label: 'Transcrição e triagem', tone: 'dark', fx: 'scan', steps: 1, Body: Inteligencia },
  { id: 'verificacao', label: 'Verificação em campo', tone: 'dark', fx: 'scan', steps: 1, Body: Verificacao },
  { id: 'modulos-ia', label: 'Módulos de IA', tone: 'dark', fx: 'scan', steps: 3, Body: ModulosIA },
  { id: 'protecao', label: 'Proteção à mulher', tone: 'paper', fx: 'iris', steps: 1, Body: Protecao },
  { id: 'residuos', label: 'Coleta de resíduos', tone: 'paper', fx: 'glitch', steps: 1, Body: Residuos },
  { id: 'plataforma', label: 'O que tem no sistema', tone: 'paper', fx: 'scan', steps: 3, Body: Plataforma },
  { id: 'gestao', label: 'Painel de gestão', tone: 'paper', fx: 'glitch', steps: 1, Body: Gestao },
  { id: 'encerramento', label: 'Encerramento', tone: 'dark', fx: 'iris', steps: 1, Body: Encerramento },
]
