import { expect, it } from 'vitest'
import { asia } from '../src/asia.ts'
import { urduArabic } from '../src/urduArabic.ts'

const labels = d => d.items.filter(item => item.kind === 'text')

it('changes the shared Chinese plate by axis, not by city', () => {
  const road = {name:'深南大道',name2:'Shennan Dadao'}
  const east = asia.shenzhen({...road,suffixDirection:'E'})
  const west = asia.suzhou({...road,suffixDirection:'W'})
  const north = asia.beijing(road)
  expect(east.items[0].color).not.toBe(north.items[0].color)
  expect(west.items[0].color).toBe(east.items[0].color)
  expect(labels(east).map(t => t.value)).toEqual(['西','W','东','E',road.name,'SHENNAN DADAO'])
  expect(labels(west).slice(0,4).map(t => t.value)).toEqual(['东','E','西','W'])
  expect(labels(north).slice(0,4).map(t => t.value)).toEqual(['南','S','北','N'])
})

it('keeps Chengdu blue with one optional compass end after the Pinyin', () => {
  const road = {name:'白丝街',name2:'Baisi Jie'}
  const west = asia.chengdu({...road,suffixDirection:'W'})
  const north = asia.chengdu({...road,suffixDirection:'N'})
  expect(west.items[0].color).toBe(north.items[0].color)
  expect(labels(west).slice(-2).map(t => t.value)).toEqual(['西','W'])
  expect(labels(asia.chengdu(road)).slice(1).map(t => t.value).join('')).toBe('BAISI JIE')
})

it('keeps Amman’s area panel independent of the street and optional arrow', () => {
  const road = {name:'شارع',name2:'Street'}
  const area = {district:'منطقة وادي السير',name3:'حي الروابي'}
  const full = urduArabic.amman({...road,...area,arrow:'left'})
  expect(labels(full).map(t => t.value)).toEqual([area.district,area.name3,road.name,'STREET'])
  expect(urduArabic.amman(road).width).toBeLessThan(full.width)
  expect(urduArabic.amman({...road,...area,arrow:'right'}).items).not.toEqual(full.items)
})

it('keeps the Zaa’beel badge and district off the standard Dubai plate', () => {
  const sign = {name:'الحمرية',name2:'Al Hamriya'}
  const plate = asia.dubai(sign)
  expect(plate).toEqual(asia.dubai({name:sign.name2,name2:sign.name}))
  const [arabic,english] = labels(plate)
  expect(labels(plate).map(t => t.value)).toEqual([sign.name,sign.name2])
  expect(arabic.x).toBeGreaterThan(english.x)
  expect(arabic.y).toBeLessThan(english.y)
  expect(labels(asia['dubai-zaabeel'](sign)).map(t => t.value)).toContain('زعبيل')
})

it('reverses whole Shanghai address columns without changing the bilingual centre', () => {
  const sign = {name:'南京东路',name2:'Nanjing Rd.(E)',range:{from:299,to:201}}
  const plate = asia.shanghai(sign)
  const reversed = asia.shanghai({...sign,outer:'right'})
  const column = (d,left) => labels(d).filter(t => t.value !== sign.name && t.value !== sign.name2)
    .filter(t => (t.x<d.width/2) === left).sort((a,b) => a.y-b.y).map(t => t.value)
  expect(column(plate,true)).toEqual(['西','299','W'])
  expect(column(reversed,true)).toEqual(['东','201','E'])
  expect(column(reversed,false)).toEqual(column(plate,true))
  const zh = labels(plate).find(t => t.value === sign.name)
  const en = labels(plate).find(t => t.value === sign.name2)
  expect(zh.y).toBeLessThan(en.y)
  expect(zh.color).not.toBe(en.color)
  expect(column(asia.shanghai({...sign,range:undefined,suffixDirection:'N'}),false)).toEqual(['北','N'])
})

it('mirrors the Mumbai point and BMC mark but keeps both pairs of names readable', () => {
  const sign = {name:'कार्टर रोड',name2:'Carter Road',name3:'वांद्रे (प)',district:'Bandra (W)'}
  const left = asia.mumbai(sign), right = asia.mumbai({...sign,arrow:'right'})
  expect(right.outline[0]).toEqual(left.outline[0].map(([x,y]) => [left.width-x,y]))
  for (const blade of [left,right]) {
    const text = labels(blade).sort((a,b) => a.y-b.y)
    expect(text.slice(0,4).map(t => t.value)).toEqual([sign.name,sign.name2,sign.name3,sign.district])
    expect(text.find(t => t.value === 'B.M.C.').x < blade.width/2).toBe(blade === right)
  }
  expect(labels(asia.mumbai({name:'Linking Road'})).map(t => t.value)).toEqual(['Linking Road'])
})

it('puts Bangla above uppercase English in Dhaka, without inventing a translation', () => {
  const sign = {name:'মিরপুর রোড',name2:'Mirpur Road'}
  const text = labels(asia.dhaka({name:sign.name2,name2:sign.name})).sort((a,b) => a.y-b.y)
  expect(text.map(t => t.value)).toEqual([sign.name.normalize('NFC'),'MIRPUR ROAD'])
  expect(labels(asia.dhaka({name:sign.name2})).map(t => t.value)).toEqual(['MIRPUR ROAD'])
})
