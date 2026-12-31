import { expect, it, vi } from 'vitest'
import { drawChicagoPlatform, transitFont } from '../src/index.ts'

function render(name, lines, width = 768, height = 96) {
  const fills = []
  const ctx = {
    save() {}, restore() {},
    fillRect(x,y,w,h) { fills.push({ x,y,w,h,color: this.fillStyle }) },
    measureText(text) { return { width: text.length*parseFloat(this.font.split(' ')[1])*.55 } },
    fillText: vi.fn(),
  }
  drawChicagoPlatform(ctx,name,lines,width,height)
  const at = (x,y) => fills.findLast(r => x >= r.x && x < r.x+r.w && y >= r.y && y < r.y+r.h)?.color
  return { ctx, at }
}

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
