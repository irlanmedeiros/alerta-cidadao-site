import { useState } from 'react'
import { faqs } from '../data/content'
import { ArrowSquare, Kicker } from './icons'

/**
 * Perguntas frequentes (sanfona: abre uma por vez).
 * O estado aberto vem de aria-expanded no botão; não mude a className do <li>,
 * porque a classe "in" é adicionada pelo useReveal fora do React.
 */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="sec grain" id="duvidas">
      <div className="wrap">
        <div className="rv">
          <Kicker>Dúvidas</Kicker>
          <h2 className="title">
            Perguntas
            <br />
            <span className="red">frequentes.</span>
          </h2>
        </div>
        <ul className="faq-list">
          {faqs.map(([q, a], i) => (
            <li key={q} className="rv">
              <button
                type="button"
                id={`fq${i}`}
                aria-expanded={open === i}
                aria-controls={`fa${i}`}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span>{q}</span>
                <ArrowSquare />
              </button>
              <div className="faq-a" id={`fa${i}`} role="region" aria-labelledby={`fq${i}`}>
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
