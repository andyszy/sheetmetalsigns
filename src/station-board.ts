import { chicagoSignRatios, drawChicagoPlatform } from './chicago-platform.js'
import type { Font } from './fonts.js'
import { berlinVariant, transitFont, type TransitSystem } from './transit.js'

export type StationBoard = {
  name: string
  /** English or a local descriptor. */
  name2?: string
  /** Kana for Japanese operators, or a further supplied script. */
  name3?: string
  /** Station code, including the operator's leading zeroes. */
  code?: string
  /** Platform line color, #RRGGBB. */
  lineColor?: string
  /** Chicago line names, NYC symbols (6X, 7X and FX for diamonds) or MTR labels, in platform display order. */
  lines?: readonly string[]
}

type Face = {
  ratio: number
  background: string
  ink: string
  caps?: boolean
  tracking?: number
  left?: boolean
  height?: number
}

const faces: Record<Exclude<TransitSystem, 'chicago'>, Face> = {
  nyc: { ratio: 6, background: '#080808', ink: '#fff' },
  tube: { ratio: 10, background: '#fff', ink: '#0019a8', caps: true },
  metro: { ratio: 6, background: '#080f39', ink: '#fff', height: 78 },
  berlin: { ratio: 10, background: '#faf9f5', ink: '#161616', caps: true, tracking: .075, height: 78 },
  vienna: { ratio: 8, background: '#515962', ink: '#fff', height: 61 },
  bart: { ratio: 9, background: '#fff', ink: '#101317' },
  muni: { ratio: 5, background: '#26262a', ink: '#fff', left: true, height: 58 },
  vta: { ratio: 5, background: '#f4f4f2', ink: '#24262a', caps: true, left: true, height: 44 },
  skyline: { ratio: 6, background: '#183567', ink: '#fff' },
  'tokyo-metro': { ratio: 7, background: '#fff', ink: '#111' },
  toei: { ratio: 7, background: '#fff', ink: '#111' },
  'jr-east': { ratio: 4, background: '#fff', ink: '#101820' },
  seoul: { ratio: 4, background: '#fff', ink: '#151922' },
  mtr: { ratio: 4, background: '#101b23', ink: '#fff' },
  mrt: { ratio: 8, background: '#123841', ink: '#fff' },
  'mexico-city': { ratio: 8, background: '#41464a', ink: '#fff', caps: true, tracking: .07 },
  'sao-paulo': { ratio: 5, background: '#fff', ink: '#101833' },
  bangkok: { ratio: 5, background: '#10118b', ink: '#fff' },
  stockholm: { ratio: 6, background: '#191a1e', ink: '#fff' },
  prague: { ratio: 10, background: '#22526b', ink: '#f6f4ed', caps: true, tracking: .115 },
  washington: { ratio: 11, background: '#3c302e', ink: '#fff', height: 77 },
  'la-metro': { ratio: 8, background: '#101010', ink: '#fff', left: true, height: 57 },
  warsaw: { ratio: 8, background: '#fff', ink: '#181818', height: 49 },
  caltrain: { ratio: 3.6, background: '#fff', ink: '#171717' },
}

/** Suggested width / height of a horizontal name panel, not mounting dimensions. */
export function stationBoardRatio(system: TransitSystem): number {
  if (system === 'chicago') return chicagoSignRatios.platform
  const ratio = faces[system]?.ratio
  if (!ratio) throw new RangeError(`Unknown transit system: ${system}`)
  return ratio
}

function labels(system: TransitSystem, sign: StationBoard) {
  if (!sign.name.trim()) throw new RangeError('A station name is required')
  if (system === 'chicago') return { name: sign.name, second: '', third: '', code: '' }
  if (!faces[system]) throw new RangeError(`Unknown transit system: ${system}`)
  // The photographed Yorckstraße has a round lowercase ß among capitals.
  const display = system === 'berlin' ? sign.name.replaceAll('ß','ẞ') : sign.name
  const name = system === 'berlin' && berlinVariant(display) === 'yorck' ? display.toUpperCase().replace('ẞ','ß')
    : faces[system].caps ? display.toUpperCase() : display
  const single = ['tube','prague','nyc','caltrain','berlin','vienna'].includes(system)
  const code = ['seoul','tokyo-metro','toei','jr-east','mrt','bangkok'].includes(system) ? sign.code?.trim() : ''
  return {
    name: name.normalize('NFC'),
    second: single ? '' : sign.name2?.trim().normalize('NFC') ?? '',
    third: single || system === 'bangkok' || system === 'mtr' ? '' : sign.name3?.trim().normalize('NFC') ?? '',
    code: code ?? '',
  }
}

/** Files for the actual display case and scripts, without loading or measuring. */
export function stationBoardFonts(system: TransitSystem, sign: StationBoard): Font[] {
  const values = Object.values(labels(system,sign))
  if (system === 'mtr') values.push(...platformLines(sign))
  return [...new Set(values.filter(Boolean).flatMap(value => transitFont(system,value).fonts))]
}

// MTA Brand Colors: use the published HEX column, including orange.
const newYorkRoutes: Record<string,string> = {
  ACE: '#0062cf', BDFM: '#eb6800', G: '#799534', JZ: '#8e5c33', LS: '#7c858c',
  NQRW: '#f6bc26', '123': '#d82233', '456': '#009952', '7': '#9a38a1',
}

function platformLines(sign: StationBoard) {
  return [...new Set(sign.lines?.map(s => s.trim()).filter(Boolean))]
}

// SD-3310, detail 1: these six stations use the smaller Type 2 lettering on the same blank.
const caltrainType2 = /^(?:Mountain View|California Ave(?:nue|\.)?|Redwood City|Hayward Park|(?:(?:S\.?|South) )?San Francisco)$/i

// Seoul Open Data OA-121 external codes, not the operator's internal station IDs.
const seoulLine2 = /^(?:20[1-9]|2[1-3]\d|24[0-3]|(?:211|234)-[1-4])$/
const seoulGreen = '#00a84d'
const neutral = '#515962'

function contrastingInk(color: string) {
  const [r,g,b] = [1,3,5].map(i => {
    const channel = parseInt(color.slice(i,i+2),16)/255
    return channel <= .04045 ? channel/12.92 : ((channel+.055)/1.055)**2.4
  })
  return .2126*r+.7152*g+.0722*b > .179 ? '#111' : '#fff'
}

/** Draw synchronously with available faces. Repaint after loading stationBoardFonts. */
export function drawStationBoard(ctx: CanvasRenderingContext2D, system: TransitSystem, sign: StationBoard,
  width: number, height: number): void {
  if (system === 'chicago') return drawChicagoPlatform(ctx,sign.name,sign.lines ?? [],width,height)
  if (!Number.isFinite(width+height) || width <= 0 || height <= 0) throw new RangeError('Expected positive drawing dimensions')
  const { name, second, third, code } = labels(system,sign)
  const berlin = system === 'berlin' ? berlinVariant(name) : undefined
  const face = faces[system]
  const line = sign.lineColor ?? (system === 'seoul' && seoulLine2.test(code) ? seoulGreen : undefined)
  if (line !== undefined && !/^#[\da-f]{6}$/i.test(line)) throw new RangeError('Expected lineColor in #RRGGBB format')

  // Work in 100-unit panels, scaling both axes equally even on non-standard boards.
  const w = width/height*100
  const pad = Math.min(22,w*.055)
  const room = w-2*pad
  const field = (system === 'mexico-city' || system === 'vienna') && line ? line : face.background
  const ink = system === 'mexico-city' && line ? contrastingInk(line) : face.ink
  function rect(color: string, x: number, y: number, width: number, height: number) {
    ctx.fillStyle = color
    ctx.fillRect(x,y,width,height)
  }
  function disc(color: string, x: number, y: number, diameter: number) {
    const path = new Path2D()
    path.arc(x,y,diameter/2,0,2*Math.PI)
    ctx.fillStyle = color
    ctx.fill(path)
  }

  // Fit ink, not just advances: device fonts differ in bearings, accents and descenders.
  function fit(value: string, available: number, maxHeight: number, tracking = 0) {
    const { family, weight } = transitFont(system,value)
    let size = maxHeight/.72
    function measure() {
      ctx.font = `${weight} ${size}px ${family}`
      ctx.letterSpacing = `${tracking*size}px`
      if (berlin === 'parchimer') ctx.wordSpacing = `${size*.21}px`
      const m = ctx.measureText(value)
      const left = m.actualBoundingBoxLeft ?? 0
      const right = m.actualBoundingBoxRight ?? m.width
      const ascent = m.actualBoundingBoxAscent ?? size*.75
      const descent = m.actualBoundingBoxDescent ?? size*.2
      // On the U1 panels center the letter bodies, not the tail of a g.
      const baseline = system === 'vienna' ? Math.min(ascent/2,48-descent) : (ascent-descent)/2
      return { width: left+right, height: ascent+descent, left, baseline }
    }
    let box = measure()
    const shrink = Math.min(available/box.width,maxHeight/box.height)
    if (shrink < 1) {
      size *= shrink
      box = measure()
    }
    return box
  }
  function text(value: string, x: number, y: number, available: number, maxHeight: number,
    color = ink, tracking = 0, left = false) {
    const box = fit(value,available,maxHeight,tracking)
    ctx.fillStyle = color
    const start = x+box.left+(left ? 0 : (available-box.width)/2)
    if (berlin === 'parchimer') {
      ctx.strokeStyle = color
      ctx.lineJoin = 'round'
      ctx.lineWidth = box.height*.035
      ctx.strokeText(value,start,y+box.baseline)
    }
    ctx.fillText(value,start,y+box.baseline)
  }

  function japaneseCode(x: number, y: number, d: number) {
    const border = system === 'tokyo-metro' ? .12 : .085
    for (const inset of [0,border*d]) {
      const color = inset ? field : line ?? neutral
      const size = d-2*inset
      if (system === 'jr-east') rect(color,x-size/2,y-size/2,size,size)
      else disc(color,x,y,size)
    }
    const parts = /^([A-Z]+)(\d+)$/i.exec(code)
    if (parts) {
      text(parts[1],x-.23*d,y-.17*d,.46*d,.20*d)
      text(parts[2],x-.29*d,y+.115*d,.58*d,.27*d)
    } else text(code,x-.31*d,y,.62*d,.32*d)
  }

  ctx.save()
  try {
    ctx.scale(height/100,height/100)
    ctx.direction = 'ltr'
    ctx.fontKerning = 'normal'
    ctx.textRendering = 'geometricPrecision'
    ctx.textBaseline = 'alphabetic'
    ctx.textAlign = 'left'
    ctx.wordSpacing = '0px'
    if (system === 'caltrain') {
      // ID-1 is a 36 x 10 inch white aluminum plate with 1 1/2 inch corners and two 5/8 inch holes.
      const unit = Math.min(1,w/36)
      for (const [inset,color] of [[0,field],[5*unit,ink],[11*unit,field]] as const) {
        const panel = new Path2D()
        panel.roundRect(inset,inset,w-2*inset,100-2*inset,15*unit-inset)
        ctx.fillStyle = color
        ctx.fill(panel)
      }
      for (const y of [15,85]) disc(ink,w/2,y,6.25*unit)
      text(name,pad,50,room,caltrainType2.test(name) ? 32 : 43)
      return
    }
    rect(field,0,0,w,100)
    switch (system) {
      case 'berlin':
        if (berlin) {
          const edge = Math.min(12,pad)
          text(name,edge,50,w-2*edge,78,ink,berlin === 'yorck' ? .19 : .12)
          return
        }
        break
      case 'tokyo-metro': case 'toei': {
        const strip = system === 'toei' && line ? 13 : 0
        if (strip && line) rect(line,0,0,w,strip)
        const center = 50+strip/2
        const d = Math.min(room*.22,system === 'toei' ? 65 : 72)
        if (code) japaneseCode(pad+d/2,center,d)
        const offset = code ? d*1.22 : 0
        const space = room-offset
        if (!second && !third) {
          text(name,pad+offset,center,space,52)
          return
        }
        const split = Math.min(.65,Math.max(.32,name.length/(name.length+(second || third).length*.42)))
        const column = space*split
        const x = pad+offset+column+pad
        text(name,pad+offset,center,column,50)
        if (third) text(third,x,second ? center-21 : center,space-column-pad,18,ink,0,true)
        if (second) text(second,x,third ? center+10 : center,space-column-pad,31,ink,0,true)
        return
      }
      case 'jr-east': {
        const d = Math.min(room*.2,47)
        if (code) japaneseCode(pad+d/2,29,d)
        const offset = code ? d*1.15 : 0
        const top = second ? 58 : 82
        text(name,pad+offset,third ? top*.36 : top*.5,room-offset*2,third ? top*.53 : top*.7,ink,.085)
        if (third) text(third,pad+offset,top*.82,room-offset*2,top*.21)
        rect(line ?? neutral,0,top,w,15)
        if (second) text(second,pad,86,room,18)
        return
      }
      case 'seoul': {
        if (line) {
          rect(line,0,0,w,4)
          rect(line,0,96,w,4)
        }
        const y = second && third ? 29 : second || third ? 35 : 50
        const cap = second && third ? 36 : second || third ? 43 : 57
        const d = Math.min(cap,room*.24)
        const offset = code ? d*1.24 : 0
        const box = fit(name,room-offset,cap,/\p{Script=Hangul}/u.test(name) ? .12 : 0)
        const start = (w-box.width-offset)/2
        ctx.fillStyle = ink
        ctx.fillText(name,start+offset+box.left,y+box.baseline)
        if (code) {
          disc(line ?? neutral,start+d/2,y,d)
          text(code,start+.1*d,y,.8*d,d*.34,line && line.toLowerCase() !== seoulGreen ? contrastingInk(line) : '#fff')
        }
        if (second) text(second,pad,third ? 63 : 76,room,19)
        if (third) text(third,pad,second ? 85 : 76,room,14)
        return
      }
      case 'mrt': {
        const side = second || third ? room*.2 : 0
        const badge = code ? Math.min(104,room*.2) : 0
        const gap = badge*.14
        const box = fit(name,room-2*side-badge-gap,47)
        const start = (w-box.width-badge-gap)/2
        ctx.fillStyle = ink
        ctx.fillText(name,start+box.left,50+box.baseline)
        if (third) text(third,pad,50,side*.92,26)
        if (code) {
          const x = start+box.width+gap
          rect(line ?? neutral,x,27,badge,46)
          text(code,x+badge*.05,50,badge*.9,28,contrastingInk(line ?? neutral))
        }
        if (second) text(second,w-pad-side*.92,50,side*.92,29)
        return
      }
      case 'bangkok': {
        const gold = '#ffda47'
        const offset = code ? room*.19 : 0
        if (code) text(code,w-pad-offset,50,offset,26,gold)
        text(name,pad+offset,second ? 31 : 50,room-2*offset,second ? 37 : 53)
        if (second) text(second,pad+offset,74,room-2*offset,25,gold)
        return
      }
      case 'tube':
        if (line) rect(line,0,0,w,20)
        text(name,pad,60,room,36)
        return
      case 'prague': {
        const square = line ? Math.min(47,room*.12) : 0
        if (line) rect(line,w-pad-square,50-square/2,square,square)
        text(name,pad,50,room-square*1.5,59,ink,face.tracking)
        return
      }
      case 'nyc': {
        rect(ink,0,7,w,2)
        const routes = platformLines(sign)
        const step = Math.min(76,room*.46/Math.max(1,routes.length))
        const reserved = routes.length*step
        if (line && !routes.length) rect(line,w-pad*.55,9,pad*.55,91)
        text(name,pad,54,room-reserved,68,ink,-.025,true)
        for (const [i,route] of routes.entries()) {
          const express = /^[67F]X$/.test(route)
          const symbol = express ? route[0] : route
          const key = symbol.length === 1 && Object.keys(newYorkRoutes).find(group => group.includes(symbol.toUpperCase()))
          const color = line ?? (key ? newYorkRoutes[key] : neutral)
          const x = w-pad-reserved+(i+.55)*step
          if (express) {
            const r = step*.47
            const diamond = new Path2D()
            diamond.moveTo(x,54-r)
            diamond.lineTo(x+r,54)
            diamond.lineTo(x,54+r)
            diamond.lineTo(x-r,54)
            diamond.closePath()
            ctx.fillStyle = color
            ctx.fill(diamond)
          } else disc(color,x,54,step*.88)
          const foreground = line ? contrastingInk(line) : key === 'NQRW' ? '#111' : ink
          const size = express ? step*.42 : step*.62
          text(symbol,x-size/2,54,size,express ? size : step*.53,foreground)
        }
        return
      }
      case 'mtr': {
        const routes = platformLines(sign).join(' · ')
        const tab = routes ? Math.min(room*.25,115) : 0
        if (line) rect(line,0,0,pad*.55,100)
        if (routes) text(routes,w-pad-tab,50,tab,23)
        const space = room-tab-(routes ? pad : 0)
        text(name,pad,second ? 33 : 50,space,second ? 49 : 63,ink,.025)
        if (second) text(second,pad,77,space,25)
        return
      }
      case 'stockholm':
        if (line) rect(line,pad,0,room,11)
        break
      case 'warsaw':
        rect('#222',0,0,w,6)
        rect('#222',0,94,w,6)
        if (line) rect(line,0,6,w,8)
        break
    }
    if (second || third) {
      text(name,pad,second && third ? 27 : 32,room,second && third ? 38 : 47)
      if (second) text(second,pad,third ? 63 : 76,room,third ? 21 : 28)
      if (third) text(third,pad,second ? 87 : 76,room,16)
    } else {
      const y = system === 'stockholm' && line ? 55 : 50
      text(name,pad,y,room,face.height ?? 68,ink,face.tracking,face.left)
    }
  } finally { ctx.restore() }
}
