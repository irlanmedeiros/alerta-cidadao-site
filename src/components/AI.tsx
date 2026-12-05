import { Kicker } from './icons'

/** Inteligência artificial: grade de módulos com mini animações. */
export default function AI() {
  return (
    <section className="sec ai" id="ia">
      <div className="wrap">
        <div className="ai-head">
          <div className="rv">
            <Kicker>Inteligência artificial</Kicker>
            <h2 className="title">
              A IA apoia.
              <br />
              <span className="red">Pessoas decidem.</span>
            </h2>
          </div>
          <p className="rv">
            Módulos de IA analisam as fotos e os vídeos dos chamados e das verificações da guarda. Todo o
            processamento roda em máquinas da própria operação.
          </p>
        </div>

        <div className="grid9">
          <div className="cell rv">
            <div className="viz" aria-hidden="true">
              <svg viewBox="0 0 200 130">
                <g fill="#3a3a3a">
                  <circle cx="70" cy="30" r="2.5" />
                  <circle cx="85" cy="24" r="2.5" />
                  <circle cx="100" cy="22" r="2.5" />
                  <circle cx="115" cy="24" r="2.5" />
                  <circle cx="130" cy="30" r="2.5" />
                  <circle cx="64" cy="50" r="2.5" />
                  <circle cx="136" cy="50" r="2.5" />
                  <circle cx="100" cy="68" r="2.5" />
                  <circle cx="66" cy="72" r="2.5" />
                  <circle cx="134" cy="72" r="2.5" />
                  <circle cx="88" cy="86" r="2.5" />
                  <circle cx="100" cy="88" r="2.5" />
                  <circle cx="112" cy="86" r="2.5" />
                  <circle cx="74" cy="96" r="2.5" />
                  <circle cx="126" cy="96" r="2.5" />
                  <circle cx="100" cy="108" r="2.5" />
                </g>
                <circle cx="84" cy="52" r="3" fill="#fdfcfc" />
                <circle cx="116" cy="52" r="3" fill="#fdfcfc" />
                <rect
                  x="54"
                  y="12"
                  width="92"
                  height="106"
                  fill="none"
                  stroke="#ea1a23"
                  strokeWidth="2"
                  rx="6"
                />
                <line
                  className="a-scan"
                  x1="56"
                  y1="16"
                  x2="144"
                  y2="16"
                  stroke="#ea1a23"
                  strokeWidth="2"
                  opacity=".8"
                />
              </svg>
            </div>
            <div className="cell-foot">
              <b>reconhecimento facial</b>
              <span>revisão humana</span>
            </div>
            <p>Compara rostos dos vídeos com a lista de procurados.</p>
          </div>
          <div className="cell rv">
            <div className="viz" aria-hidden="true">
              <svg viewBox="0 0 200 130">
                <rect x="30" y="38" width="140" height="54" rx="6" fill="#fdfcfc" />
                <rect x="30" y="38" width="140" height="14" rx="6" fill="#1f4fa8" />
                <text
                  x="100"
                  y="82"
                  textAnchor="middle"
                  fontFamily="Archivo Black,sans-serif"
                  fontSize="24"
                  fill="#111"
                >
                  BRA2E19
                </text>
                <rect className="a-grow" x="30" y="102" width="140" height="4" rx="2" fill="#ea1a23" />
              </svg>
            </div>
            <div className="cell-foot">
              <b>leitura de placas</b>
              <span>revisão humana</span>
            </div>
            <p>Lê as placas visíveis e compara com a lista de placas procuradas.</p>
          </div>
          <div className="cell rv">
            <div className="viz" aria-hidden="true">
              <svg viewBox="0 0 200 130">
                <g fill="#fdfcfc">
                  <rect className="a-bar" x="34" y="35" width="8" height="60" rx="4" />
                  <rect
                    className="a-bar"
                    x="50"
                    y="35"
                    width="8"
                    height="60"
                    rx="4"
                    style={{ animationDelay: '.15s' }}
                  />
                  <rect
                    className="a-bar"
                    x="66"
                    y="35"
                    width="8"
                    height="60"
                    rx="4"
                    style={{ animationDelay: '.3s' }}
                  />
                  <rect
                    className="a-bar"
                    x="82"
                    y="35"
                    width="8"
                    height="60"
                    rx="4"
                    style={{ animationDelay: '.45s' }}
                  />
                  <rect
                    className="a-bar"
                    x="98"
                    y="35"
                    width="8"
                    height="60"
                    rx="4"
                    style={{ animationDelay: '.1s' }}
                  />
                  <rect
                    className="a-bar"
                    x="114"
                    y="35"
                    width="8"
                    height="60"
                    rx="4"
                    style={{ animationDelay: '.25s' }}
                  />
                  <rect
                    className="a-bar"
                    x="130"
                    y="35"
                    width="8"
                    height="60"
                    rx="4"
                    style={{ animationDelay: '.4s' }}
                  />
                  <rect
                    className="a-bar"
                    x="146"
                    y="35"
                    width="8"
                    height="60"
                    rx="4"
                    style={{ animationDelay: '.05s', fill: '#ea1a23' }}
                  />
                  <rect
                    className="a-bar"
                    x="162"
                    y="35"
                    width="8"
                    height="60"
                    rx="4"
                    style={{ animationDelay: '.35s' }}
                  />
                </g>
                <line x1="30" y1="112" x2="174" y2="112" stroke="#333" strokeWidth="2" />
              </svg>
            </div>
            <div className="cell-foot">
              <b>transcrição</b>
              <span>00:14 · fala</span>
            </div>
            <p>Converte em texto a fala dos vídeos, com marcação de tempo.</p>
          </div>
          <div className="cell rv">
            <div className="viz" aria-hidden="true">
              <svg
                viewBox="0 0 200 130"
                fontFamily="Schibsted Grotesk,sans-serif"
                fontSize="13"
                fill="#b4b0aa"
              >
                <text x="14" y="28">
                  enchente
                </text>
                <rect className="a-grow" x="88" y="18" width="96" height="12" rx="3" fill="#ea1a23" />
                <text x="14" y="58">
                  buraco
                </text>
                <rect x="88" y="48" width="22" height="12" rx="3" fill="#3a3a3a" />
                <text x="14" y="88">
                  lixo
                </text>
                <rect x="88" y="78" width="12" height="12" rx="3" fill="#3a3a3a" />
                <text x="14" y="118">
                  outros
                </text>
                <rect x="88" y="108" width="8" height="12" rx="3" fill="#3a3a3a" />
              </svg>
            </div>
            <div className="cell-foot">
              <b>triagem de tipo</b>
              <span>conf. 0,91</span>
            </div>
            <p>Sugere o tipo do chamado. Pode reclassificar sozinha um chamado "Outros".</p>
          </div>
          <div className="cell rv">
            <div className="viz" aria-hidden="true">
              <svg viewBox="0 0 200 130">
                <rect className="a-sq" x="40" y="14" width="24" height="24" rx="5" fill="#2a2a2a" />
                <rect x="70" y="14" width="24" height="24" rx="5" fill="#2a2a2a" />
                <rect
                  className="a-sq"
                  x="100"
                  y="14"
                  width="24"
                  height="24"
                  rx="5"
                  fill="#2a2a2a"
                  style={{ animationDelay: '.5s' }}
                />
                <rect x="130" y="14" width="24" height="24" rx="5" fill="#2a2a2a" />
                <rect x="40" y="44" width="24" height="24" rx="5" fill="#2a2a2a" />
                <rect
                  className="a-sq"
                  x="70"
                  y="44"
                  width="24"
                  height="24"
                  rx="5"
                  fill="#2a2a2a"
                  style={{ animationDelay: '1s' }}
                />
                <rect x="100" y="44" width="24" height="24" rx="5" fill="#2a2a2a" />
                <rect
                  className="a-sq"
                  x="130"
                  y="44"
                  width="24"
                  height="24"
                  rx="5"
                  fill="#2a2a2a"
                  style={{ animationDelay: '1.5s' }}
                />
                <rect
                  className="a-sq"
                  x="40"
                  y="74"
                  width="24"
                  height="24"
                  rx="5"
                  fill="#2a2a2a"
                  style={{ animationDelay: '2s' }}
                />
                <rect x="70" y="74" width="24" height="24" rx="5" fill="#2a2a2a" />
                <rect
                  className="a-sq"
                  x="100"
                  y="74"
                  width="24"
                  height="24"
                  rx="5"
                  fill="#2a2a2a"
                  style={{ animationDelay: '2.5s' }}
                />
                <rect x="130" y="74" width="24" height="24" rx="5" fill="#ea1a23" />
              </svg>
            </div>
            <div className="cell-foot">
              <b>tipo de lixo</b>
              <span>5 categorias</span>
            </div>
            <p>Entulho, volumosos, recicláveis, perigosos e outros. Só sugestão.</p>
          </div>
          <div className="cell rv">
            <div className="viz" aria-hidden="true">
              <svg viewBox="0 0 200 130">
                <g fill="#3a3a3a">
                  <circle cx="30" cy="40" r="3" />
                  <circle cx="60" cy="90" r="3" />
                  <circle cx="80" cy="30" r="3" />
                  <circle cx="130" cy="100" r="3" />
                  <circle cx="160" cy="36" r="3" />
                  <circle cx="175" cy="80" r="3" />
                  <circle cx="45" cy="110" r="3" />
                  <circle cx="110" cy="20" r="3" />
                </g>
                <circle
                  className="a-blink"
                  cx="104"
                  cy="66"
                  r="14"
                  fill="none"
                  stroke="#ea1a23"
                  strokeWidth="2"
                />
                <circle cx="104" cy="66" r="5" fill="#ea1a23" />
              </svg>
            </div>
            <div className="cell-foot">
              <b>problemas urbanos</b>
              <span>sugestão</span>
            </div>
            <p>Buraco, árvore caída, poste apagado e outros. Reforça a triagem.</p>
          </div>
          <div className="cell rv">
            <div className="viz" aria-hidden="true">
              <svg viewBox="0 0 200 130">
                <g fill="#ea1a23">
                  <circle className="a-rise" cx="80" cy="112" r="5" />
                  <circle className="a-rise" cx="100" cy="112" r="7" style={{ animationDelay: '.6s' }} />
                  <circle className="a-rise" cx="120" cy="112" r="5" style={{ animationDelay: '1.2s' }} />
                  <circle
                    className="a-rise"
                    cx="92"
                    cy="112"
                    r="4"
                    style={{ animationDelay: '1.8s', fill: '#e08a00' }}
                  />
                  <circle
                    className="a-rise"
                    cx="110"
                    cy="112"
                    r="4"
                    style={{ animationDelay: '.9s', fill: '#e08a00' }}
                  />
                </g>
                <line x1="50" y1="118" x2="150" y2="118" stroke="#333" strokeWidth="2" />
              </svg>
            </div>
            <div className="cell-foot">
              <b>incêndio</b>
              <span>fogo · fumaça</span>
            </div>
            <p>Detecta fogo e fumaça na imagem e gera alerta para revisão.</p>
          </div>
          <div className="cell zero rv">
            <div className="viz" style={{ placeItems: 'start' }}>
              <span className="big">0</span>
            </div>
            <div className="cell-foot">
              <b>serviços de terceiros</b>
              <span>mídias enviadas</span>
            </div>
            <p>Nenhuma foto ou vídeo é enviado a empresas de IA de fora.</p>
          </div>
        </div>

        <div className="ai-notes">
          <div className="ai-note rv">
            <b>Caráter de apoio</b>
            <p>
              Nenhum alerta de rosto ou de placa gera ação automática contra uma pessoa. O alerta vai para um
              operador, que confirma ou descarta, e essas revisões ajudam a treinar os modelos.
            </p>
          </div>
          <div className="ai-note rv">
            <b>A única decisão automática</b>
            <p>
              Quando a confiança é alta, a triagem de tipo pode reclassificar sozinha um chamado marcado como
              "Outros", o que muda o órgão de destino.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
