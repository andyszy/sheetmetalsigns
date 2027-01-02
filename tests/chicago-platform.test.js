import { afterEach, expect, it, vi } from 'vitest'
import { chicagoSignRatios, drawChicagoPlatform, drawChicagoSign, transitFont } from '../src/index.ts'

afterEach(() => vi.unstubAllGlobals())

function render(name, lines, width = 768, height = 96, metrics = {}) {
  const fills = []
  const ctx = {
    save() {}, restore() {},
    fillRect(x,y,w,h) { fills.push({ x,y,w,h,color: this.fillStyle }) },
    measureText(text) { return { ...metrics, width: text.length*parseFloat(this.font.split(' ')[1])*.55 } },
    fillText: vi.fn(),
  }
  drawChicagoPlatform(ctx,name,lines,width,height)
  const at = (x,y) => fills.findLast(r => x >= r.x && x < r.x+r.w && y >= r.y && y < r.y+r.h)?.color
  return { ctx, at }
}

it('centers platform ink relative to the middle baseline after fitting the name', () => {
  const { ctx } = render('Cermak-Chinatown',['Red'],800,100,{
    actualBoundingBoxAscent: 24, actualBoundingBoxDescent: 18,
  })
  expect(ctx.fillText).toHaveBeenCalledWith('Cermak-Chinatown',400,53)
})

it('marks both ends of a single-line platform without abbreviating its name', () => {
  const { ctx, at } = render('43rd',['Green'])
  expect(at(10,48)).toBe('#009b3a')
  expect(at(758,48)).toBe('#009b3a')
  expect(at(384,48)).toBe('#565a5c')
  expect(ctx.fillText).toHaveBeenCalledWith('43rd',384,48)
})

it('repeats the same ordered, distinct lines and white separators on both ends', () => {
  const { at } = render('Morgan',['Green','Pink','green'])
  for (const x of [10,758]) {
    expect([at(x,12),at(x,48),at(x,84)]).toEqual(['#009b3a','#fff','#e27ea6'])
  }
})

it('shrinks long names between the tabs using the transit face, not a canvas maxWidth', () => {
  const name = 'Harold Washington Library-State/Van Buren'
  const lines = ['Brown','Orange','Purple','Pink']
  const { ctx, at } = render(name,lines,480,60)
  const { family, weight } = transitFont('chicago',name)
  expect(ctx.font.startsWith(`${weight} `)).toBe(true)
  expect(ctx.font.endsWith(family)).toBe(true)
  const left = 240-ctx.measureText(name).width/2
  expect(at(left,30)).toBe('#565a5c')
  expect(at(480-left,30)).toBe('#565a5c')
  expect(ctx.fillText).toHaveBeenCalledWith(name,240,30)
})

it('does not invent service when none is supplied or a line is misspelled', () => {
  const { at } = render('Lake',[])
  expect(at(0,0)).toBe('#565a5c')
  expect(at(767,95)).toBe('#565a5c')
  expect(() => render('Lake',['Geen'])).toThrow(/Unknown Chicago line/)
})

function wayfinding(sign) {
  const text = [], panels = [], arrows = []
  vi.stubGlobal('Path2D',class { arc() {} })
  const ctx = {
    save() {}, restore() {}, translate() {}, fill() {},
    scale(x) { arrows.push(Math.sign(x)) },
    fillRect(x,y,w,h) { panels.push({ x,y,w,h,color: this.fillStyle }) },
    measureText(value) { return { width: value.length*(parseFloat(this.font.split(' ')[1])*.55+parseFloat(this.letterSpacing)) } },
    fillText(value,x,y) {
      const width = this.measureText(value).width
      const left = x-(this.textAlign === 'right' ? width : this.textAlign === 'center' ? width/2 : 0)
      text.push({ value, left, right:left+width, y, color:this.fillStyle, font:this.font, spacing:parseFloat(this.letterSpacing) })
    },
  }
  drawChicagoSign(ctx,sign,chicagoSignRatios[sign.role]*100,100)
  return { text, panels, arrows }
}

it('pairs a stair name with its own line, not a station-wide list of transfers', () => {
  const { text, panels } = wayfinding({role:'entrance',name:'Roosevelt',line:'red'})
  expect(text.map(t => t.value)).toEqual(['Roosevelt','cta Red Line'])
  expect(text.map(t => t.spacing)).toEqual([0,0])
  expect(panels[0].color).toBe(render('Roosevelt',['Red']).at(5,48))
  expect(panels[1].color).toBe('#fff')
  expect(text[0].y).toBeLessThan(panels[1].y)
  expect(text[1].y).toBeGreaterThan(panels[1].y)
  expect(text[1].right).toBeCloseTo(358)
  expect(text[0].font).toContain(transitFont('chicago','Roosevelt').family)
  const other = wayfinding({role:'entrance',name:'Cermak-McCormick Place',line:'Green'})
  expect(other.text[1].value).toBe('cta Green Line')
  expect(other.text[0].right).toBeLessThan(other.panels[0].w)
  expect(other.panels[0].color).toBe('#009b3a')
})

it('swaps destinations on the back without reversing either the lettering or the outward arrows', () => {
  const board = {role:'overhead',line:'Red',left:'95th/Dan Ryan',right:'Howard'}
  for (const reverse of [false,true]) {
    const { text, panels, arrows } = wayfinding({...board,reverse})
    const [top,bottom] = text.slice(-2)
    const destination = text.slice(reverse ? 1 : 0,reverse ? 4 : 3)
    expect(destination.map(t => t.value)).toEqual(['95th','/','Dan Ryan'])
    expect(destination.map(t => t.font.split(' ')[0])).toEqual(['700','400','700'])
    expect(destination[1].left).toBeCloseTo(destination[0].right)
    expect(destination[2].left).toBeCloseTo(destination[1].right)
    expect(text[reverse ? 0 : 3].value).toBe('Howard')
    expect(text.every(t => t.spacing < 0)).toBe(true)
    expect(arrows).toEqual([-1,1])
    const middle = panels[1]
    expect(text[reverse ? 0 : 2].right).toBeLessThan(middle.x)
    expect(text[reverse ? 1 : 3].left).toBeGreaterThan(middle.x+middle.w)
    expect([top.value,bottom.value]).toEqual(['Board','here'])
    expect(top.y).toBeLessThan(bottom.y)
    expect(top.left).toBeGreaterThan(middle.x)
    expect(top.right).toBeLessThan(middle.x+middle.w)
  }
  expect(() => wayfinding({...board,left:' '})).toThrow(/destinations/)
  expect(() => wayfinding({...board,line:'Mauve'})).toThrow(/Unknown Chicago line/)
})
