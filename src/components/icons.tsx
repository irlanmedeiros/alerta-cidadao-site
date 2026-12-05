/* Ícones de seta usados em vários lugares */
export function ArrowRight({ width = 2.5 }: { width?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

/** Quadrado escuro com seta, usado nas linhas de situações e nas dúvidas. */
export function ArrowSquare() {
  return (
    <span className="arrow-sq" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  )
}

/** Rótulo "// SEÇÃO" acima dos títulos. */
export function Kicker({ children }: { children: string }) {
  return <span className="kicker">{'// ' + children}</span>
}
