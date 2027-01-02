import { center, frame, path, plate, rect, type Drawing } from './drawing.js'
import { label, type TextRun } from './fonts.js'
import type { Sign } from './names.js'

function names(sign: Sign) {
  const a = sign.name.trim(), b = sign.name2?.trim() ?? ''
  const arabic = /\p{Script=Arabic}/u
  return !arabic.test(a) && arabic.test(b) ? [b,a] : [a,b]
}

// Center joined lettering by its ink, allowing for dots and vowel marks on either side of the baseline.
function line(d: Drawing, run: TextRun, x: number, y: number, height: number, color = '#fff') {
  run.scale = Math.min(1,height/(run.ascent+run.descent))
  center(d,run,y+(run.ascent-run.descent)*run.scale/2,color,x)
}

function karachi(sign: Sign) {
  const [name,english] = names(sign)
  const main = label(name,'Overpass',english ? 25 : 31)
  const sub = label(english.toUpperCase(),'Archivo Narrow',21)
  const w = Math.max(290,main.width+112,sub.width+112)
  const green = '#074632', ivory = '#f6f5ed'
  const d = plate(w,108,.36,ivory,3)
  frame(d,4,'#a6ada6',2,1)
  frame(d,8,'#d2d5cf',1)
  rect(d,15,15,62,78,1,green)
  path(d,'M-6 -21 A22 22 0 1 0 21 6 A19 19 0 0 1 -6 -21Z',ivory,0,46,54)
  path(d,'M9 -17L11 -11L18 -11L12 -7L14 -1L9 -5L4 -1L6 -7L0 -11L7 -11Z',ivory,0,46,54)
  const x = w/2+31
  line(d,main,x,english ? 37 : 54,english ? 46 : 78,'#19211e')
  line(d,sub,x,78,30,'#19211e')
  return d
}

function lahore(sign: Sign) {
  const [name,english] = names(sign)
  const main = label(name,'Overpass',english ? 26 : 32)
  const sub = label(english,'Overpass',24)
  const edge = sign.arrow ? 66 : 0
  const w = Math.max(238,main.width+50,sub.width+50)+edge
  const d = plate(w,112,.4,'#165699',6)
  frame(d,5,'#fff',3,3)
  const left = sign.arrow === 'left'
  if (sign.arrow) {
    const x = left ? 45 : w-45
    path(d,left ? 'M-24 0L-4 -19V-6H24V6H-4V19Z' : 'M24 0L4 -19V-6H-24V6H4V19Z','#fff',0,x,56)
  }
  const x = (w+(left ? edge : -edge))/2
  line(d,main,x,english ? 36 : 56,english ? 48 : 84)
  line(d,sub,x,82,34)
  return d
}

function cairo(sign: Sign) {
  const [name,english] = names(sign)
  const main = label(english ? name : name.toUpperCase(),'Barlow Condensed',english ? 36 : 40)
  const sub = label(english.toUpperCase(),'Barlow Condensed',28)
  const w = Math.max(228,main.width+32,sub.width+70)
  const ink = '#222952', cream = '#fff7df'
  const d = plate(w,english ? 148 : 106,.32,ink,4)
  frame(d,3,cream,3,3)
  line(d,main,w/2,english ? 47 : 53,78,cream)
  if (english) {
    rect(d,15,92,w-30,2,0,cream)
    // Original eight-point rosette in the roundel beside the Latin inscription.
    rect(d,10,100,38,38,19,cream,2)
    path(d,'M0 -16L5 -11L11 -11L11 -5L16 0L11 5L11 11L5 11L0 16L-5 11L-11 11L-11 5L-16 0L-11 -5L-11 -11L-5 -11Z',cream,0,29,119)
    rect(d,22,112,14,14,7,ink)
    rect(d,26,116,6,6,3,cream)
    line(d,sub,w/2+20,119,40,cream)
  }
  return d
}

function tehran(sign: Sign) {
  const [name,roman] = names(sign)
  const main = label(name,'Barlow',30)
  const sub = label(roman,'Barlow Condensed',19)
  const d = plate(Math.max(258,main.width+36,sub.width+36),106,.35,'#173888',8)
  frame(d,4,'#fff',2,5)
  line(d,main,d.width/2,roman ? 34 : 53,roman ? 46 : 78)
  if (roman) {
    rect(d,16,61,d.width-32,1,0,'#fff')
    line(d,sub,d.width/2,81,28)
  }
  return d
}

function alexandria(sign: Sign) {
  const [name,french] = names(sign)
  const main = label(name,'Tinos',31)
  const sub = label(french.toUpperCase(),'Tinos',23,.025)
  const d = plate(Math.max(244,main.width+58,sub.width+58),126,.32,'#162e5a',4)
  const enamel = '#fff9e9'
  frame(d,6,enamel,2)
  frame(d,10,enamel,1)
  for (const x of [19,d.width-19]) rect(d,x-3,60,6,6,3,enamel)
  line(d,main,d.width/2,french ? 43 : 63,french ? 53 : 88,enamel)
  line(d,sub,d.width/2,89,36,enamel)
  return d
}

function riyadh(sign: Sign) {
  const [name,english] = names(sign)
  const main = label(name,'Overpass',34)
  const sub = label(english,'Overpass',17)
  const d = plate(Math.max(304,main.width+48,sub.width+48),114,.4,'#00634f',3)
  frame(d,5,'#fff',3,1)
  line(d,main,d.width/2,english ? 39 : 57,english ? 54 : 84)
  line(d,sub,d.width/2,86,27)
  return d
}

function khartoum(sign: Sign) {
  const [name,english] = names(sign)
  const main = /\p{Script=Arabic}/u.test(name) ? label(name,'Noto Naskh Arabic',33) : label(name,'Overpass',29,0,true)
  const sub = label(english,'Oswald Bold',22,-.032)
  const d = plate(Math.max(220,main.width+38,sub.width+38),138,.36,'#34466a',1)
  frame(d,2,'#c3c1ae',3)
  line(d,main,d.width/2,english ? 45 : 69,58,'#fff8de')
  center(d,sub,113,'#fff8de')
  return d
}

function amman(sign: Sign) {
  const [name,english] = names(sign)
  const main = label(name,'Overpass',14,0,true)
  const sub = label(english.toUpperCase(),'Roboto Slab Black',8,-.01)
  const region = label(String(sign.district ?? '').trim(),'Overpass',11,0,true)
  const area = label(sign.name3?.trim() ?? '','Overpass',17,0,true)
  const arrow = sign.arrow === 'left' || sign.arrow === 'right'
  const side = region.width || area.width || arrow ? Math.max(155,region.width+30,area.width+30) : 0
  const w = Math.max(270,main.width+30,sub.width+30)
  const d = plate(w+side,154,.38,'#101d32',1)
  const ink = '#f1f1e9'
  frame(d,8,ink,1)
  if (side) {
    rect(d,side,8,1,138,0,ink)
    for (const y of [54,100]) rect(d,8,y,side-8,1,0,ink)
    line(d,region,side/2+4,31,32,ink)
    line(d,area,side/2+4,77,34,ink)
    if (arrow) path(d,sign.arrow === 'left' ? 'M52 -8H-24V-17L-52 0L-24 17V8H52Z'
      : 'M-52 -8H24V-17L52 0L24 17V8H-52Z',ink,0,side/2+4,123)
  }
  if (english) rect(d,side || 8,82,w-(side ? 8 : 16),6,0,ink)
  line(d,main,side+w/2,english ? 45 : 77,53,ink)
  line(d,sub,side+w/2,117,32,ink)
  return d
}

export const urduArabic = { karachi, lahore, cairo, tehran, alexandria, riyadh, khartoum, amman }
