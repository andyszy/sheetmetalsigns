import { metrics, syllables } from './advances.js'
import type { Context } from './drawing.js'

export type Font = { family: string; weight: number; file: string }
export type FontOptions = { base: string | URL; fontSet?: FontFaceSet }
type Face = 'Archivo Narrow' | 'Archivo Narrow Regular' | 'Arimo' | 'Arimo Bold' | 'Cabin Bold' | 'Tenor Sans' | 'Barlow' | 'Barlow Condensed' | 'Cabin' | 'Gothic A1' | 'Libre Baskerville' | 'Noto Sans Sundanese' |
  'DINish Condensed' | 'Noto Naskh Arabic' | 'Roboto Slab Black' |
  'Noto Serif Devanagari' | 'Oswald' | 'Oswald Bold' | 'Teko' | 'Teko Regular' |
  'DINish' | 'Encode Sans Condensed' | 'Helsinki Enamel' | 'Madrid Enamel' | 'Madrid Tile' | 'Overpass' | 'Tinos' | 'Japanese' | 'Chinese' | 'Cinzel' | 'Stardos Stencil' | 'Bengali' | 'Roboto' | 'Roboto Slab'

const capRatio: Record<Face, number> = {
  'DINish Condensed': .69, 'Noto Naskh Arabic': .7, 'Roboto Slab Black': .711,
  'Noto Serif Devanagari': .715, Oswald: .81, 'Oswald Bold': .81, Teko: .636, 'Teko Regular': .626,
  'Noto Sans Sundanese': .75, 'Helsinki Enamel': 1000/1400, 'Madrid Enamel': 1000/1400, 'Madrid Tile': 1000/1400, Roboto: .711,
  Cinzel: .7, 'Stardos Stencil': .694, Bengali: .75, 'Roboto Slab': .711, Cabin: .7,
  'Archivo Narrow': .686, 'Archivo Narrow Regular': .686, Arimo: .716, 'Arimo Bold': .716, 'Cabin Bold': .7, 'Tenor Sans': .7, Barlow: .7, 'Barlow Condensed': .7, 'Gothic A1': .8,
  'Libre Baskerville': .77, DINish: .69, 'Encode Sans Condensed': .74, Overpass: .7, Tinos: .655, Japanese: .85, Chinese: .85,
}

// Separate CSS names prevent a late Latin-ext load from replacing the base face.
const catalog = Object.entries(metrics).map(([file, [family, weight, em, chars, widths]]) => {
  const extra = file.includes('vietnamese') ? ' Vietnamese'
    : file.includes('latin-ext') ? ' Ext' : file.includes('cyrillic-ext') ? ' Cyrillic Ext'
    : file.includes('cyrillic') ? ' Cyrillic' : ''
  const font = { family: `SMS ${family}${extra}`, weight, file }
  const advances = new Map(Array.from(chars, (ch, i) => [ch, widths[i] / em]))
  if (family === 'Gothic A1') for (const ch of syllables) advances.set(ch, 1020 / em)
  return { family, font, advances }
})

const joined = /[\u0600-\u08ff\u0900-\u109f\u1780-\u17ff]/u
const rtl = /[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}\p{Script=Thaana}]/u
const fallback = 'system-ui, "Noto Sans", "Noto Sans Arabic", "Noto Sans Hebrew", "Noto Sans Thai", "Noto Sans Devanagari", "Noto Sans Myanmar", "Noto Sans CJK SC", sans-serif'
const measured = new Map<string, TextMetrics>()
let pen: Context | null | undefined

export function setFont(ctx: Context, run: TextRun) {
  ctx.font = `${run.weight} ${run.size}px ${run.family}`
  ctx.letterSpacing = `${run.spacing}px`
  ctx.direction = run.direction
  ctx.fontKerning = run.device ? 'normal' : 'none'
  ctx.textRendering = 'geometricPrecision'
}

function bounds(run: TextRun) {
  const key = `${run.weight}:${run.family}:${run.size}:${run.spacing}:${run.value}`
  const known = measured.get(key)
  if (known) return known
  pen ??= globalThis.document?.createElement('canvas').getContext('2d')
    ?? (typeof OffscreenCanvas === 'undefined' ? null : new OffscreenCanvas(1,1).getContext('2d'))
  if (!pen) return
  pen.textAlign = 'left'
  pen.textBaseline = 'alphabetic'
  setFont(pen,run)
  const box = pen.measureText(run.value)
  // A mixed run can still be waiting for its bundled letters on the first measure.
  if (run.fonts.every(f => loaded(f,defaultSet()))) {
    if (measured.size >= 512) measured.delete(measured.keys().next().value!)
    measured.set(key,box)
  }
  return box
}

function estimate(ch: string) {
  if (/[\p{M}\p{Cf}]/u.test(ch)) return 0
  if (/\s/u.test(ch)) return .3
  if (/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}ー]/u.test(ch)) return 1
  if (rtl.test(ch) || /\p{Script=Thai}/u.test(ch)) return .55
  if (joined.test(ch) || /\p{Script=Ethiopic}/u.test(ch)) return .72
  return .63
}

export type TextRun = {
  kind: 'text'; value: string; size: number; scale: number; spacing: number; family: string
  weight: number; fonts: Font[]; width: number; device: boolean; direction: 'rtl' | 'ltr'
  ascent: number; descent: number; overhang: number
}

export function coverage(value: string, face: Face, generic = false, tracking = 0) {
  const parts = catalog.filter(f => f.family === face)
  // Keep U+02BB even when the primary face lacks the Hawaiian ʻokina.
  if ((face === 'Libre Baskerville' || face === 'Roboto Slab') && value.includes('ʻ')) {
    const fallback = catalog.find(f => f.family === 'Tinos' && f.advances.has('ʻ'))
    if (fallback) parts.push(fallback)
  }
  if (generic && !/\p{Script=Latin}/u.test(value) && /\p{Script=Cyrillic}/u.test(value)) {
    parts.sort((a,b) => Number(b.font.file.includes('cyrillic'))-Number(a.font.file.includes('cyrillic')))
  }
  const used = new Set<Font>()
  let advance = 0, missing = false, odd = false
  for (const ch of value) {
    const part = parts.find(f => f.advances.has(ch))
    if (part) used.add(part.font)
    else {
      missing = true
      if (/\p{Script=Latin}/u.test(ch)) odd = true
    }
    // Unbundled characters stay in the run for the device's script fallback.
    advance += (part?.advances.get(ch) ?? (/\p{M}/u.test(ch) ? 0 : 1)) + tracking
  }
  // Overpass has no "ầ", and a browser would hang its accent on the next letter.
  if (generic && (odd || (missing && !/[\p{Script=Latin}\p{Script=Cyrillic}]/u.test(value)))) used.clear()
  const fonts = parts.map(p => p.font).filter(f => used.has(f))
  return { fonts, missing, advance, first: parts[0]?.font }
}

export function label(value: string, face: Face, cap: number, tracking = 0, generic = false): TextRun {
  value = value.normalize('NFC')
  if (joined.test(value)) tracking = 0
  const size = cap / capRatio[face]
  const { fonts, missing, advance, first } = coverage(value,face,generic,tracking)
  if (!generic && value && first && !fonts.length) fonts.push(first)
  // The local CJK plates were sized for full ems, including their punctuation.
  const device = face === 'Noto Sans Sundanese' || face === 'Noto Serif Devanagari' || face === 'Noto Naskh Arabic' || (missing && (generic || joined.test(value) || rtl.test(value)
    || /[\p{Script=Greek}\p{Script=Georgian}\p{Script=Armenian}\p{Script=Ethiopic}]/u.test(value)))
  const local = face === 'Bengali' ? '"Kohinoor Bangla", "Noto Sans Bengali", "Nirmala UI", '
    : face === 'Japanese' ? '"Hiragino Sans", "Yu Gothic", "Noto Sans CJK JP", '
    : face === 'Chinese' ? '"PingFang HK", "Microsoft JhengHei", "Noto Sans CJK HK", '
    : face === 'Gothic A1' ? '"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans CJK KR", ' : ''
  const family = fonts.map(f => `"${f.family}", `).join('') + (device && face !== 'Bengali' ? fallback : local + 'sans-serif')
  const direction = rtl.test(value.match(/\p{L}/u)?.[0] ?? '') ? 'rtl' : 'ltr'
  const run: TextRun = { kind: 'text', value, size, scale: 1, spacing: tracking * size, device, direction,
    family, weight: fonts[0]?.weight ?? 700, fonts, width: advance * size, ascent: cap, descent: size*.2, overhang: 0 }
  if (device) {
    const box = bounds(run)
    run.overhang = box ? Math.max(0,box.actualBoundingBoxLeft ?? 0,(box.actualBoundingBoxRight ?? 0)-box.width) : 0
    run.width = box ? box.width+2*run.overhang : Array.from(value).reduce((w,ch) => w+(estimate(ch)+tracking)*size,0)
    run.ascent = box?.actualBoundingBoxAscent ?? size*.95
    run.descent = box?.actualBoundingBoxDescent ?? size*.32
  } else if (generic) {
    // Overpass can stack two accents over a capital, or a dot below a descender.
    const letters = value.normalize('NFD')
    if (/\p{Lu}\p{M}/u.test(letters)) run.ascent = size * (/\p{Lu}\p{M}{2}/u.test(letters) ? 1.14 : .96)
    if (/\p{M}/u.test(letters)) run.descent = size*.33
  }
  return run
}

const loads = new WeakMap<FontFaceSet, Map<string, Promise<FontFace>>>()

function defaultSet(): FontFaceSet | undefined {
  return (globalThis as typeof globalThis & { fonts?: FontFaceSet }).fonts ?? globalThis.document?.fonts
}

export async function load(fonts: Font[], { base, fontSet = defaultSet() }: FontOptions) {
  if (!fonts.length) return
  if (!fontSet) throw new Error('No FontFaceSet available; supply fontSet to loadFonts')
  let cache = loads.get(fontSet)
  if (!cache) loads.set(fontSet, cache = new Map())
  const root = String(base).replace(/\/?$/, '/')
  await Promise.all(fonts.map(async ({ family, weight, file }) => {
    let pending = cache.get(file)
    if (!pending) {
      const url = new URL(file, new URL(root, globalThis.location?.href))
      const face = new FontFace(family, `url("${url.href}")`, { weight: String(weight) })
      pending = face.load()
      cache.set(file, pending)
    }
    try {
      const face = await pending
      if (!fontSet.has(face)) fontSet.add(face)
    } catch (error) {
      if (cache.get(file) === pending) cache.delete(file)
      throw error
    }
  }))
}

function loaded(font: Font, set?: FontFaceSet) {
  return set && Array.from(set).some(face => face.family.replace(/["']/g, '') === font.family &&
    face.weight === String(font.weight) && face.status === 'loaded')
}

export function requireFonts(fonts: Font[], set = defaultSet()) {
  for (const font of fonts) {
    if (!loaded(font,set)) {
      throw new Error(`Missing ${font.file}; await loadFonts before draw`)
    }
  }
}
