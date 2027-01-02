import { center, drawing, frame, panel, path, plate, polygon, rect } from './drawing.js'
import { label } from './fonts.js'
import type { Sign } from './names.js'

function hoChiMinhCity({ name, name2 }: Sign) {
  const heading = label(name2?.trim().toUpperCase() ?? '','Barlow',15,0,true)
  const street = label(name.trim().toUpperCase(),'Barlow',26,0,true)
  const h = Math.max(112,street.ascent+street.descent+40+(heading.width ? heading.ascent+heading.descent+8 : 0))
  const d = plate(Math.max(210,street.width+46,heading.width+46),h,.4,'#123c91',2)
  frame(d,9,'#fff',1.5,8)
  const top = heading.width ? 20+heading.ascent+heading.descent+8 : 20
  center(d,heading,20+heading.ascent)
  center(d,street,(top+h-20+street.ascent-street.descent)/2)
  return d
}

function surabaya({ name, name2 }: Sign) {
  const street = label(name.trim().toUpperCase(),'Teko Regular',30,.035)
  const former = label(name2?.trim().toUpperCase() ?? '','Teko Regular',11,.055)
  const ink = '#494447'
  const w = Math.max(330,street.width+60,former.width+60)
  const d = plate(w,86,.32,ink,1)
  const edge = (inset: number, r: number) =>
    `M${inset+r} ${inset} H${w-inset-r} a${r} ${r} 0 0 0 ${r} ${r}
     V${86-inset-r} a${r} ${r} 0 0 0 ${-r} ${r}
     H${inset+r} a${r} ${r} 0 0 0 ${-r} ${-r}
     V${inset+r} a${r} ${r} 0 0 0 ${r} ${-r}Z`
  path(d,edge(6,9),'#fffaf2')
  path(d,edge(9,12),ink,1.2)
  for (const x of [14,w-14]) for (const y of [14,72]) rect(d,x-1.5,y-1.5,3,3,1.5,ink)
  center(d,street,former.width ? 55 : 58,ink)
  center(d,former,72,ink)
  return d
}

function bandung({ name, name2 }: Sign) {
  const street = label(name.trim().toUpperCase(),'DINish',29,.03)
  const sundanese = label(name2?.trim() ?? '','Noto Sans Sundanese',20)
  const h = sundanese.width ? 67+sundanese.ascent+sundanese.descent+14 : 78
  const d = plate(Math.max(236,street.width+40,sundanese.width+40),h,.34,'#085437',6)
  frame(d,4,'#fff',2,3)
  center(d,street,sundanese.width ? 46 : 53)
  center(d,sundanese,62+sundanese.ascent)
  return d
}

function kualaLumpur({ name, name2, block }: Sign) {
  const current = label(name.trim().toUpperCase(),'Barlow Condensed',32,.018)
  const postcode = String(block ?? '').trim()
  const post = label(postcode && `POSKOD ${postcode} KUALA LUMPUR`,'Barlow Condensed',11,.05)
  const former = label(name2?.trim().toUpperCase() ?? '','Barlow Condensed',16,.025)
  const width = Math.max(240,current.width+52,former.width+36)
  const d = drawing(width,80,.3,0,former.width ? 44 : 0)
  panel(d,'#14469a',17)
  rect(d,3.5,3.5,width-7,73,14,'#fff',1.6)
  center(d,current,post.width ? 47 : 56)
  center(d,post,67,'#f0753a')
  if (former.width) {
    const w = Math.max(width*.45,former.width+34)
    panel(d,'#fff',3,{ x:(width-w)/2, y:86, width:w, height:38 })
    center(d,former,113,'#182235')
  }
  return d
}

function luanda({ name }: Sign) {
  const street = label(name.trim().toUpperCase(),'Tinos',27,.035)
  const d = plate(Math.max(240,street.width+58),92,.3,'#282c2e',1)
  const brass = '#efcd83'
  frame(d,7,brass,1.5)
  for (const x of [15,d.width-15]) for (const y of [15,77]) rect(d,x-2,y-2,4,4,2,brass)
  center(d,street,60,brass)
  return d
}

function bogota({ name, name2 }: Sign) {
  const road = label(name.trim().toUpperCase(),'Barlow Condensed',38)
  const common = label(name2?.trim().toUpperCase() ?? '','Barlow Condensed',16)
  const d = plate(Math.max(186,road.width+34,common.width+34),common.width ? 102 : 74,.23,'#254f44',5)
  frame(d,4,'#fff',2,3)
  center(d,road,56)
  center(d,common,85)
  return d
}

function lima({ name }: Sign) {
  const street = label(name.trim().toUpperCase(),'Libre Baskerville',24,.03)
  const d = plate(Math.max(212,street.width+44),84,.25,'#f4c343',2)
  const ink = '#29231e'
  frame(d,5,ink,2)
  frame(d,9,ink,1)
  center(d,street,54,ink)
  return d
}

function lagos({ name }: Sign) {
  const street = label(name.trim().toUpperCase(),'Roboto',35,-.025)
  const yellow = '#ffec22'
  const d = plate(Math.max(218,street.width+22),66,.2,yellow,0)
  rect(d,0,7,d.width,52,0,'#854533')
  center(d,street,50.5,yellow)
  return d
}

function darEsSalaam({ name }: Sign) {
  const street = label(name.trim().toUpperCase(),'Barlow Condensed',41,-.018)
  const d = plate(Math.max(204,street.width+42),62,.16,'#eca62c',2)
  const ink = '#201d1b'
  rect(d,4,4,d.width-20,54,6,ink,1.5)
  center(d,street,51.5,ink,d.width/2-6)
  return d
}

function nairobi({ name }: Sign) {
  const street = label(name.trim().toUpperCase(),'Barlow Condensed',26,.04)
  const w = Math.max(280,street.width+58), x = w/2
  const d = drawing(w,46,.15,20)
  polygon(d,[[0,20],[x-12,20],[x-12,0],[x+12,0],[x+12,20],[w,20],[w,66],[0,66]],'#fff9ed',true)
  center(d,street,59,'#283f68')
  return d
}

function abidjan({ name }: Sign) {
  const street = label(name.trim().toUpperCase(),'Arimo Bold',22,.025)
  const d = plate(Math.max(200,street.width+60),85,.3,'#223f73',0)
  frame(d,4,'#efe3c5',1.5)
  center(d,street,54,'#efe3c5')
  return d
}

function accra({ name }: Sign) {
  const street = label(name.trim(),'Arimo Bold',30)
  const d = plate(400,100,.25,'#fff',0)
  street.scale = Math.min(1,372/street.width)
  center(d,street,50+15*street.scale,'#111')
  for (const x of [6,200,394]) for (const y of [6,94]) rect(d,x-2,y-2,4,4,2,'#888')
  return d
}

function addisAbaba({ name, name2 }: Sign) {
  const local = label(name.trim(),'Overpass',24,0,true)
  const latin = label(name2?.trim() ?? '','Archivo Narrow',23,.02)
  const h = local.ascent+local.descent+30+(latin.width ? 34 : 0)
  const d = plate(Math.max(252,local.width+34,latin.width+34),h,.3,'#fafafa',0)
  frame(d,2,'#90a8c4',4)
  center(d,local,15+local.ascent,'#16171b')
  center(d,latin,h-15,'#183d76')
  return d
}

export const cityPlates = {
  'ho-chi-minh-city': hoChiMinhCity, bandung, surabaya, 'kuala-lumpur': kualaLumpur, luanda, bogota, lima,
  lagos, 'dar-es-salaam': darEsSalaam, nairobi, abidjan, accra, 'addis-ababa': addisAbaba,
}
