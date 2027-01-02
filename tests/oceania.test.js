import { expect, it } from 'vitest'
import { oceaniaExamples } from '../demo/oceania.js'
import { oceania } from '../src/oceania.ts'
import { styleFor } from '../src/names.ts'

const text = d => d.items.filter(item => item.kind === 'text')

it('keeps the street type when it is the entire name, and only abbreviates final words', () => {
  for (const render of Object.values(oceania)) {
    if (render.name == 'wellington') continue; // Wellington uses gothic()
    expect(text(render({ name: 'Street' })).filter(run => run.value !== 'CITY OF MAROONDAH')
      .map(run => run.value.toUpperCase())).toEqual(['STREET'])
  }
  expect(text(oceania.melbourne({ name: 'AC/DC Lane' })).map(run => run.value)).toEqual(['AC/DC','La'])
  expect(text(oceania.auckland({ name: 'Te Ara Ātea Rd.' })).map(run => run.value)).toEqual(['Te Ara Ātea Rd'])
  expect(text(oceania.christchurch({ name: 'Bealey Avenue' })).map(run => run.value)).toEqual(['Bealey','Ave'])
})

it('keeps Melbourne address ranges on the older blade and preserves descending order', () => {
  const sign = { name:'Flinders Street', range:{from:282,to:210} }
  const modern = text(oceania.melbourne(sign))
  const older = text(oceania['melbourne-old'](sign))
  expect(modern.map(run => run.value)).toEqual(['Flinders','St'])
  expect(modern[0].ascent).toBe(modern[1].ascent)
  expect(older.map(run => run.value)).toEqual(['Flinders','St','282 - 210'])
  expect(older[2].y-older[2].ascent).toBeGreaterThan(older[1].y)
  expect(older[2].x+older[2].width).toBeCloseTo(older[1].x+older[1].width)
  expect(text(oceania['melbourne-old']({name:'Flinders St',block:'  '}))).toHaveLength(2)
})

it('selects Maroondah separately and top-aligns its smaller street type', () => {
  expect(styleFor({city:'City of Melbourne',country:'AU'})).toBe('melbourne')
  expect(styleFor({city:'City of Maroondah',country:'AU'})).toBe('maroondah')
  const runs = text(oceania.maroondah({name:'Norman Road'}))
  expect(runs.map(run => run.value)).toEqual(['CITY OF MAROONDAH','NORMAN','RD'])
  const [,main,end] = runs
  expect(main.y-main.ascent).toBe(end.y-end.ascent)
  expect(end.ascent).toBe(main.ascent/2)
})

it('reserves opposite ends of an NZ blade for arrows without moving letters off the plate', () => {
  for (const city of ['auckland','christchurch','hamilton-nz','tauranga']) {
    const name = 'Karangahape Road'
    const left = oceania[city]({ name, arrow: 'left' })
    const right = oceania[city]({ name, arrow: 'right' })
    expect(left.width).toBe(right.width)
    expect(text(left)[0].x).toBeGreaterThan(text(right)[0].x)
    expect(left.items.at(-1).d).not.toEqual(right.items.at(-1).d)
  }
})

it('fits optional number stacks and dual names even when wider than the main name', () => {
  const signs = [
    oceania.perth({ name: 'A St', block: '1200–1500' }),
    oceania.brisbane({ name: 'A St', range: { from: 12345, to: 23457 } }),
    oceania.adelaide({ name: 'A', name2: 'Tarntanyangga' }),
  ]
  for (const [id,,samples] of oceaniaExamples) signs.push(...samples.map(sample => oceania[id](sample)))
  for (const drawing of signs) {
    for (const run of text(drawing)) {
      const x = run.x - (run.centered ? run.width/2 : 0)
      expect(x).toBeGreaterThan(0)
      expect(x+run.width).toBeLessThan(drawing.width)
      expect(run.y-run.ascent).toBeGreaterThan(0)
      expect(run.y).toBeLessThan(drawing.height)
    }
  }
  expect(signs.slice(0,3).map(sign => text(sign).map(run => run.value))).toEqual([
    ['A','1200–1500','ST'], ['A','ST','12345–23457'], ['A','Tarntanyangga'],
  ])
})
