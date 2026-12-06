import { describe, expect, it } from 'vitest'
import {
  FIRST_PROTOCOL,
  PROTOCOL_RE,
  ROUTER_DEFAULT,
  faqs,
  formatProtocol,
  heroScenes,
  howSteps,
  howTimeline,
  navLinks,
  routerOptions,
  situations,
} from './content'

describe('formatProtocol', () => {
  it('gera o formato CHM-ANO-NÚMERO com seis dígitos', () => {
    expect(formatProtocol(4817)).toBe('CHM-2026-004817')
    expect(formatProtocol(1, 2027)).toBe('CHM-2027-000001')
  })

  it('não corta números maiores que seis dígitos', () => {
    expect(formatProtocol(1234567)).toBe('CHM-2026-1234567')
  })

  it('o protocolo inicial passa na validação do rodapé', () => {
    expect(PROTOCOL_RE.test(formatProtocol(FIRST_PROTOCOL))).toBe(true)
  })
})

describe('PROTOCOL_RE', () => {
  it.each(['CHM-2026-004817', 'CHM-2026-1', 'CHM-1999-123456'])('aceita %s', (v) => {
    expect(PROTOCOL_RE.test(v)).toBe(true)
  })

  it.each([
    'chm-2026-004817', // o rodapé converte para maiúsculas antes de validar
    'CHM-26-004817',
    'CHM-2026-',
    'CHM-2026-1234567',
    'ABC-2026-004817',
    ' CHM-2026-004817',
    'CHM-2026-0048a7',
    '',
  ])('recusa %j', (v) => {
    expect(PROTOCOL_RE.test(v)).toBe(false)
  })
})

describe('dados do hero', () => {
  it('tem cenas com foto, texto alternativo e aba únicos', () => {
    expect(heroScenes.length).toBeGreaterThanOrEqual(2)
    for (const s of heroScenes) {
      expect(s.photo).toBeTruthy()
      expect(s.alt.trim()).not.toBe('')
      expect(s.to.trim()).not.toBe('')
    }
    expect(new Set(heroScenes.map((s) => s.tab)).size).toBe(heroScenes.length)
    expect(new Set(heroScenes.map((s) => s.photo)).size).toBe(heroScenes.length)
  })
})

describe('regras de destino', () => {
  it('chaves são únicas e o padrão existe', () => {
    const keys = routerOptions.map((o) => o.key)
    expect(new Set(keys).size).toBe(keys.length)
    expect(keys).toContain(ROUTER_DEFAULT)
  })

  it('toda emergência avisa que nunca é bloqueada', () => {
    for (const o of routerOptions.filter((o) => o.emergency)) {
      expect(o.note).toMatch(/nunca é bloqueada/)
    }
  })

  it('incêndio vai aos Bombeiros e pessoa ferida ao SAMU', () => {
    expect(routerOptions.find((o) => o.key === 'incendio')?.to).toBe('Corpo de Bombeiros')
    expect(routerOptions.find((o) => o.key === 'ferido')?.to).toBe('SAMU')
  })
})

describe('como funciona', () => {
  it('etapas avançam o anel até 100% e não passam do histórico', () => {
    const rings = howSteps.map((s) => parseFloat(s.ring))
    expect(rings).toEqual([...rings].sort((a, b) => a - b))
    expect(howSteps.at(-1)?.ring).toBe('100%')
    for (const s of howSteps) expect(s.on).toBeLessThanOrEqual(howTimeline.length)
  })
})

describe('conteúdo', () => {
  it('situações apontam para âncoras internas', () => {
    for (const s of situations) expect(s.href).toMatch(/^#[a-z-]+$/)
  })

  it('perguntas frequentes não se repetem', () => {
    const qs = faqs.map(([q]) => q)
    expect(new Set(qs).size).toBe(qs.length)
    for (const [q, a] of faqs) {
      expect(q.endsWith('?')).toBe(true)
      expect(a.length).toBeGreaterThan(20)
    }
  })

  it('links do menu são âncoras únicas', () => {
    const hrefs = navLinks.map(([h]) => h)
    expect(new Set(hrefs).size).toBe(hrefs.length)
    for (const h of hrefs) expect(h).toMatch(/^#[a-z-]+$/)
  })
})
