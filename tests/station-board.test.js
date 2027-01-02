import { afterEach, expect, it, vi } from 'vitest'
import { drawStationBoard, stationBoardFonts, stationBoardRatio, transitFont } from '../src/index.ts'

afterEach(() => vi.unstubAllGlobals())

function render(system, sign, width = stationBoardRatio(system)*100) {
  const text = [], panels = [], discs = [], diamonds = []
  vi.stubGlobal('Path2D',class {
    arc(x,y,r) { Object.assign(this,{x,y,r}) }
    roundRect(x,y,w,h,radius) { Object.assign(this,{x,y,w,h,radius}) }
    moveTo(x,y) { this.points = [[x,y]] }
    lineTo(x,y) { this.points.push([x,y]) }
    closePath() {}
  })
  const ctx = {
    save() {}, restore: vi.fn(), scale() {}, strokeText() {},
    fillRect(x,y,w,h) { panels.push({ x,y,w,h,color: this.fillStyle }) },
    fill(path) {
      const shapes = path.points ? diamonds : path.radius ? panels : discs
      shapes.push({ ...path,color: this.fillStyle })
    },
    measureText(value) {
      const size = parseFloat(this.font.split(' ')[1])
      const width = value.length*(size*.6+parseFloat(this.letterSpacing))
      return { width, actualBoundingBoxLeft: size*.04, actualBoundingBoxRight: width,
        actualBoundingBoxAscent: size*.8, actualBoundingBoxDescent: size*.2 }
    },
    fillText(value,x,y,...extra) {
      const bounds = this.measureText(value)
      text.push({ value, x, y, extra, font: this.font, color: this.fillStyle,
        left: x-bounds.actualBoundingBoxLeft, right: x+bounds.actualBoundingBoxRight,
        top: y-bounds.actualBoundingBoxAscent, bottom: y+bounds.actualBoundingBoxDescent })
    },
  }
  drawStationBoard(ctx,system,sign,width,100)
  expect(ctx.restore).toHaveBeenCalledOnce()
  return { text, panels, discs, diamonds, label: value => text.find(label => label.value === value) }
}

it('keeps a single sharp S on the Berlin strip and ignores platform metadata', () => {
  const sign = { name:'Yorckstraße', name2:'Berlin', code:'Y', lines:['U7'], lineColor:'#009bd5' }
  const { text, panels } = render('berlin',sign)
  expect(text.map(t => t.value)).toEqual(['YORCKSTRAßE'])
  expect(panels).toEqual(render('berlin',{name:sign.name}).panels)
  const [font] = stationBoardFonts('berlin',sign)
  expect(font.family).toBe('SMS DINish')
  expect(text[0].font).toContain('"Comic Sans MS", "SMS DINish"')
})

it('loads the Parchimer face for both the mixed-case input and rendered capitals only at that stop', () => {
  const name = 'Parchimer Allee'
  const [font] = stationBoardFonts('berlin',{name})
  expect(transitFont('berlin',name).fonts).toEqual([font])
  expect(font.family).toBe('SMS Encode Sans Condensed')
  expect(render('berlin',{name}).text[0].font).toContain(font.family)
  expect(render('berlin',{name:'Berliner Straße'}).text[0].font).toContain('SMS DINish')
})

it('colors only the Vienna name field from explicit platform data', () => {
  const sign = { name:'Schwedenplatz', lines:['U1','U4'], name2:'Wien', name3:'Vienna' }
  const plain = render('vienna',sign)
  const red = render('vienna',{...sign,lineColor:'#c8102e'})
  expect(plain.panels).toEqual(render('vienna',{name:sign.name}).panels)
  expect(red.panels).toEqual([{ x:0,y:0,w:800,h:100,color:'#c8102e' }])
  expect(red.text).toEqual([expect.objectContaining({ value:sign.name,color:'#fff' })])
  expect(stationBoardFonts('vienna',sign)).toEqual([])
})

it.each([['berlin','Parchimer Allee'],['vienna','Großfeldsiedlung']])('fits and centers long %s names', (system,name) => {
  const [label] = render(system,{name},350).text
  expect(label.left).toBeGreaterThan(0)
  expect(label.left+label.right).toBeCloseTo(350)
  if (system === 'berlin') expect(label.top+label.bottom).toBeCloseTo(100)
  else {
    expect((label.top+label.y)/2).toBeCloseTo(50)
    expect(label.bottom).toBeLessThan(100)
  }
  expect(label.extra).toEqual([])
})

it('draws the San Carlos ID-1 light-pole sign, not the legacy all-caps fence panel', () => {
  const { panels, discs, label } = render('caltrain',{name:'San Carlos'})
  const name = label('San Carlos')
  const [plate, border, face] = panels
  expect(plate.w/plate.h).toBeCloseTo(36/10)
  expect(plate.radius/plate.h).toBeCloseTo(1.5/10)
  expect(face.color).toBe('#fff')
  expect(name.color).toBe(border.color)
  expect(name.font).toMatch(/^500 .*"Helvetica Neue"/)
  expect((name.left+name.right)/2).toBeCloseTo(plate.w/2)
  expect(discs[0].y+discs[0].r).toBeLessThan(name.top)
  expect(discs[1].y-discs[1].r).toBeGreaterThan(name.bottom)
  const type2 = render('caltrain',{name:'Hayward Park'}).text[0]
  expect(type2.bottom-type2.top).toBeLessThan(name.bottom-name.top)
})

it('keeps NYC platform bullets separate from long names and omits unsupplied routes', () => {
  const name = '34 St-Herald Sq'
  const { discs, label } = render('nyc',{name,lines:['N','Q','R','W','N']},380)
  expect(discs).toHaveLength(4)
  expect(label(name).right).toBeLessThan(discs[0].x-discs[0].r)
  expect(label('N').color).toBe('#111')
  expect(label('W').right).toBeLessThan(380)
  expect(label(name).font).toContain('Helvetica')
  expect(render('nyc',{name}).discs).toEqual([])
  expect(render('nyc',{name,lines:['B','Q']}).discs.map(d => d.color)).toEqual(['#eb6800','#f6bc26'])
})

it.each(['6','7','F'])('distinguishes the %s diamond from the circular route on the same platform', route => {
  const { discs, diamonds, text } = render('nyc',{name:'Station',lines:[route,route+'X',route+'X']})
  expect(text.map(t => t.value)).toEqual(['Station',route,route])
  expect(discs).toHaveLength(1)
  expect(diamonds).toHaveLength(1)
  expect(diamonds[0].color).toBe(discs[0].color)
  const [top,right,bottom,left] = diamonds[0].points
  expect(top[0]).toBe(bottom[0])
  expect(right[1]).toBe(left[1])
  expect(top[1]).toBeLessThan(text[2].top)
  expect(left[0]).toBeGreaterThan(discs[0].x+discs[0].r)
  expect(text[2].right).toBeLessThan(right[0])
})

it('stacks MTR Song-style Chinese over English without inferring a line at an interchange', () => {
  const sign = { name:'九龍塘', name2:'Kowloon Tong' }
  const plain = render('mtr',sign)
  expect(plain.panels).toHaveLength(1)
  expect(plain.label(sign.name).bottom).toBeLessThan(plain.label(sign.name2).top)
  expect(plain.label(sign.name).font).toContain('SMS MetroSong TC')
  expect(plain.label(sign.name2).font).toContain('Helvetica')
  expect(plain.label(sign.name2).font).not.toContain('MetroSong')
  const marked = render('mtr',{...sign,lines:['KTL'],lineColor:'#00af41'})
  expect(marked.panels[1].color).toBe('#00af41')
  expect(marked.label(sign.name2).right).toBeLessThan(marked.label('KTL').left)
})

it('uses supplied scripts, not generated translations, around the JR East band', () => {
  const sign = { name: '東京', name2: 'Tōkyō', name3: 'とうきょう', lineColor: '#80c342', code: 'JY01' }
  const { panels, discs, label } = render('jr-east',sign)
  const band = panels.find(p => p.w === 400 && p.color === sign.lineColor)
  expect(discs).toEqual([])
  expect(label('JY').bottom).toBeLessThan(label('01').top)
  expect(label(sign.name).bottom).toBeLessThan(label(sign.name3).top)
  expect(label(sign.name3).bottom).toBeLessThan(band.y)
  expect(label(sign.name2).top).toBeGreaterThan(band.y+band.h)
  expect(label(sign.name2).font).toContain('Helvetica')
  expect(label(sign.name3).font).toContain('Hiragino')
  expect(render('jr-east',{name:'東京'}).text.map(t => t.value)).toEqual(['東京'])
})

it('distinguishes Toei’s top band from Tokyo Metro and fits the two name columns', () => {
  const sign = { name:'青山一丁目', name2:'Aoyama-itchome', name3:'あおやまいっちょうめ', code:'G04', lineColor:'#ffcc00' }
  const { panels, discs, label } = render('tokyo-metro',sign,360)
  expect(panels.some(p => p.color === sign.lineColor)).toBe(false)
  expect(discs[0].color).toBe(sign.lineColor)
  expect(label('04').right).toBeLessThan(discs[0].x+discs[0].r)
  expect(label(sign.name).right).toBeLessThan(label(sign.name2).left)
  expect(label(sign.name3).bottom).toBeLessThan(label(sign.name2).top)
  expect(label(sign.name2).extra).toEqual([])
  expect(label(sign.name2).right).toBeLessThan(360)
  const toei = render('toei',{name:'高輪台',code:'A06',lineColor:'#e85298'})
  expect(toei.panels.find(p => p.color === '#e85298').h).toBeLessThan(toei.label('高輪台').top)
})

it('uses Seoul Line 2 public codes, without guessing service from a prefix or station name', () => {
  const sign = { name:'강남', name2:'Gangnam', name3:'江南', code:'222' }
  const { label, discs } = render('seoul',sign)
  expect(discs[0].x+discs[0].r).toBeLessThan(label(sign.name).left)
  expect(label(sign.name).bottom).toBeLessThan(label(sign.name2).top)
  expect(label(sign.name2).bottom).toBeLessThan(label(sign.name3).top)
  const color = code => render('seoul',{name:'역',code}).discs[0].color
  for (const code of ['213','214','215','211-4','234-1']) expect(color(code)).toBe('#00a84d')
  for (const code of ['244','K213','211-5']) expect(color(code)).toBe(color('unknown'))
  expect(color('unknown')).not.toBe(color('213'))
  expect(render('seoul',{name:'강남'}).discs).toEqual([])
  expect(render('seoul',{...sign,lineColor:'#0000ff'}).discs[0].color).toBe('#0000ff')
})

it('measures in display case, keeping accents, long station names and Hawaiian punctuation intact', () => {
  const name = 'Jiřího z Poděbrad'
  const { text, panels } = render('prague',{name,lineColor:'#008000'},260)
  expect(text[0].value).toBe('JIŘÍHO Z PODĚBRAD')
  expect(text[0].left).toBeGreaterThan(0)
  expect(text[0].right).toBeLessThan(panels[1].x)
  expect(text[0].extra).toEqual([])
  expect(render('tube',{name:'King’s Cross St Pancras'}).text[0].value).toBe('KING’S CROSS ST PANCRAS')
  const skyline = render('skyline',{name:'Hō‘ae‘ae',name2:'West Loch'})
  expect(skyline.label('Hō‘ae‘ae').bottom).toBeLessThan(skyline.label('West Loch').top)
})

it('selects only the needed fonts across rows, allowing device fonts before loading', () => {
  const sign = { name:'강남', name2:'Gangnam', name3:'江南' }
  expect(stationBoardFonts('seoul',sign).map(f => f.file)).toEqual(['gothic-a1-korean-700-normal.woff2'])
  expect(render('seoul',sign).label(sign.name).font).toContain('Malgun Gothic')
  expect(stationBoardFonts('jr-east',{name:'東京',name2:'Tōkyō'})).toEqual([])
  expect(stationBoardFonts('mtr',{name:'Central'})).toEqual([])
  expect(stationBoardFonts('mtr',{name:'中環',name2:'Central'})).toEqual(transitFont('mtr','中環').fonts)
  expect(stationBoardFonts('skyline',{name:'Hō‘ae‘ae',name2:'West Loch'})).toEqual(transitFont('skyline','Hō‘ae‘ae West Loch').fonts)
})

it('uses the Chicago end tabs and rejects bad input rather than reusing a canvas color', () => {
  const { panels } = render('chicago',{name:'Morgan',lines:['Green','Pink']})
  expect(panels.filter(p => p.color === '#009b3a' || p.color === '#e27ea6').map(p => p.color))
    .toEqual(['#009b3a','#e27ea6','#009b3a','#e27ea6'])
  expect(() => render('chicago',{name:'Morgan',lines:['Mauve']})).toThrow(/Unknown Chicago line/)
  expect(() => render('toei',{name:'高輪台',lineColor:'invalid'})).toThrow(/lineColor/)
  expect(() => render('metro',{name:' '})).toThrow(/station name/)
  expect(() => render('nyc',{name:'18 St'},0)).toThrow(/dimensions/)
})
