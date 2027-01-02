import { expect, it } from 'vitest'
import { cityPlates } from '../src/cityPlates.ts'

const text = d => d.items.filter(item => item.kind === 'text')

it('fits tightly tracked Lagos and Dar capitals inside their bands as the name grows', () => {
  for (const [city,name,family] of [['lagos','Broad Str','SMS Roboto'],['dar-es-salaam','Mt. Mahenge','SMS Barlow Condensed']]) {
    const d = cityPlates[city]({name:name.repeat(4)})
    const band = d.items[1], [street] = text(d)
    expect(street.family).toContain(family)
    expect(street.spacing).toBeLessThan(0)
    expect(street.x-street.width/2).toBeGreaterThan(band.x)
    expect(street.x+street.width/2).toBeLessThan(band.x+band.width)
    expect(street.y-street.ascent/2).toBeCloseTo(band.y+band.height/2)
    expect(street.ascent/band.height).toBeGreaterThan(.65)
  }
})

it('includes the blank Nairobi tab in the cut outline, above the lettering panel', () => {
  for (const name of ['Gigiri Drive','United Nations Crescent']) {
    const d = cityPlates.nairobi({name})
    const top = d.outline[0].filter(([,y]) => y === 0).map(([x]) => x)
    expect(d.plate.y).toBeGreaterThan(0)
    expect(Math.min(...top)+Math.max(...top)).toBeCloseTo(d.width)
    expect(Math.max(...top)-Math.min(...top)).toBeLessThan(d.plate.height)
    const [street] = text(d)
    expect(street.y-street.ascent-d.plate.y).toBeGreaterThan(d.height-street.y)
    expect(street.y).toBeLessThan(d.height)
  }
})

it('keeps Ethiopic on the device while using a rounder Latin line in Addis Ababa', () => {
  const [local,latin] = text(cityPlates['addis-ababa']({name:'ቴዎድሮስ መ/ድ',name2:'TEWODROS St.'}))
  expect(local.device).toBe(true)
  expect(latin.family).toContain('SMS Archivo Narrow')
  expect(latin.y-latin.ascent).toBeGreaterThan(local.y+local.descent)
})

it('keeps the former Surabaya name clear of the inset rule and centers a lone name', () => {
  const name = 'Jl. Veteran'
  const d = cityPlates.surabaya({name,name2:'Societeitstraat'})
  const [street,former] = text(d)
  expect(d.items.some(item => item.kind === 'path' && item.stroke)).toBe(true)
  expect(street.y).toBeLessThan(former.y-former.ascent)
  expect(former.y).toBeLessThan(d.height-9)
  expect(street.y-street.ascent).toBeGreaterThan(1.5*(d.height-former.y))
  const [single] = text(cityPlates.surabaya({name}))
  expect(single.y-single.ascent/2).toBeCloseTo(d.height/2)
})
