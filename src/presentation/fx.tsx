import { useEffect, useRef, useState } from 'react'

const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#/<>_'
const rnd = (s: string) => s.replace(/[^\s·.,:-]/g, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)])

/**
 * Texto que "decodifica": começa embaralhado e revela da esquerda para a direita.
 * Leitores de tela recebem só o texto final.
 */
export function Decode({
  text,
  active,
  reduce,
  delay = 0,
  duration = 650,
}: {
  text: string
  active: boolean
  reduce: boolean
  delay?: number
  duration?: number
}) {
  const [shown, setShown] = useState(text)
  useEffect(() => {
    if (!active || reduce) {
      setShown(text)
      return
    }
    setShown(rnd(text))
    let raf = 0
    let t0 = -1 // usa o relógio do próprio requestAnimationFrame
    const tick = (now: number) => {
      if (t0 < 0) t0 = now + delay
      const p = Math.min(1, Math.max(0, (now - t0) / duration))
      const n = Math.floor(p * text.length)
      setShown(text.slice(0, n) + rnd(text.slice(n)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, reduce, text, delay, duration])
  return (
    <span className="decode">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  )
}

/** Número que conta de 0 até o valor quando a cena entra. */
export function CountUp({ value, active, reduce }: { value: number; active: boolean; reduce: boolean }) {
  const [n, setN] = useState(value)
  useEffect(() => {
    if (!active || reduce) {
      setN(value)
      return
    }
    setN(0)
    let raf = 0
    let t0 = -1
    const tick = (now: number) => {
      if (t0 < 0) t0 = now
      const p = Math.min(1, (now - t0) / 900)
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, reduce, value])
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{n}</span>
    </>
  )
}

type Node = { x: number; y: number; vx: number; vy: number }
type Pulse = { a: number; b: number; t: number }

/**
 * Fundo de rede: pontos que se ligam quando estão perto e pulsos vermelhos que correm pelas
 * ligações, como chamados atravessando a cidade. Para quando a aba fica escondida.
 */
export function TechField({ reduce, tone }: { reduce: boolean; tone: 'dark' | 'paper' }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const toneRef = useRef(tone)
  toneRef.current = tone

  useEffect(() => {
    const c = ref.current
    const ctx = c?.getContext('2d')
    if (!c || !ctx) return
    let w = 0
    let h = 0
    let nodes: Node[] = []
    const pulses: Pulse[] = []
    let raf = 0
    let last = 0

    const seed = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = c.clientWidth
      h = c.clientHeight
      c.width = Math.round(w * dpr)
      c.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(90, Math.max(26, Math.round((w * h) / 17000)))
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
      }))
    }

    const reach = () => Math.min(170, Math.max(110, w / 9))

    const draw = (now: number) => {
      const dt = last ? Math.min(48, now - last) : 16
      last = now
      const dark = toneRef.current === 'dark'
      const line = dark ? '255,255,255' : '28,25,23'
      ctx.clearRect(0, 0, w, h)
      const r = reach()
      for (const p of nodes) {
        if (!reduce) {
          p.x += p.vx * dt * 0.06
          p.y += p.vy * dt * 0.06
          if (p.x < 0 || p.x > w) p.vx *= -1
          if (p.y < 0 || p.y > h) p.vy *= -1
        }
      }
      const links: [number, number][] = []
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y)
          if (d < r) {
            links.push([i, j])
            ctx.strokeStyle = `rgba(${line},${(1 - d / r) * (dark ? 0.13 : 0.1)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.stroke()
          }
        }
      }
      for (const p of nodes) {
        ctx.fillStyle = `rgba(${line},${dark ? 0.32 : 0.22})`
        ctx.fillRect(p.x - 1, p.y - 1, 2, 2)
      }
      if (!reduce) {
        if (links.length && pulses.length < 7 && Math.random() < 0.05) {
          const [a, b] = links[Math.floor(Math.random() * links.length)]
          pulses.push({ a, b, t: 0 })
        }
        for (let k = pulses.length - 1; k >= 0; k--) {
          const q = pulses[k]
          q.t += dt / 900
          if (q.t >= 1) {
            pulses.splice(k, 1)
            continue
          }
          const A = nodes[q.a]
          const B = nodes[q.b]
          const x = A.x + (B.x - A.x) * q.t
          const y = A.y + (B.y - A.y) * q.t
          const g = ctx.createRadialGradient(x, y, 0, x, y, 9)
          g.addColorStop(0, 'rgba(234,26,35,.95)')
          g.addColorStop(1, 'rgba(234,26,35,0)')
          ctx.fillStyle = g
          ctx.beginPath()
          ctx.arc(x, y, 9, 0, Math.PI * 2)
          ctx.fill()
        }
        raf = requestAnimationFrame(draw)
      }
    }

    seed()
    const ro = new ResizeObserver(() => {
      seed()
      if (reduce) draw(0)
    })
    ro.observe(c)
    const onVis = () => {
      cancelAnimationFrame(raf)
      last = 0
      if (!document.hidden && !reduce) raf = requestAnimationFrame(draw)
    }
    document.addEventListener('visibilitychange', onVis)
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [reduce])

  return <canvas ref={ref} className="field" aria-hidden="true" />
}

/** Relógio do HUD (hh:mm:ss), atualiza a cada segundo. */
export function Clock() {
  const fmt = () => new Date().toLocaleTimeString('pt-BR', { hour12: false })
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = window.setInterval(() => setT(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return <time>{t}</time>
}
