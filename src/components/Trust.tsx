import { img } from '../assets/img'

/** Pontuação de confiança, níveis de validação da conta e rastreio do lixo. */
export default function Trust() {
  return (
    <section className="sec paper" id="confianca">
      <div className="wrap">
        <div className="trust">
          <div className="trust-tile rv">
            <span className="chip">Pontuação de confiança</span>
            <div>
              <h2 style={{ font: 'inherit' }}>
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(28px,2.7vw,42px)',
                    lineHeight: '1',
                    letterSpacing: '-0.03em',
                  }}
                >
                  Nem todo chamado chega igual.
                </span>
              </h2>
              <p>
                A pontuação é automática e não decide se você será atendido. Ela ajuda as equipes a priorizar
                e a identificar abusos. Emergências entram como urgentes e nunca são bloqueadas.
              </p>
            </div>
          </div>
          <div className="trust-right">
            <div className="levels rv">
              <div className="lv">
                <h4>Alta</h4>
                <div className="meter">
                  <i style={{ width: '86%', background: 'var(--green)' }}></i>
                </div>
                <p>Conta validada, mídia do app, GPS coerente.</p>
              </div>
              <div className="lv">
                <h4>Média</h4>
                <div className="meter">
                  <i style={{ width: '55%', background: '#e08a00' }}></i>
                </div>
                <p>Faltam alguns sinais, sem indício de abuso.</p>
              </div>
              <div className="lv">
                <h4>Baixa</h4>
                <div className="meter">
                  <i style={{ width: '22%', background: 'var(--red-deep)' }}></i>
                </div>
                <p>Sinais de repetição ou dados incompatíveis.</p>
              </div>
            </div>
            <div className="signals rv">
              <h4>O que entra na conta</h4>
              <div>
                <b>Quem enviou</b>
                <p>O nível de validação da conta, de anônima até documento aprovado.</p>
              </div>
              <div>
                <b>De onde veio a mídia</b>
                <p>Foto ou vídeo feito agora pelo app vale mais do que um arquivo da galeria.</p>
              </div>
              <div>
                <b>Localização</b>
                <p>Se o GPS está ativo e se a posição combina com o que foi relatado.</p>
              </div>
              <div>
                <b>Sinais de abuso</b>
                <p>Arquivo repetido, spam do mesmo usuário, o mesmo aparelho repetindo chamados.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="validate">
          <div className="vl first rv">
            <span className="lvl">
              <i></i>
              <i></i>
              <i></i>
            </span>
            <b>Sem conta</b>
            <p>Use o app de forma anônima. Chamados e emergências funcionam normalmente.</p>
          </div>
          <div className="vl rv">
            <span className="lvl">
              <i className="on"></i>
              <i></i>
              <i></i>
            </span>
            <b>E-mail</b>
            <p>Confirme o e-mail com um código enviado para a sua caixa de entrada.</p>
          </div>
          <div className="vl rv">
            <span className="lvl">
              <i className="on"></i>
              <i className="on"></i>
              <i></i>
            </span>
            <b>Telefone</b>
            <p>Confirme o telefone com um código enviado por SMS.</p>
          </div>
          <div className="vl rv">
            <span className="lvl">
              <i className="on"></i>
              <i className="on"></i>
              <i className="on"></i>
            </span>
            <b>Documento</b>
            <p>Envie a foto do documento. Uma pessoa revisa e aprova no painel.</p>
          </div>
        </div>

        <div className="waste" id="lixo">
          <figure className="rv">
            <img
              src={img.rio}
              alt="Rio urbano com lixo acumulado nas margens, sob um viaduto"
              loading="lazy"
              width="1920"
              height="1277"
            />
            <figcaption>Foto: Tânia Rêgo / Agência Brasil</figcaption>
          </figure>
          <div className="waste-card rv">
            <h3>
              Do lixo ao
              <br />
              <span style={{ color: 'var(--red-deep)' }}>destino final.</span>
            </h3>
            <p>Nos chamados de lixo, o app mostra o caminho do resíduo, etapa por etapa.</p>
            <ul className="wsteps">
              <li>
                <span className="chk on"></span>
                <b>Coletado</b>
                <span>2 dez · 08:40</span>
              </li>
              <li>
                <span className="chk on"></span>
                <b>Em transporte</b>
                <span>2 dez · 09:15</span>
              </li>
              <li>
                <span className="chk on"></span>
                <b>Recebido</b>
                <span>2 dez · 10:02</span>
              </li>
              <li>
                <span className="chk"></span>
                <b>Triado</b>
                <span>Aguardando</span>
              </li>
              <li>
                <span className="chk"></span>
                <b>Produto final</b>
                <span>Aguardando</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
