import { img } from '../assets/img'
import { Kicker } from './icons'

/** Os três aplicativos: cidadão, guarda e painel dos órgãos. */
export default function Apps() {
  return (
    <section className="sec paper" id="aplicativos" style={{ paddingTop: '0' }}>
      <div className="wrap">
        <div className="rv">
          <Kicker>Os aplicativos</Kicker>
          <h2 className="title">
            Três ferramentas,
            <br />
            <span className="red">um só atendimento.</span>
          </h2>
          <p className="sub">
            O cidadão registra pelo celular, a guarda atende em campo e cada órgão trabalha seus chamados no
            painel.
          </p>
        </div>

        <div className="apps">
          <article className="case rv" id="app-cidadao">
            <div className="case-copy">
              <h3>
                App do
                <br />
                cidadão
              </h3>
              <span className="chip">Para qualquer pessoa</span>
              <p className="state">
                Abrir um chamado leva menos de um minuto, com ou sem conta. E dá para acompanhar tudo pelo
                protocolo.
              </p>
              <ul className="fn">
                <li>
                  <b>Entrada</b>Usar sem conta, entrar ou criar conta.
                </li>
                <li>
                  <b>Novo chamado</b>Tipo, descrição, foto ou vídeo, localização e telefone opcional.
                </li>
                <li>
                  <b>Emergência</b>Pessoa ferida, acidente grave, incêndio, violência, risco de morte,
                  desabamento.
                </li>
                <li>
                  <b>Meus protocolos</b>Status e histórico público de cada chamado.
                </li>
                <li>
                  <b>Rastreio do lixo</b>Cada etapa da coleta até o destino final.
                </li>
                <li>
                  <b>Minha conta</b>Validações e exclusão da conta com senha.
                </li>
              </ul>
            </div>
            <div className="case-media">
              <img src={img.rio} alt="" loading="lazy" style={{ filter: 'saturate(.8)' }} />
              <div className="fade"></div>
              <div className="ui" style={{ left: '12%', top: '56px' }}>
                <div className="phone" data-ui aria-label="Tela de emergência do app do cidadão">
                  <div className="ph-status">
                    <span>9:41</span>
                    <i aria-hidden="true"></i>
                  </div>
                  <p className="ph-title">Emergência</p>
                  <p className="ph-hint">Escolha o tipo. Funciona mesmo sem GPS.</p>
                  <div className="card">
                    <span className="ic" style={{ background: '#fbe1e2' }}>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#d31920"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <path d="M12 3c3 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3 0-3 0-5 0-7z" />
                      </svg>
                    </span>
                    <span>
                      <b>Incêndio</b>
                      <small>Corpo de Bombeiros</small>
                    </span>
                    <span className="chk"></span>
                  </div>
                  <div className="card">
                    <span className="ic" style={{ background: '#fbe1e2' }}>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#d31920"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                    <span>
                      <b>Pessoa ferida</b>
                      <small>SAMU</small>
                    </span>
                    <span className="chk on"></span>
                  </div>
                  <div className="card">
                    <span className="ic">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#57524b"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <path d="M3 17h18M6 17V9l6-4 6 4v8" />
                      </svg>
                    </span>
                    <span>
                      <b>Desabamento</b>
                      <small>Defesa Civil</small>
                    </span>
                    <span className="chk"></span>
                  </div>
                  <div className="card">
                    <span className="ic">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#57524b"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <circle cx="7" cy="16" r="3" />
                        <circle cx="17" cy="16" r="3" />
                        <path d="M4 12l3-5h9l4 5" />
                      </svg>
                    </span>
                    <span>
                      <b>Acidente grave</b>
                      <small>SAMU</small>
                    </span>
                    <span className="chk"></span>
                  </div>
                  <div className="tabbar" aria-hidden="true">
                    <div className="tabs">
                      <span>Início</span>
                      <span className="on">Novo</span>
                      <span>Conta</span>
                    </div>
                    <span className="plus">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
              <figure className="inset">
                <img src={img.samu} alt="Ambulância do SAMU" loading="lazy" />
                <figcaption>Vai ao SAMU</figcaption>
              </figure>
            </div>
          </article>

          <article className="case case-dark rv" id="app-guarda">
            <div className="case-copy">
              <h3>
                App da
                <br />
                guarda
              </h3>
              <span className="chip">Agentes de campo</span>
              <p className="state">
                O guarda recebe o chamado despachado com mídia e localização, e pode verificar a cena por
                vídeo.
              </p>
              <ul className="fn">
                <li>
                  <b>Atendimentos</b>Chamados despachados, com aviso a cada novo despacho.
                </li>
                <li>
                  <b>Verificação por vídeo</b>Resultado <em>match</em> (procurado ou placa procurada) ou{' '}
                  <em>clear</em>. Não vira chamado público.
                </li>
                <li>
                  <b>Coleta de lixo</b>Registro de cada etapa com GPS, observação e foto.
                </li>
                <li>
                  <b>Proteção</b>Vê a posição da vítima só no despacho de socorro, com registro de acesso.
                </li>
                <li>
                  <b>Histórico</b>Verificações anteriores e seus resultados.
                </li>
                <li>
                  <b>Conta</b>Criada pelo administrador. Na exclusão, os dados são anonimizados.
                </li>
              </ul>
            </div>
            <div className="case-media">
              <img
                src={img.guarda}
                alt=""
                loading="lazy"
                style={{ filter: 'brightness(.55) saturate(.7)' }}
              />
              <div className="fade"></div>
              <div className="ui" style={{ left: '14%', top: '56px' }}>
                <div className="phone dark" data-ui aria-label="Tela de verificação do app da guarda">
                  <div className="ph-status">
                    <span>9:41</span>
                    <i aria-hidden="true"></i>
                  </div>
                  <p className="ph-title">Verificação</p>
                  <div className="detail" style={{ marginTop: '14px' }}>
                    <div className="detail-top">
                      <b>Vídeo · 14 s</b>
                      <span className="tag tag-g">Concluída</span>
                    </div>
                    <p className="verdict">CLEAR</p>
                    <p className="s">Nenhum procurado e nenhuma placa procurada na cena.</p>
                    <div className="frames" aria-hidden="true">
                      <img src={img.guarda} alt="" />
                      <img src={img.bombeiros} alt="" />
                      <img src={img.rio} alt="" />
                    </div>
                  </div>
                  <div className="ph-sec">
                    <b>Atendimentos</b>
                    <span>2 novos</span>
                  </div>
                  <div className="card">
                    <span className="ic">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#ff7a80"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <path d="M12 3l9 16H3z" />
                        <path d="M12 10v4" />
                      </svg>
                    </span>
                    <span>
                      <b>Perturbação</b>
                      <small>Agora · 1,2 km</small>
                    </span>
                    <span className="tag tag-r">Novo</span>
                  </div>
                  <div className="card">
                    <span className="ic">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#bbb"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <circle cx="12" cy="12" r="8" />
                        <path d="M12 8v4l3 2" />
                      </svg>
                    </span>
                    <span>
                      <b>Furto</b>
                      <small>Há 18 min · 3,4 km</small>
                    </span>
                    <span className="tag tag-n">Aberto</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="case rv" id="painel">
            <div className="case-copy">
              <h3>
                Painel dos
                <br />
                órgãos
              </h3>
              <span className="chip">Bombeiros, SAMU, Defesa Civil, Polícia, Guarda, Prefeitura</span>
              <p className="state">
                Cada órgão trabalha sua fila no navegador e vê apenas os chamados que são dele.
              </p>
              <ul className="fn">
                <li>
                  <b>Fila e mapa</b>Filtros, indicadores e mapa das ocorrências.
                </li>
                <li>
                  <b>Detalhe do chamado</b>Mídias, transcrição, sugestões da IA, status, transferência e
                  despacho à guarda.
                </li>
                <li>
                  <b>Revisão de documentos</b>Aprovação dos documentos enviados pelos cidadãos.
                </li>
                <li>
                  <b>Regras de roteamento</b>Qual tipo vai para qual órgão.
                </li>
                <li>
                  <b>Revisão da IA</b>Confirmar ou descartar cada detecção vendo o recorte.
                </li>
                <li>
                  <b>Auditoria</b>Registro de ações por categoria.
                </li>
              </ul>
            </div>
            <div className="case-media" style={{ background: '#1a1a1a' }}>
              <div className="ui" style={{ left: '8%', top: '64px' }}>
                <div className="dash" data-ui aria-label="Tela do painel administrativo">
                  <aside className="dash-side">
                    <div className="brand">
                      <img src={img.logo} alt="" />
                      <b>Painel</b>
                    </div>
                    <span className="on">Dashboard</span>
                    <span>Mapa</span>
                    <span>Documentos</span>
                    <span>Roteamento</span>
                    <span>Guardas</span>
                    <span>Incêndio e lixo</span>
                    <span>Revisão da IA</span>
                    <span>Auditoria</span>
                  </aside>
                  <div className="dash-main">
                    <div className="dash-top">
                      <b>Fila · Defesa Civil</b>
                      <div className="filters">
                        <span className="on">Abertos</span>
                        <span>Urgentes</span>
                        <span>Hoje</span>
                      </div>
                    </div>
                    <div className="kpis">
                      <div>
                        <small>Abertos</small>
                        <b>18</b>
                      </div>
                      <div>
                        <small>Urgentes</small>
                        <b>3</b>
                      </div>
                      <div>
                        <small>Em atendimento</small>
                        <b>7</b>
                      </div>
                      <div>
                        <small>Concluídos hoje</small>
                        <b>24</b>
                      </div>
                    </div>
                    <div className="dash-body">
                      <table className="q">
                        <thead>
                          <tr>
                            <th>Protocolo</th>
                            <th>Tipo</th>
                            <th>Confiança</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="sel">
                            <td className="b">CHM-2026-004817</td>
                            <td>Enchente</td>
                            <td>
                              <span className="bd bd-g">Alta</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="b">CHM-2026-004815</td>
                            <td>Desabamento</td>
                            <td>
                              <span className="bd bd-r">Urgente</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="b">CHM-2026-004809</td>
                            <td>Árvore caída</td>
                            <td>
                              <span className="bd bd-a">Média</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="b">CHM-2026-004801</td>
                            <td>Enchente</td>
                            <td>
                              <span className="bd bd-g">Alta</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="b">CHM-2026-004794</td>
                            <td>Deslizamento</td>
                            <td>
                              <span className="bd bd-a">Média</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="b">CHM-2026-004788</td>
                            <td>Enchente</td>
                            <td>
                              <span className="bd bd-n">Baixa</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="map" aria-hidden="true">
                        <svg viewBox="0 0 400 300" preserveAspectRatio="none">
                          <path
                            d="M0 210 C 80 190,120 240,200 220 S 330 180,400 200 L400 300 L0 300Z"
                            fill="#14212b"
                          />
                          <path
                            d="M-10 70 L410 120 M40 -10 L120 310 M210 -10 L250 310 M330 -10 L300 310 M-10 160 L410 150"
                            stroke="#262626"
                            strokeWidth="7"
                            fill="none"
                          />
                        </svg>
                        <span
                          className="pin"
                          style={{ left: '46%', top: '58%', background: '#ea1a23' }}
                        ></span>
                        <span
                          className="pin"
                          style={{ left: '22%', top: '30%', background: '#e08a00' }}
                        ></span>
                        <span
                          className="pin"
                          style={{ left: '70%', top: '40%', background: '#4aaf45' }}
                        ></span>
                        <span
                          className="pin"
                          style={{ left: '58%', top: '74%', background: '#e08a00' }}
                        ></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
