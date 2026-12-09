/* Marcas na base do CTA: alturas fixas em um padrão irregular */
const ticks = Array.from({ length: 34 }, (_, i) => 28 + Math.round(Math.abs(Math.sin(i * 1.7)) * 36))

/** Chamada final (vermelha) com links das lojas e telefones de emergência. */
export default function Cta() {
  return (
    <section className="cta" id="baixar">
      <div className="wrap">
        <h2 className="rv">
          Viu? Registre.
          <br />
          <span className="dk">A cidade resolve.</span>
        </h2>
        <p className="cta-p rv">
          Baixe o Cidadão Alerta e abra seu primeiro chamado em menos de um minuto, com ou sem conta.
        </p>
        <div className="stores rv">
          <a className="store" href="#baixar" aria-label="Baixar na Google Play">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1Zm11 8.5 2.6-2.6-11-6.3 8.4 8.9Zm0 2.4-8.4 8.9 11-6.3-2.6-2.6Zm5.8-2.6-2.4-1.4-2.8 2.8 2.8 2.8 2.4-1.4c.8-.5.8-2.3 0-2.8Z" />
            </svg>
            <span>
              <small>Disponível na</small>
              <b>Google Play</b>
            </span>
          </a>
          <a className="store" href="#baixar" aria-label="Baixar na App Store">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.4-.9-2.4-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" />
            </svg>
            <span>
              <small>Baixar na</small>
              <b>App Store</b>
            </span>
          </a>
        </div>
        <div className="sos rv">
          <div>
            <b>190</b>
            <span>Polícia Militar</span>
          </div>
          <div>
            <b>192</b>
            <span>SAMU</span>
          </div>
          <div>
            <b>193</b>
            <span>Bombeiros</span>
          </div>
          <div>
            <b>199</b>
            <span>Defesa Civil</span>
          </div>
          <div>
            <b>180</b>
            <span>Atendimento à Mulher</span>
          </div>
        </div>
        <p className="sos-note">
          Em risco imediato à vida, ligue também para o número de emergência. O app complementa, não
          substitui, o atendimento telefônico.
        </p>
      </div>
      <div className="ticks" aria-hidden="true">
        {ticks.map((h, i) => (
          <i key={i} style={{ height: h }}></i>
        ))}
      </div>
    </section>
  )
}
