import { openSync } from 'fontkit'
import { afterEach, expect, it, vi } from 'vitest'
import { examples } from '../demo/signs.js'
import { draw, fontsFor, loadFonts, loadTransitFonts, measure, toSVG, transitFont } from '../src/index.ts'
import { metrics, syllables } from '../src/advances.ts'
import { generic } from '../src/world.ts'

const files = new Map()
function face(file) {
  if (!files.has(file)) files.set(file,openSync(`fonts/${file}`))
  return files.get(file)
}

it.each(Object.keys(metrics))('%s contains every claimed glyph with its recorded advance', file => {
  const [,,em,chars,widths] = metrics[file]
  const font = face(file)
  expect(font.unitsPerEm).toBe(em)
  const glyphs = Array.from(chars, c => font.glyphForCodePoint(c.codePointAt(0)))
  expect(glyphs.some(g => !g.id),file).toBe(false)
  expect(glyphs.map(g => g.advanceWidth),file).toEqual(widths)
})

it('ships exactly the KS X 1001 syllables plus digits, spaces and ASCII punctuation', () => {
  const decoder = new TextDecoder('euc-kr',{fatal:true})
  let expected = ''
  for (let row=0xb0; row<=0xc8; row++) {
    for (let col=0xa1; col<=0xfe; col++) expected += decoder.decode(Uint8Array.of(row,col))
  }
  expect(syllables).toBe(expected)
  const font = face(fontsFor('korea',{name:'풍무로69번길'})[0].file)
  const codes = font.characterSet.filter(c => c !== 0xffff)
  expect(codes.filter(c => c>=0xac00 && c<=0xd7a3)).toEqual(Array.from(expected,c => c.codePointAt(0)))
  expect(codes.every(c => c >= 0xac00 || (c >= 32 && c <= 126 && !/[a-z]/i.test(String.fromCharCode(c))))).toBe(true)
  expect([...expected].every(c => font.glyphForCodePoint(c.codePointAt(0)).advanceWidth === 1020)).toBe(true)
})

it('covers demo text except for scripts supplied by device fonts', () => {
  for (const [style,,signs] of examples) for (const sign of signs) {
    const svg = toSVG(style,sign)
    const required = fontsFor(style,sign)
    for (const [,family,text] of svg.matchAll(/<text [^>]*font-family="([^"]+)"[^>]*>([^<]*)<\/text>/g)) {
      if (/Hiragino Sans|PingFang HK|Kohinoor Bangla/.test(family)) continue
      if (['generic','new-delhi','bengaluru','hyderabad','chennai','ahmedabad','yangon','addis-ababa','amman'].includes(style)
          && !/[\p{Script=Latin}\p{Script=Cyrillic}]/u.test(text)) {
        expect(family).toContain('system-ui')
        continue
      }
      const fonts = required.filter(f => family.includes(`&quot;${f.family}&quot;`)).map(f => face(f.file))
      const device = /[\p{Script=Greek}\p{Script=Thai}\p{Script=Han}\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Devanagari}]/u
      const missing = [...text].filter(c => (style === 'pune' || style === 'khartoum' || !device.test(c)) && !fonts.some(f => f.hasGlyphForCodePoint(c.codePointAt(0))))
      expect(missing,`${style}: ${text}`).toEqual([])
    }
  }
  expect(fontsFor('tokyo',{name:'永代通り'})).toEqual([])
  expect(fontsFor('waikiki',{name:'Kalākaua Avenue'})).toHaveLength(2)
  expect(fontsFor('berlin',{name:'Lüderitzstraße'})).toHaveLength(1)
})

afterEach(() => vi.unstubAllGlobals())

it('sets the historic Helsinki strips in enamel capitals without changing modern Helsinki', () => {
  const sign = {name:'Åboleden',name2:'Mannerheimva\u0308gen'}
  const svg = toSVG('helsinki-old',sign)
  expect(svg).toMatch(/>ÅBOLEDEN<.*>MANNERHEIMVÄGEN</)
  const [enamel] = fontsFor('helsinki-old',sign)
  expect(enamel.family).toBe('SMS Helsinki Enamel')
  const font = face(enamel.file)
  expect([...'ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789-'].every(ch => font.hasGlyphForCodePoint(ch.codePointAt(0)))).toBe(true)
  expect(toSVG('helsinki',sign)).toContain('SMS Arimo Bold')
})

it('sets the Madrid plate in its own capitals at the city’s sizes', () => {
  const sizes = name => { const { width, height } = measure('madrid',{name}); return [width,height].map(m => Math.round(m*1000)) }
  expect(toSVG('madrid',{name:'Calle de la Maestra Justa Freire'})).toMatch(/>CALLE DE LA<.*>MAESTRA JUSTA FREIRE</)
  expect(toSVG('madrid',{name:'Gran Vía'})).toContain('>GRAN VÍA<')
  const lines = name => [...toSVG('madrid',{name}).matchAll(/>([^<>]+)<\/text>/g)].map(([,line]) => line)
  expect(lines('C/ de Alcalá')).toEqual(['CALLE DE','ALCALÁ'])
  expect(lines('Avda. de la Albufera')).toEqual(['AVENIDA DE LA','ALBUFERA'])
  expect(lines('Corredera Baja de San Pablo')).toEqual(['CORREDERA BAJA DE','SAN PABLO'])
  expect(lines('Cava Baja')).toEqual(['CAVA BAJA'])
  expect(sizes('Plaza de Cibeles')).toEqual([450,250])
  const [wide] = sizes('Calle del General Kirkpatrick')
  expect(wide).toBeGreaterThan(450)
  expect(wide % 50).toBe(0)
  expect(sizes('Calle de '+'Nuestra Señora de la Concepción '.repeat(4))).toEqual([1200,250])
  const [enamel] = fontsFor('madrid',{name:'Calle de Alcalá'})
  const font = face(enamel.file)
  expect([...'ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÜÑÇ0123456789-'].every(ch => font.hasGlyphForCodePoint(ch.codePointAt(0)))).toBe(true)
  expect(fontsFor('madrid',{name:'Calle de Dvořák'}).map(f => f.family).join()).toContain('Barlow Condensed')
})

it('letters the Madrid tiles with a smaller article and breaks long names', () => {
  const sizes = svg => Object.fromEntries([...svg.matchAll(/font-size="([\d.]+)".*?>([^<]+)<\/text>/g)].map(([,size,text]) => [text,Number(size)]))
  const short = sizes(toSVG('madrid-tiles',{name:'Calle de la Alameda'}))
  expect(Object.keys(short)).toEqual(['CALLE','DE LA','ALAMEDA'])
  expect(short['DE LA']).toBeLessThan(short.CALLE)
  expect(short.ALAMEDA).toBeGreaterThan(short.CALLE)
  const long = sizes(toSVG('madrid-tiles',{name:'Calle del Doctor Fourquet'}))
  expect(Object.keys(long)).toEqual(['CALLE','DEL','DOCTOR','FOURQUET'])
  expect(long.DOCTOR).toBeGreaterThan(long.CALLE)
  expect(long.FOURQUET).toBe(long.DOCTOR)
  expect(Object.keys(sizes(toSVG('madrid-tiles',{name:'Corredera Alta de San Pablo'})))).toEqual(['CORREDERA ALTA','DE','SAN PABLO'])
  for (const style of ['madrid','madrid-tiles']) {
    const accented = 'Travesía de Alcalá'
    expect(toSVG(style,{name:accented.normalize('NFD')})).toBe(toSVG(style,{name:accented}))
  }
  expect(Object.keys(sizes(toSVG('madrid-tiles',{name:'Gran Vía'})))).toEqual(['GRAN VÍA'])
  const scene = name => toSVG('madrid-tiles',{name}).split('<text')[0]
  const [avenue,tree,square,street] = ['Calle de la Alameda','Calle del Almendro','Plaza de Lavapiés','Calle de Cuchilleros'].map(scene)
  expect(new Set([avenue,tree,square,street]).size).toBe(4)
  expect(scene('Paseo del Prado')).toBe(avenue)
  expect(scene('Calle del Árbol')).toBe(tree)
  expect(scene('Plaza Mayor')).toBe(square)
  const shapes = svg => [...svg.matchAll(/ d="([^"]+)"/g)].map(([,d]) => d).join()
  for (const name of ['Calle de Florencia','Calle de Rosa Luxemburgo','Calle de Loreto Prado y Enrique Chicote']) expect(shapes(scene(name))).toBe(shapes(street))
  expect(fontsFor('madrid-tiles',{name:'Calle del 7 de Julio'}).map(f => f.family)).toEqual(['SMS Madrid Tile'])
  expect(fontsFor('madrid-tiles',{name:'Calle del Águila'}).map(f => f.family)).toEqual(['SMS Madrid Tile'])
})

it('centers Bengali lettering using the local face and joined-script shaping', () => {
  const sign = {name:'ধানমন্ডি'}
  expect(fontsFor('dhaka',sign)).toEqual([])
  const svg = toSVG('dhaka',sign)
  expect(svg).toContain('Kohinoor Bangla')
  expect(svg).toContain('letter-spacing="0" font-kerning="normal"')
  expect(svg).toContain('text-anchor="middle"')
})

it('keeps Helvetica local and loads the London variable face independently of street lettering', async () => {
  const nyc = await loadTransitFonts('nyc','Times Sq',{base:'/fonts/'})
  expect(nyc.family).toMatch(/^Helvetica,/)
  expect(nyc.fonts).toEqual([])
  const tube = transitFont('tube','Baker Street')
  const font = face(tube.fonts[0].file)
  expect(font.familyName).toBe('Daikonic Transit Sans')
  expect(font.variationAxes.wght.max).toBe(tube.weight)
  expect(tube.weight).toBe(600)
  expect(fontsFor('london',{name:'Baker Street'})).not.toEqual(tube.fonts)
})

it('loads the required transit scripts and keeps Hawaiian spelling intact', () => {
  for (const [system,text] of [['skyline','Hō‘ae‘ae ʻAiea'],['metro','Châtelet'],['mtr','尖沙咀']]) {
    const { fonts } = transitFont(system,text)
    const missing = [...text].filter(c => !fonts.some(f => face(f.file).hasGlyphForCodePoint(c.codePointAt(0))))
    expect(missing,system).toEqual([])
  }
  expect(transitFont('mtr','Central').fonts).toEqual([])
  expect(transitFont('bangkok','สยาม').fonts).toEqual([])
  expect(transitFont('vta','Mountain View').fonts).toHaveLength(1)
})

it('fits long names uniformly in SVG and Canvas', () => {
  const sign = {name:'W'.repeat(60)}
  const svg = toSVG('generic',sign)
  const scale = Number(svg.match(/<text [^>]*scale\(([\d.]+)\)/)?.[1])
  expect(scale).toBeGreaterThan(0)
  expect(scale).toBeLessThan(1)
  const fonts = fontsFor('generic',sign).map(f => ({ ...f, weight:String(f.weight), status:'loaded' }))
  vi.stubGlobal('Path2D',class { roundRect() {} })
  const ctx = {canvas:{ownerDocument:{fonts}}, save(){}, restore(){}, translate(){}, scale:vi.fn(),
    setLineDash(){}, fill(){}, stroke(){}, fillText:vi.fn()}
  draw(ctx,'generic',sign,480)
  expect(ctx.scale).toHaveBeenCalledWith(scale,scale)
  expect(ctx.fillText).toHaveBeenCalledWith(sign.name,0,0)
})

it('keeps stacked accents and low descenders clear of both lines and the rim', () => {
  const d = generic({name:'Ṍ ỵ',name2:'Ǘ ỵ'})
  let edge = 8
  for (const t of d.items.filter(i => i.kind === 'text')) {
    const glyphs = [...t.value].map(ch => t.fonts.map(f => face(f.file)).find(f => f.hasGlyphForCodePoint(ch.codePointAt(0))).glyphForCodePoint(ch.codePointAt(0)))
    const scale = t.size*t.scale/2000
    expect(t.y-Math.max(...glyphs.map(g => g.bbox.maxY))*scale).toBeGreaterThan(edge)
    edge = t.y-Math.min(...glyphs.map(g => g.bbox.minY))*scale
  }
  expect(edge).toBeLessThan(d.height-8)
})

it('measures device text once and paints with the same shaping, size and direction', () => {
  const settings = c => [c.font,c.direction,c.fontKerning,c.letterSpacing]
  const measureText = vi.fn(function () {
    measured = settings(this)
    return {width:410,actualBoundingBoxAscent:73,actualBoundingBoxDescent:27}
  })
  let measured, painted
  vi.stubGlobal('OffscreenCanvas',class { getContext() { return {measureText} } })
  vi.stubGlobal('Path2D',class { roundRect() {} })
  const ctx = {canvas:{}, save(){}, restore(){}, translate(){}, scale(){}, setLineDash(){},
    fill(){}, stroke(){}, fillText(){ painted = settings(this) }}
  const sign = {name:'23 شارع النهر'}
  const text = generic(sign).items.find(i => i.kind === 'text')
  expect(text.width).toBeCloseTo(410*.7)
  expect(text.y-73*text.scale).toBeGreaterThan(8)
  expect(text.y+27*text.scale).toBeLessThan(88)
  draw(ctx,'generic',sign,480)
  expect(measureText).toHaveBeenCalledTimes(1)
  expect(painted).toEqual(measured)
  expect(painted.slice(1)).toEqual(['rtl','normal','0px'])
  expect(toSVG('generic',sign)).toContain('font-kerning="normal"')
})

it('shares concurrent loads within a font set, retries failures and refuses to paint before loading', async () => {
  const fontSet = new Set()
  const options = {base:'https://example.test/fonts',fontSet}
  const sign = {name:'Baker Street'}
  const ctx = {canvas:{ownerDocument:{fonts:fontSet}}}
  expect(() => draw(ctx,'london',sign,500)).toThrow(/loadFonts/)
  const load = vi.fn().mockRejectedValueOnce(new Error('offline')).mockImplementation(function () {
    this.status = 'loaded'
    return Promise.resolve(this)
  })
  vi.stubGlobal('FontFace',class {
    constructor(family,url,{weight}) { Object.assign(this,{family,url,weight,load}) }
  })
  await expect(loadFonts('london',sign,options)).rejects.toThrow('offline')
  await Promise.all([loadFonts('london',sign,options),loadFonts('london',sign,options)])
  await loadFonts('london',sign,options)
  expect(load).toHaveBeenCalledTimes(2)
  expect(fontSet.size).toBe(1)
  expect([...fontSet][0].url).toContain('https://example.test/fonts/archivo-narrow-latin-700-normal.woff2')
  await loadFonts('london',sign,{...options,fontSet:new Set()})
  expect(load).toHaveBeenCalledTimes(3)
})
