import { arrow } from './america.js'
import { center, frame, path, plate, put, rect, type Drawing } from './drawing.js'
import { label } from './fonts.js'
import { gothic } from './gothic.js'
import type { Sign } from './names.js'

const types = new Map([
  ['Street','St'], ['Road','Rd'], ['Avenue','Ave'], ['Drive','Dr'], ['Lane','La'],
  ['Place','Pl'], ['Court','Ct'], ['Crescent','Cres'], ['Terrace','Tce'], ['Parade','Pde'],
  ['Highway','Hwy'], ['Boulevard','Blvd'], ['Square','Sq'], ['Esplanade','Esp'],
].flatMap(([full, short]) => [full, short].map(key => [key.toLowerCase(), short] as const)))

function splitStreet(value: string) {
  const name = value.trim()
  const at = name.lastIndexOf(' ')
  const suffix = at > 0 && types.get(name.slice(at+1).toLowerCase().replace(/\.$/,''))
  return suffix ? [name.slice(0,at).trim(),suffix] : [name,'']
}

function melbourne({ name, block, range }: Sign, older = false) {
  const [street, suffix] = splitStreet(name)
  const face = older ? 'Arimo Bold' : 'Barlow Condensed'
  const cap = older ? 84 : 100
  const main = label(street,face,cap)
  const end = label(suffix,face,cap)
  const numbers = label(older ? (range ? `${range.from} - ${range.to}` : String(block ?? '').trim()) : '',face,31)
  const width = main.width + (end.width ? 36+end.width : 0)
  const d = plate(Math.max(540,Math.max(width,numbers.width)+120),198,.198,older ? '#142e78' : '#2455c6',0)
  rect(d,0,0,d.width,13,0,'#00000040')
  rect(d,0,185,d.width,13,0,'#ffffff26')
  const x = (d.width-width)/2
  const baseline = numbers.width ? 116 : 99+cap/2
  put(d,main,x,baseline)
  put(d,end,x+main.width+36,baseline)
  put(d,numbers,(d.width+Math.max(width,numbers.width))/2,175,'#fff','right')
  return d
}

// MCC-701, public roads below 80 km/h.
function maroondah({ name }: Sign) {
  const [street, suffix] = splitStreet(name)
  const header = label('CITY OF MAROONDAH','Arimo Bold',25)
  const main = label(street.toUpperCase(),'Barlow Condensed',100,.045)
  const end = label(suffix.toUpperCase(),'Barlow Condensed',50,.045)
  const width = Math.max(header.width,main.width+(end.width ? 26+end.width : 0))
  const d = plate(Math.max(500,width+80),200,.2,'#fff',0)
  const x = (d.width-width)/2
  put(d,header,x,47,'#161616')
  put(d,main,x,175,'#00653c')
  put(d,end,x+main.width+26,125,'#00653c')
  return d
}

// Brisbane BSD-3102: CBD cleat, 50 mm stock increments and a right-aligned number range.
function brisbane({ name, range }: Sign) {
  const [street, suffix] = splitStreet(name)
  const main = label(street.toUpperCase(),'Overpass',100,.02)
  const end = label(suffix.toUpperCase(),'Overpass',75)
  const numbers = label(range ? `${range.from}–${range.to}` : '','Overpass',50)
  const width = Math.max(main.width + (end.width ? 38+end.width : 0),numbers.width)
  const d = plate(Math.max(500,Math.ceil((width+130)/50)*50),200,.2,'#004da0',0)
  const x = 60+(d.width-60-width)/2
  rect(d,0,0,60,200,0,'#ffcd00')
  put(d,main,x,range ? 129 : 150)
  put(d,end,x+main.width+38,range ? 104 : 125)
  put(d,numbers,x+width,190,'#ffcd00','right')
  return d
}

// Perth 1105.00: number above the street type on the end of the blade.
function perth({ name, block }: Sign) {
  const [street, suffix] = splitStreet(name)
  const main = label(street.toUpperCase(),'Barlow Condensed',110,.04)
  const number = label(String(block ?? '').trim(),'Barlow Condensed',49)
  const end = label(suffix.toUpperCase(),'Barlow Condensed',58,.035)
  const tail = Math.max(number.width,end.width)
  const width = main.width + (tail ? 42+tail : 0)
  const d = plate(Math.max(820,width+110),200,.2,'#fafaf7',0)
  const ink = '#191d21'
  const x = (d.width-width)/2
  put(d,main,x,155,ink)
  put(d,number,x+width,end.width ? 85 : 124,ink,'right')
  put(d,end,x+width,number.width ? 158 : 129,ink,'right')
  return d
}

function adelaide({ name, name2 }: Sign) {
  const main = label(name.trim().toUpperCase(),'DINish',98,.035)
  const second = label(name2?.trim() ?? '','DINish',65,.01)
  const h = second.width ? 275 : 200
  const d = plate(Math.max(680,Math.max(main.width,second.width)+108),h,h/1000,'#fdfbf1',10)
  const ink = '#202322'
  frame(d,10,ink,5,6)
  center(d,main,second.width ? 136 : 149,ink)
  center(d,second,232,ink)
  return d
}

// Other profiles use the same blade construction with local proportions.
const blades = {
  christchurch: { height: 250, cap: 150, type: 82, face: 'Overpass', blue: '#003a80', tracking: .01, top: false },
  'hamilton-nz': { height: 200, cap: 100, type: 62, face: 'Overpass', blue: '#00509c', tracking: .025, top: false },
  tauranga: { height: 200, cap: 112, type: 58, face: 'Archivo Narrow', blue: '#00428a', tracking: .035, top: true },
} as const

// Based on https://rtl.co.nz/product/cs143-206/street-name-blades-auckland-council-acc
// Post-super city street signs, though in practice they are lighter than the picture
function auckland(sign: Sign) {
  const name = splitStreet(sign.name).join(' ').trim()
  const main = label(name,'Overpass',40)
  let from!: ReturnType<typeof gothic>, to!: ReturnType<typeof gothic>;
    
  let left = sign.arrow == "left" || sign.arrow == "both" ? 20 : 0
  let right = sign.arrow == "right" || sign.arrow == "both" ? 20 : 0
  let range_x!: number
  
  if (sign.range) {
    let signFrom = (sign.range.from || "").toString()
    let signTo = (sign.range.to || "").toString()
    
    from = gothic(signFrom,12.5,1,.15,.20)
    to = gothic(signTo,12.5,1,.15,.20)
    const rangeOffset = (Math.max(signFrom.length, signTo.length) * 3) + 25

    if (left) {
      left += rangeOffset
      range_x = rangeOffset + 25
    }
    else if (right) {
      right += rangeOffset
      range_x = main.width + rangeOffset + 25
    }
  }
  
  const width = main.width + 60 + left + right
  let center = width / 2
  if (right) center -= right / 2
  if (left) center += left / 2

  const d = plate(width,72,.23,'#2E6CCE',0)
  put(d,main,center,54,'#fff','center')
  
  if (sign.range) {
    put(d,from,range_x,25,'#fff','center')
    path(d,'M46.5,4.944L24.561,15.056L3.5,4.944','#fff',4,range_x - 7,33,0.3)
    put(d,to,range_x,58,'#fff','center')
  }
  
  if (left) path(d,'M15.11,3L5,24.06L15.11,46L16.66,46L6.55,24.061L16.667,3L15.11,3Z','#fff',6,5,7,1.2);
  if (right) path(d,'M6.55,3L16.66,24.061L6.5,46L5,46L15.11,24.061L5,3L6.5,3Z','#fff',6,d.width - 30,7,1.2)

  return d
}

// https://rtl.co.nz/product/cs23-200/street-name-blades-wellington-city-council-wcc
function wellington(sign: Sign) {
  const name = splitStreet(sign.name).join(' ').trim().toUpperCase()
  const main = gothic(name,42,.9,.135,.1)

  let left = sign.arrow == "left" || sign.arrow == "both" ? 35 : 0
  let right = sign.arrow == "right" || sign.arrow == "both" ? 35 : 0
    
  const width = left + main.width + 60 + right;

  let center = width / 2
  if (right) center -= right / 2
  if (left) center += left / 2
  
  const d = plate(width,72,.23,'#fff',0)
  
  frame(d,6,'#377E46',4,6)
  put(d,main,center,57,'#377E46','center')
  
  if (left) path(d,'M9 20 L0 10 L9 0 Z','#377E46',10,20,25);
  if (right) path(d,'M0 0 L9 10 L0 20 Z','#377E46',10,d.width - 30,25)

  return d
}


function nzBlade(city: keyof typeof blades, { name, arrow: direction }: Sign) {
  const { height, cap, type, face, blue, tracking, top } = blades[city]
  const [street, suffix] = splitStreet(name)
  // Christchurch CSS 24.3.1 specifies mixed case for major arterials.
  const main = label(city === 'christchurch' ? street : street.toUpperCase(),face,cap,tracking)
  const end = label(suffix === 'La' ? 'Lane' : suffix,face,type)
  const text = main.width + (end.width ? 38+end.width : 0)
  const space = direction ? 155 : 0
  const d = plate(Math.max(640,text+106)+space,height,height/1000,blue,2)
  const x = (d.width-space-text)/2 + (direction === 'left' ? space : 0)
  const baseline = (height+cap)/2 - (city === 'christchurch' ? 10 : 0)
  put(d,main,x,baseline)
  put(d,end,x+main.width+38,top ? baseline-cap+type : baseline)
  if (direction) arrow(d,direction === 'left' ? 38 : d.width-166,height/2,direction === 'right','#fff',4)
  return d
}

export const oceania = {
  melbourne, 'melbourne-old': sign => melbourne(sign,true), maroondah, brisbane, perth, adelaide,
  wellington, auckland,
  christchurch: sign => nzBlade('christchurch',sign),
  'hamilton-nz': sign => nzBlade('hamilton-nz',sign),
  tauranga: sign => nzBlade('tauranga',sign),
} satisfies Record<string, (sign: Sign) => Drawing>
