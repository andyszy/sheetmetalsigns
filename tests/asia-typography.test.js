import { expect, it } from 'vitest'
import { asia } from '../src/asia.ts'
import { india } from '../src/india.ts'

const labels = d => d.items.filter(item => item.kind === 'text')

it('flanks Nanjing’s compass letters with a dot and a right arrow instead of dividing rules', () => {
  const road = {name:'状元境',name2:'Zhuangyuanjing',suffixDirection:'E'}
  const d = asia.nanjing(road)
  const [,west,,east] = labels(d)
  const [,dot,...rules] = d.items.filter(item => item.kind === 'rect')
  expect(rules).toHaveLength(0)
  expect(dot.radius*2).toBe(dot.width)
  expect(dot.x+dot.width).toBeLessThan(west.x-west.width/2)
  expect(dot.y).toBeLessThan(west.y)
  expect(dot.y+dot.height).toBeGreaterThan(west.y-west.ascent)
  const arrow = d.items.find(item => item.kind === 'path')
  const [base,tip,end] = arrow.d.slice(1,-1).split(' ').map(point => point.split(',').map(Number))
  expect(base[0]).toBeGreaterThan(east.x+east.width/2)
  expect(tip[0]).toBeGreaterThan(Math.max(base[0],end[0]))
  expect(labels(asia.nanjing({...road,suffixDirection:'W'})).slice(0,4).map(t => t.value)).toEqual(['东','E','西','W'])
  expect(asia.shenyang(road)).toEqual(asia.beijing(road))
  expect(asia.beijing(road)).not.toEqual(d)
})

it('lightens both Chengdu scripts including the compass without changing Beijing', () => {
  const road = {name:'白丝街',name2:'Baisi Jie',suffixDirection:'W'}
  const [main,...rest] = labels(asia.chengdu(road))
  const [han,latin] = rest.splice(-2)
  const [pinyin,a,i,s] = rest
  expect(rest.map(t => t.value).join('')).toBe('BAISI JIE')
  expect(i.x-a.x).toBeCloseTo(a.x-pinyin.x)
  expect(s.x-i.x).toBeCloseTo(i.x-a.x)
  const [beijingHan,beijingLatin] = labels(asia.beijing(road))
  expect(main.weight).toBeLessThan(beijingHan.weight)
  expect(pinyin.weight).toBeLessThan(beijingLatin.weight)
  expect(han.weight).toBe(main.weight)
  expect(latin.weight).toBe(pinyin.weight)
})

it('leaves extra blue below the Yangon Latin line without crowding the Burmese', () => {
  const d = asia.yangon({name:'ဦးဝိစာရလမ်း',name2:'U Wisara Rd'})
  const [burmese,latin] = labels(d)
  const gap = latin.y-latin.ascent-burmese.y-burmese.descent
  expect(gap).toBeGreaterThan(0)
  expect(d.height-d.items[1].stroke-latin.y).toBeGreaterThan(gap)
})

it('balances the Pune municipal headline between the inner border and rule', () => {
  const d = india.pune({name:'छत्रपती शिवाजी महाराज',name2:'रस्ता'})
  const [headline,main,second] = labels(d)
  const rule = d.items.find(item => item.kind === 'rect')
  const above = headline.y-headline.ascent-14
  const below = rule.y-headline.y-headline.descent
  expect(above).toBeGreaterThan(5)
  expect(above).toBeCloseTo(below)
  expect(main.y-main.ascent).toBeGreaterThan(rule.y+rule.height)
  expect(second.y-second.ascent).toBeGreaterThan(main.y+main.descent)
})
