import { Kicker } from './icons'

/** Privacidade e segurança: princípios, dados usados, exclusão de conta e permissões. */
export default function Privacy() {
  return (
    <section className="sec paper" id="privacidade">
      <div className="wrap">
        <div className="rv">
          <Kicker>Privacidade e segurança</Kicker>
          <h2 className="title">
            Seus dados,
            <br />
            <span className="red">protegidos.</span>
          </h2>
          <p className="sub">
            O sistema trata dados pessoais comuns, como contato e localização, e dados sensíveis segundo a
            LGPD. Veja como eles são protegidos e quem pode acessá-los.
          </p>
        </div>
        <div className="priv-grid">
          <div className="pv rv">
            <b>Arquivos privados</b>
            <p>
              Fotos, vídeos e documentos só abrem por link temporário assinado ou canal autenticado. Nunca por
              endereço público.
            </p>
          </div>
          <div className="pv rv">
            <b>Conexão criptografada</b>
            <p>HTTPS nos endereços públicos e rede privada criptografada até as máquinas de IA.</p>
          </div>
          <div className="pv rv">
            <b>Login protegido</b>
            <p>Senha e token assinado. Contas de guarda desativadas são barradas em toda requisição.</p>
          </div>
          <div className="pv rv">
            <b>Cada órgão no seu espaço</b>
            <p>
              Um usuário de órgão só vê os chamados do próprio órgão. É regra do sistema, não configuração.
            </p>
          </div>
          <div className="pv rv">
            <b>O cidadão não vê bastidores</b>
            <p>Anotações internas, alertas de IA e listas de procurados nunca aparecem no app do cidadão.</p>
          </div>
          <div className="pv rv">
            <b>Tudo fica registrado</b>
            <p>Autor, data, IP e ação de cada operação. E há limite de requisições contra abuso.</p>
          </div>
        </div>

        <div className="priv-split">
          <div className="data-card rv">
            <h3>Dados usados e para quê</h3>
            <table className="dt">
              <thead>
                <tr>
                  <th>Dado</th>
                  <th>Para quê</th>
                  <th>Quem acessa</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Nome, e-mail, telefone e senha cifrada</td>
                  <td data-h="Para quê">Conta, login e validação</td>
                  <td data-h="Quem acessa">Administração e o próprio titular</td>
                </tr>
                <tr>
                  <td>Foto do documento</td>
                  <td data-h="Para quê">Dar mais confiança aos chamados</td>
                  <td data-h="Quem acessa">Revisores de documento</td>
                </tr>
                <tr>
                  <td>Fotos e vídeos</td>
                  <td data-h="Para quê">Comprovar a ocorrência e análise por IA</td>
                  <td data-h="Quem acessa">Órgão do chamado e administração</td>
                </tr>
                <tr>
                  <td>Localização do chamado</td>
                  <td data-h="Para quê">Posicionar a ocorrência</td>
                  <td data-h="Quem acessa">Órgão, administração e guarda despachado</td>
                </tr>
                <tr>
                  <td>Telefone de contato</td>
                  <td data-h="Para quê">Retorno do órgão (opcional)</td>
                  <td data-h="Quem acessa">Órgão do chamado e administração</td>
                </tr>
                <tr>
                  <td>Aparelho e IP</td>
                  <td data-h="Para quê">Prevenção de abuso e segurança</td>
                  <td data-h="Quem acessa">Sistema e auditoria</td>
                </tr>
                <tr>
                  <td>Transcrição da fala</td>
                  <td data-h="Para quê">Triagem do chamado</td>
                  <td data-h="Quem acessa">Órgão do chamado e administração</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="del-card rv">
            <h3>Se você excluir a conta</h3>
            <ul>
              <li>
                <b>Cadastro apagado</b>
                <span>Dados de cadastro, códigos, tokens e a foto do documento são apagados.</span>
              </li>
              <li>
                <b>Chamados sem vínculo</b>
                <span>
                  Os chamados continuam como registro público, sem ligação com você: autor e telefone são
                  removidos.
                </span>
              </li>
              <li>
                <b>Proteção revogada</b>
                <span>
                  Para quem tem medida protetiva, a posição e os contatos da rede de apoio são apagados.
                </span>
              </li>
            </ul>
            <a className="btn" href="/conta/excluir">
              Página de exclusão de conta
            </a>
          </div>
          <div className="perm-card rv">
            <h3>Quem pode o quê no painel</h3>
            <p>
              O acesso é por permissão. Dados sensíveis ficam, por padrão, só com o administrador geral.
              Outros cargos podem ser criados com permissões escolhidas.
            </p>
            <div className="perm" role="table" aria-label="Permissões por cargo">
              <div className="h" role="columnheader">
                Permissão
              </div>
              <div className="h c1" role="columnheader">
                Admin geral
              </div>
              <div className="h" role="columnheader">
                Gestor
              </div>
              <div className="h" role="columnheader">
                {/* hífen opcional: quebra só em telas bem estreitas */}
                Aten{'\u00AD'}dente
              </div>
              <div role="cell">Chamados do próprio órgão</div>
              <div className="c1 y" role="cell">
                Sim
              </div>
              <div className="y" role="cell">
                Sim
              </div>
              <div className="y" role="cell">
                Sim
              </div>
              <div role="cell">Chamados de todos os órgãos</div>
              <div className="c1 y" role="cell">
                Sim
              </div>
              <div className="n" role="cell">
                Não
              </div>
              <div className="n" role="cell">
                Não
              </div>
              <div role="cell">Usuários do órgão</div>
              <div className="c1 y" role="cell">
                Sim
              </div>
              <div className="y" role="cell">
                Só o seu
              </div>
              <div className="n" role="cell">
                Não
              </div>
              <div role="cell">Órgãos, cargos e roteamento</div>
              <div className="c1 y" role="cell">
                Sim
              </div>
              <div className="y" role="cell">
                Consulta
              </div>
              <div className="n" role="cell">
                Não
              </div>
              <div role="cell">Guardas, procurados e placas</div>
              <div className="c1 y" role="cell">
                Sim
              </div>
              <div className="n" role="cell">
                Não
              </div>
              <div className="n" role="cell">
                Não
              </div>
              <div role="cell">Medidas protetivas</div>
              <div className="c1 y" role="cell">
                Sim
              </div>
              <div className="n" role="cell">
                Não
              </div>
              <div className="n" role="cell">
                Não
              </div>
              <div role="cell">Lixo e incêndio</div>
              <div className="c1 y" role="cell">
                Sim
              </div>
              <div className="y" role="cell">
                Sim
              </div>
              <div className="y" role="cell">
                Sim
              </div>
              <div role="cell">Auditoria</div>
              <div className="c1 y last" role="cell">
                Sim
              </div>
              <div className="n" role="cell">
                Não
              </div>
              <div className="n" role="cell">
                Não
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
