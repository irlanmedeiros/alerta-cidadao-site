import { useCallback, useEffect, useRef, useState } from 'react'

/** duração da troca de cena (o CSS usa o mesmo valor) */
export const SWAP_MS = 760

export type DeckState = {
  /** cena visível */
  cur: number
  /** passo dentro da cena (cenas com etapas avançam passo a passo antes de trocar) */
  step: number
  /** cena que está saindo durante a transição (-1 quando não há) */
  prev: number
  /** 1 = avançando, -1 = voltando */
  dir: 1 | -1
}

const indexFromHash = (ids: string[]) =>
  Math.max(0, ids.indexOf(decodeURIComponent(location.hash.slice(1))))

/**
 * Navegação da apresentação pensada para um único botão (ou passador de slides):
 * → / Page Down / espaço avançam, ← / Page Up voltam, Home/End vão ao início e ao fim,
 * deslizar no celular também funciona. Cenas com etapas avançam uma etapa por vez.
 * A cena atual fica no endereço (#cena), então dá para mandar o link de uma cena.
 *
 * `steps[i]` é quantas etapas a cena i tem (1 = nenhuma etapa extra).
 */
export function useDeck(ids: string[], steps: number[], reduce: boolean) {
  const [state, setState] = useState<DeckState>(() => ({ cur: indexFromHash(ids), step: 0, prev: -1, dir: 1 }))
  const count = ids.length
  const stepsRef = useRef(steps)
  stepsRef.current = steps

  const go = useCallback(
    (i: number) =>
      setState((s) => {
        if (i < 0 || i >= count || i === s.cur) return s
        return { cur: i, step: 0, prev: s.cur, dir: i > s.cur ? 1 : -1 }
      }),
    [count],
  )

  const next = useCallback(
    () =>
      setState((s) => {
        if (s.step + 1 < stepsRef.current[s.cur]) return { ...s, step: s.step + 1 }
        if (s.cur + 1 >= count) return s
        return { cur: s.cur + 1, step: 0, prev: s.cur, dir: 1 }
      }),
    [count],
  )

  const back = useCallback(
    () =>
      setState((s) => {
        if (s.step > 0) return { ...s, step: s.step - 1 }
        if (s.cur === 0) return s
        // ao voltar, a cena anterior aparece completa
        return { cur: s.cur - 1, step: stepsRef.current[s.cur - 1] - 1, prev: s.cur, dir: -1 }
      }),
    [],
  )

  // a cena anterior some quando a animação de entrada termina
  useEffect(() => {
    if (state.prev < 0) return
    const t = window.setTimeout(() => setState((s) => ({ ...s, prev: -1 })), reduce ? 0 : SWAP_MS)
    return () => clearTimeout(t)
  }, [state.prev, state.cur, reduce])

  // o endereço acompanha a cena, sem encher o histórico
  const id = ids[state.cur]
  useEffect(() => {
    if (location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id)
  }, [id])

  useEffect(() => {
    const onHash = () => go(indexFromHash(ids))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [ids, go])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return
      // espaço/Enter num botão ou link já fazem o clique dele
      const t = e.target as HTMLElement | null
      if ((e.key === ' ' || e.key === 'Enter') && t?.closest?.('button, a')) return
      const fwd = ['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)
      const bwd = ['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)
      const jump = e.key === 'Home' || e.key === 'End'
      if (!fwd && !bwd && !jump) return
      e.preventDefault()
      if (e.repeat) return
      if (fwd) next()
      else if (bwd) back()
      else go(e.key === 'Home' ? 0 : count - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, back, go, count])

  // deslize horizontal no celular ou tablet
  useEffect(() => {
    let start: [number, number] | null = null
    const down = (e: TouchEvent) => {
      start = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null
    }
    const up = (e: TouchEvent) => {
      const s = start
      start = null
      if (!s || e.changedTouches.length !== 1) return
      const dx = e.changedTouches[0].clientX - s[0]
      const dy = e.changedTouches[0].clientY - s[1]
      if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.6) (dx < 0 ? next : back)()
    }
    window.addEventListener('touchstart', down, { passive: true })
    window.addEventListener('touchend', up, { passive: true })
    return () => {
      window.removeEventListener('touchstart', down)
      window.removeEventListener('touchend', up)
    }
  }, [next, back])

  const total = steps.reduce((a, b) => a + b, 0)
  const position = steps.slice(0, state.cur).reduce((a, b) => a + b, 0) + state.step + 1
  const atEnd = state.cur === count - 1 && state.step === steps[state.cur] - 1

  return { ...state, go, next, back, total, position, atEnd }
}
