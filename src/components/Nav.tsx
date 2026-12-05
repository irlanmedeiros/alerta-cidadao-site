import { img } from '../assets/img'

/** Barra de navegação fixa no topo da página. */
export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap">
        <a className="brand" href="#topo" aria-label="Alerta Cidadão, início">
          <img src={img.logo} alt="" width="40" height="40" />
          <b>
            Alerta
            <br />
            Cidadão<span className="dot">.</span>
          </b>
        </a>
        <nav aria-label="Principal">
          <ul>
            <li>
              <a href="#como-funciona">Como funciona</a>
            </li>
            <li>
              <a href="#aplicativos">Aplicativos</a>
            </li>
            <li>
              <a href="#ia">Inteligência artificial</a>
            </li>
            <li>
              <a href="#protecao">Proteção à mulher</a>
            </li>
            <li>
              <a href="#privacidade">Privacidade</a>
            </li>
            <li>
              <a href="#duvidas">Dúvidas</a>
            </li>
          </ul>
        </nav>
        <a className="btn" href="#baixar">
          Baixar o app
        </a>
      </div>
    </header>
  )
}
