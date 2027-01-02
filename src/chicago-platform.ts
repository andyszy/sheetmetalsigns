import { transitFont } from './transit.js'

// CTA's screen hex values (not the separate decimal RGB column).
const routes = [
  { name: 'Red', color: '#c60c30' }, { name: 'Blue', color: '#00a1de' },
  { name: 'Brown', color: '#62361b' }, { name: 'Green', color: '#009b3a' },
  { name: 'Orange', color: '#f9461c' }, { name: 'Purple', color: '#522398' },
  { name: 'Pink', color: '#e27ea6', ink: '#111' }, { name: 'Yellow', color: '#f9e300', ink: '#111' },
]
export const chicagoLines: readonly string[] = routes.map(route => route.name)

export type ChicagoSign =
  | { role: 'platform'; name: string; lines: readonly string[] }
  | { role: 'entrance'; name: string; line: string }
  | { role: 'overhead'; line: string; left: string; right: string; reverse?: boolean }

export const chicagoSignRatios = { platform: 8, entrance: 3.7, overhead: 7 } as const

function route(line: string) {
  const key = line.trim().toLowerCase()
  const found = routes.find(r => r.name.toLowerCase() === key)
  if (!found) throw new RangeError(`Unknown Chicago line: ${line}`)
  return found
}

// Original front-view rail symbol, not an agency logo.
function train(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, ink: string, field: string) {
  ctx.save()
  ctx.translate(x,y)
  ctx.scale(size/40,size/40)
  ctx.fillStyle = ink
  ctx.fill(new Path2D('M9 6 Q9 2 20 2 Q31 2 31 6 V24 Q31 28 27 28 H13 Q9 28 9 24 Z M12 29 H16 L10 38 H6 Z M24 29 H28 L34 38 H30 Z M11 33 H29 V35 H11 Z'))
  ctx.fillStyle = field
  for (const left of [12,21]) {
    ctx.fillRect(left,7,7,10)
    ctx.fillRect(left+2,21,3,3)
  }
  ctx.restore()
}

function arrow(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, direction: -1 | 1,
  ink: string, field: string) {
  ctx.save()
  ctx.translate(x,y)
  ctx.scale(direction*size/40,size/40)
  const disc = new Path2D()
  disc.arc(0,0,20,0,Math.PI*2)
  ctx.fillStyle = ink
  ctx.fill(disc)
  ctx.fillStyle = field
  ctx.fill(new Path2D('M-19 -2 H7 L-6 -11 L-3 -14 L17 0 L-3 14 L-6 11 L7 2 H-19 Z'))
  ctx.restore()
}

/** Line names and destinations describe this face only, not connecting services. */
export function drawChicagoSign(ctx: CanvasRenderingContext2D, sign: ChicagoSign, width: number, height: number): void {
  if (!Number.isFinite(width+height) || width <= 0 || height <= 0) throw new RangeError('Expected positive drawing dimensions')
  if (sign.role === 'overhead') {
    if (!sign.left.trim() || !sign.right.trim()) throw new RangeError('Both destinations are required')
  } else if (!sign.name.trim()) throw new RangeError('A station name is required')

  function text(value: string, x: number, y: number, room: number, size: number,
    align: CanvasTextAlign = 'center', ink = '#fff') {
    const { family, weight } = transitFont('chicago',value)
    ctx.textAlign = align
    ctx.fillStyle = ink
    if (sign.role === 'overhead') {
      // Bold Helvetica's slash overhangs both bearings. The Roosevelt separator is lighter.
      const runs = value.split(/(\/)/).filter(Boolean)
      function measure() {
        ctx.letterSpacing = `${-.024*size}px`
        let width = 0
        const parts = runs.map(run => {
          const font = `${run === '/' ? 400 : weight} ${size}px ${family}`
          ctx.font = font
          const offset = width
          width += ctx.measureText(run).width
          return { run, font, offset }
        })
        return { parts, width }
      }
      let layout = measure()
      if (layout.width > room) {
        size *= room/layout.width
        layout = measure()
      }
      const start = x - (align === 'right' ? layout.width : align === 'center' ? layout.width/2 : 0)
      ctx.textAlign = 'left'
      for (const { run, font, offset } of layout.parts) {
        ctx.font = font
        ctx.fillText(run,start+offset,y)
      }
      return
    }
    ctx.font = `${weight} ${size}px ${family}`
    const measured = ctx.measureText(value).width
    if (measured > room) ctx.font = `${weight} ${size*room/measured}px ${family}`
    if (sign.role === 'platform') {
      const m = ctx.measureText(value)
      y += ((m.actualBoundingBoxAscent ?? 0) - (m.actualBoundingBoxDescent ?? 0))/2
    }
    ctx.fillText(value,x,y)
  }

  ctx.save()
  try {
    ctx.textBaseline = 'middle'
    ctx.direction = 'ltr'
    ctx.letterSpacing = '0px'
    ctx.wordSpacing = '0px'
    if (sign.role === 'platform') {
      const colors = new Set(sign.lines.map(line => route(line).color))
      const tab = colors.size ? Math.min(height*1.25,width*.16) : 0
      ctx.fillStyle = '#565a5c'
      ctx.fillRect(0,0,width,height)
      if (colors.size) {
        const gap = height/24
        const step = (height+gap)/colors.size
        for (const x of [0,width-tab]) {
          ctx.fillStyle = '#fff'
          ctx.fillRect(x,0,tab,height)
          let y = 0
          for (const color of colors) {
            ctx.fillStyle = color
            ctx.fillRect(x,y,tab,step-gap)
            y += step
          }
        }
      }
      text(sign.name,width/2,height/2,width-2*(tab+Math.min(height*.2,width*.04)),height*.72)
      return
    }

    const { name, color, ink = '#fff' } = route(sign.line)
    const unit = Math.min(height,width/chicagoSignRatios[sign.role])
    ctx.fillStyle = color
    ctx.fillRect(0,0,width,height)
    if (sign.role === 'entrance') {
      ctx.fillStyle = '#fff'
      ctx.fillRect(0,height*.56,width,height*.44)
      train(ctx,.16*unit,.28*height-.2*unit,.4*unit,ink,color)
      text(sign.name,.65*unit,.28*height,width-.77*unit,.335*height,'left',ink)
      text(`cta ${name} Line`,width-.12*unit,.78*height,width-.24*unit,.27*height,'right','#111')
      return
    }

    const [left,right] = sign.reverse ? [sign.right,sign.left] : [sign.left,sign.right]
    ctx.fillStyle = '#080808'
    ctx.fillRect(.4*width,0,.2*width,height)
    const room = .4*width-.85*unit
    arrow(ctx,.35*unit,height/2,.45*unit,-1,ink,color)
    arrow(ctx,width-.35*unit,height/2,.45*unit,1,ink,color)
    text(left,.68*unit,height/2,room,.41*height,'left',ink)
    text(right,width-.68*unit,height/2,room,.41*height,'right',ink)
    text('Board',width/2,.31*height,.18*width,.36*height)
    text('here',width/2,.69*height,.18*width,.36*height)
  } finally { ctx.restore() }
}

/** Horizontal platform nameplate. Supply the lines at this platform in top-to-bottom order. */
export function drawChicagoPlatform(ctx: CanvasRenderingContext2D, name: string, lines: readonly string[],
  width: number, height: number): void {
  drawChicagoSign(ctx,{ role:'platform', name, lines },width,height)
}
