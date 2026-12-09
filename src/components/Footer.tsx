import { useState } from 'react'
import type { FormEvent } from 'react'
import { PROTOCOL_RE } from '../data/content'

/**
 * Rodapé com navegação, consulta de protocolo e créditos das fotos.
 * A consulta de protocolo é só demonstração: valida o formato e manda para o app.
 * TODO (dev): ligar à API pública de consulta, se houver.
 */
export default function Footer() {
  const [value, setValue] = useState('')
  const [msg, setMsg] = useState<string | null>(null)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const v = value.trim().toUpperCase()
    setMsg(PROTOCOL_RE.test(v) ? v : 'invalid')
  }

  return (
    <footer className="foot">
      <div className="wrap">
        <p className="foot-word" aria-hidden="true">
          Cidadão
          <br />
          Alerta.
        </p>
        <div className="foot-grid">
          <nav className="foot-nav" aria-label="Rodapé">
            <p className="foot-label">Navegue</p>
            <a href="#como-funciona">Como funciona</a>
            <a href="#ia">Inteligência artificial</a>
            <a href="#app-cidadao">App do cidadão</a>
            <a href="#protecao">Proteção à mulher</a>
            <a href="#app-guarda">App da guarda</a>
            <a href="#privacidade">Privacidade</a>
            <a href="#painel">Painel dos órgãos</a>
            <a href="https://admin.alertacidadaojp.com">Acesso dos órgãos</a>
          </nav>
          <div className="lookup">
            <p className="foot-label">Consultar protocolo</p>
            <form noValidate onSubmit={onSubmit}>
              <label className="sr-only" htmlFor="proto-in">
                Número do protocolo
              </label>
              <input
                id="proto-in"
                type="text"
                autoComplete="off"
                placeholder="CHM-2026-004817"
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
              <button type="submit" aria-label="Consultar">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>
              </button>
            </form>
            <p className="lookup-msg" aria-live="polite">
              {msg === 'invalid' &&
                'Digite o protocolo no formato CHM-ANO-NÚMERO, por exemplo CHM-2026-004817.'}
              {msg && msg !== 'invalid' && (
                <>
                  Para ver o andamento de <b>{msg}</b>, abra o app em Meus protocolos.{' '}
                  <a href="#baixar">Baixar o app</a>
                </>
              )}
            </p>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Cidadão Alerta. Todos os direitos reservados.</span>
          <nav aria-label="Legal">
            <a href="/termos">Termos de Uso</a>
            <a href="/privacidade">Política de Privacidade</a>
            <a href="/conta/excluir">Excluir conta</a>
          </nav>
        </div>
        <p className="credits">
          Fotos:{' '}
          <a href="https://commons.wikimedia.org/w/index.php?curid=133628206">
            “Entrega de ambulâncias do SAMU”
          </a>
          , Vinícius de Melo/VGDF, CC0;{' '}
          <a href="https://commons.wikimedia.org/w/index.php?curid=41905449">
            “Corpo de Bombeiros Voluntários de Joinville (Brasil)”
          </a>
          , Eugenio Hansen, OFS,{' '}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br">CC BY-SA 4.0</a>;{' '}
          <a href="https://commons.wikimedia.org/w/index.php?curid=30257244">“Rioacari”</a>, Tânia Rêgo /
          Agência Brasil, <a href="https://creativecommons.org/licenses/by/3.0/br/deed.pt-br">CC BY 3.0 BR</a>
          ;{' '}
          <a href="https://commons.wikimedia.org/w/index.php?curid=104167783">
            “Viatura da Guarda Municipal de Marabá”
          </a>
          , Hallel, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br">CC BY-SA 4.0</a>.
          Todas via Wikimedia Commons.
        </p>
      </div>
    </footer>
  )
}
