import { situations } from '../data/content'
import { ArrowSquare, Kicker } from './icons'

/** Situações do dia a dia: fala do cidadão e o que o sistema faz. */
export default function Situations() {
  return (
    <section className="sec grain" id="situacoes">
      <div className="wrap">
        <div className="rv">
          <Kicker>No dia a dia</Kicker>
          <h2 className="title">
            Situações que
            <br />
            <span className="red">você conhece.</span>
          </h2>
          <p className="sub">E o que o Cidadão Alerta faz em cada uma delas.</p>
        </div>
        <div className="cases-list">
          {situations.map((s) => (
            <a key={s.quote} className="row rv" href={s.href}>
              <q>{s.quote}</q>
              <strong>
                {s.answer}
                <small>{s.detail}</small>
              </strong>
              <ArrowSquare />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
