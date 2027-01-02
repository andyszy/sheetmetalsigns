import { center, drawing, frame, panel, path, plate, polygon, put, rect, type Drawing } from './drawing.js'
import { coverage, label } from './fonts.js'
import { inscription } from './inscription.js'
import type { Sign } from './names.js'

const cream = '#faf8ed', ink = '#232325', white = '#fafbfa'
const text = (value?: string | number) => String(value ?? '').trim().replace(/\s+/g,' ')
const capitals = (value?: string | number) => text(value).toUpperCase()

function enamel(w: number, h: number, metres: number, color: string, radius: number) {
  const d = plate(w,h,metres,color,radius)
  frame(d,1,'#00000038',1,Math.max(0,radius-1))
  frame(d,2,'#ffffff40',.9,Math.max(0,radius-2))
  return d
}

function studs(d: Drawing, inset: number, y = d.height/2) {
  for (const x of [inset,d.width-inset]) {
    rect(d,x-2.4,y-2,4.8,4.8,2.4,'#00000065')
    rect(d,x-2,y-2,4,4,2,'#c2bfb5')
    path(d,'M-1.3 .7L1.3 -.7','#635f57',.65,x,y)
  }
}

function stone(w: number, h: number, metres: number, color: string) {
  const d = drawing(w,h,metres)
  panel(d,color)
  polygon(d,[[0,0],[w,0],[w-4,4],[4,4],[4,h-4],[0,h]],'#ffffff70')
  polygon(d,[[w,0],[w,h],[0,h],[4,h-4],[w-4,h-4],[w-4,4]],'#35281745')
  frame(d,4,'#58412a50',.8)
  // Fixed irregular pores keep the stone identical across canvas and SVG renders.
  let pores = ''
  for (let i = 1; i < w*h/110; i++) {
    const x = 6 + Math.floor((i*137.13) % (w-14))
    const y = 6 + Math.floor((i*i*3.71) % (h-12))
    pores += `M${x} ${y}l${1+i%3} -.4l-1 1.3Z`
  }
  path(d,pores,'#38271320')
  return d
}

function tiles(d: Drawing, size: number) {
  let seams = ''
  for (let x = size; x < d.width; x += size) seams += `M${x} 0V${d.height}`
  for (let y = size; y < d.height; y += size) seams += `M0 ${y}H${d.width}`
  path(d,seams,'#433c3145',1.2)
  path(d,seams,'#ffffff70',.7,.9,.9)
  frame(d,.8,'#312a2059',1.6)
}

function lisbon({ name }: Sign) {
  const blue = '#194989', sky = '#548ac1'
  const main = label(capitals(name),'Cinzel',22,.04)
  const w = Math.max(6,Math.ceil((main.width+94)/48))*48
  const d = drawing(w,144,.42)
  panel(d,'#fffdf2')
  frame(d,4,blue,3)
  frame(d,26,sky,1.5,8)
  frame(d,30,blue,2,6)
  const flower = (x: number, y: number) => {
    path(d,'M0 0Q-7 -5 0 -9Q7 -5 0 0Q5 -7 9 0Q5 7 0 0Q7 5 0 9Q-7 5 0 0Q-5 7 -9 0Q-5 -7 0 0Z',blue,0,x,y)
    rect(d,x-2,y-2,4,4,2,'#edb83c')
  }
  for (const y of [15,129]) {
    for (let x = 24; x < w; x += 48) {
      flower(x,y)
      if (x+48 < w) {
        path(d,'M9 0Q16 -12 24 0Q16 6 9 0M24 0Q32 -6 39 0Q32 12 24 0',sky,0,x,y)
        path(d,'M9 0Q24 -4 39 0',blue,1.2,x,y)
      }
    }
  }
  for (const x of [15,w-15]) {
    for (let y = 36; y <= 108; y += 36) flower(x,y)
    for (const y of [54,90]) path(d,'M0 -9Q10 0 0 9Q-10 0 0 -9',sky,0,x,y)
  }
  center(d,main,83,blue)
  tiles(d,48)
  return d
}

function rome({ name }: Sign) {
  const parts = /^(VIA|VIALE|PIAZZA|PIAZZALE|VICOLO|CORSO|LARGO) (.+)$/.exec(capitals(name))
  const kind = label(parts?.[1] ?? '','Cinzel',16,.1)
  const main = label(parts?.[2] ?? capitals(name),'Cinzel',28,.045)
  const w = Math.max(216,main.width+66,kind.width+60)
  const d = stone(w,112,.4,'#e7d6b8')
  frame(d,10,'#9a8466',1.5)
  frame(d,12,'#ffedd0',1)
  for (let y = 17; y < 108; y += 14) {
    path(d,`M5 ${y}q${w/4} -4 ${w/2} -1t${w/2-10} -2`,'#936d4019',2)
  }
  for (const [run,y] of [[kind,38],[main,parts ? 84 : 71]] as const) {
    center(d,run,y+1.1,'#fff5df',w/2+.7)
    center(d,run,y,'#3e3025')
  }
  return d
}

function venice({ name }: Sign) {
  const main = label(capitals(name),'Stardos Stencil',32,.035)
  const w = Math.max(175,main.width+50)
  const d = drawing(w,72,.26)
  polygon(d,[[1,1],[w*.4,0],[w,1],[w-1,39],[w,71],[w*.7,72],[0,71]],'#fffcf1',true)
  path(d,`M7 7Q${w*.5} 8 ${w-7} 6L${w-6} 65Q${w/2} 64 6 66Z`,'#282624',3.1)
  center(d,main,52,'#25211e')
  return d
}

function florence({ name }: Sign) {
  const main = label(capitals(name),'Cinzel',22,.055)
  const d = stone(Math.max(208,main.width+64),104,.35,'#dedbd2')
  frame(d,10,'#68645b',1)
  const red = '#922a2f'
  path(d,'M0 -11C-8 -3 1 -3 -1 5C-3 -6 -14 -4 -9 4Q-7 -1 -3 4H3Q7 -1 9 4C14 -4 3 -6 1 5C-1 -3 8 -3 0 -11M-4 6H4L0 11Z',red,0,d.width/2,26)
  rect(d,d.width/2-5,30,10,1.6,0,red)
  center(d,main,76,'#35332e')
  return d
}

function bologna({ name }: Sign) {
  const full = text(name)
  const parts = /^(via|viale|piazza|piazzale|vicolo|corso|largo|corte|strada) (.+)$/i.exec(full)
  const kind = label(parts?.[1].toLowerCase() ?? '','Cabin Bold',18,.025)
  const street = label(parts?.[2] ?? full,'DINish Condensed',33,.018)
  const d = plate(Math.max(264,street.width+38),104,.23,'#fff',10)
  frame(d,5,'#19488e',3,7)
  put(d,kind,d.width-23,30,'#111','right')
  center(d,street,kind.width ? 78 : 65,'#111')
  return d
}

// The simplified one-colour arms, traced by eye from a photographed plate, ten units to the millimetre.
function madridArms(d: Drawing, x: number, y: number, field: string) {
  const draw = (data: string, color = white) => path(d,data,color,0,x,y,.1)
  let crown = 'M105 205V122Q100 86 52 82Q58 58 95 62Q104 72 122 78Q124 90 140 96Q142 110 160 112Q166 126 182 134'
  for (const c of [252,389,526]) {
    crown += `Q${c-52} 126 ${c-46} 112Q${c-28} 108 ${c-28} 92Q${c-10} 88 ${c} 58`
      + `Q${c+10} 88 ${c+28} 92Q${c+28} 108 ${c+46} 112Q${c+52} 126 ${c+69} 134`
  }
  draw(crown+'Q612 126 618 112Q636 110 638 96Q654 90 656 78Q674 72 683 62Q720 58 726 82Q678 86 673 122V205Z')
  for (const top of [208,244,280]) rect(d,x+9.6,y+top/10,58.6,3.2,1.6,white)
  draw('M105 308H673V800C673 940 540 985 389 985S105 940 105 800Z')
  // Crown piercings and jewels, then the seven stars of the border.
  for (const c of [150,220,286,354,422,490,558,628]) draw(`M${c-16} 150Q${c} 172 ${c+16} 150Q${c+14} 176 ${c} 176T${c-16} 150Z`,field)
  for (const c of [252,526]) draw(`M${c-52} 246Q${c-34} 260 ${c-52} 274H${c+52}Q${c+34} 260 ${c+52} 246Z M${c-34} 260Q${c} 236 ${c+34} 260Q${c} 284 ${c-34} 260Z`,field)
  for (const c of [165,340,438,613]) draw(`M${c-5} 246H${c+5}V274H${c-5}Z`,field)
  for (const [sx,sy] of [[152,358],[389,358],[626,358],[152,582],[626,582],[152,808],[626,808]]) {
    draw(`M${sx} ${sy-20}L${sx+17} ${sy+10}H${sx-17}Z M${sx} ${sy+20}L${sx-17} ${sy-10}H${sx+17}Z`,field)
  }
  draw('M203 408H575V798H203Z M205 830H573Q530 882 389 882T205 830Z',field)
  // Strawberry tree, and the bear standing against it.
  draw('M389 414C470 414 516 450 516 496S470 578 420 578V770Q420 790 432 800H346Q362 790 362 770V578C300 578 262 542 262 496S308 414 389 414Z')
  draw('M422 594Q424 576 440 580L452 588Q466 578 476 586Q494 588 490 604L486 624Q510 672 514 706Q536 742 528 764Q524 780 536 800H456Q452 744 432 708L416 676Q412 664 426 660L436 650L428 622Q414 612 422 594Z')
}

const madridTypes = /^((?:CALLE|PLAZA|AVENIDA|PASEO|GLORIETA|RONDA|CUESTA|TRAVES[IÍ]A|CAMINO|CARRERA|CARRETERA|COSTANILLA|PASAJE|PASADIZO|CALLEJ[OÓ]N|PLAZUELA|PUERTA|BULEVAR|PARQUE|JARD[IÍ]N(?:ES)?|(?:CAVA|CORREDERA)(?=(?: ALTA| BAJA)? DE))(?: (?:ALTA|BAJA)(?= DE))?(?: (?:DE LAS|DE LOS|DE LA|DEL|DE))?) (.+)$/

// Plates spell the street type out, so everyday abbreviations are expanded.
function madridParts(name: string) {
  const full = capitals(name).normalize('NFC').replace(/^(C\/|AVDA\.?|AVD\.|AV\.|PZA\.?|PL\.|P[º°]\.?) ?(?=\S)/,(_,short: string) =>
    short[0] === 'C' ? 'CALLE ' : short[0] === 'A' ? 'AVENIDA ' : /^P[º°]/.test(short) ? 'PASEO ' : 'PLAZA ')
  const [, kind = '', street = full] = madridTypes.exec(full) ?? []
  return { kind, street }
}

function madrid({ name }: Sign) {
  // City model of 2013: Pantone 2757 C, 250 mm high, 450 to 1200 mm wide in 50 mm steps.
  const blue = '#001e60', edge = 153, margin = 45
  const { kind, street } = madridParts(name)
  const run = (value: string, cap: number) => {
    const face = coverage(value,'Madrid Enamel').missing ? 'Barlow Condensed' : 'Madrid Enamel'
    const full = label(value,face,cap)
    return label(value,face,cap*Math.min(1,(1200-edge-margin)/full.width))
  }
  const top = run(kind,48), main = run(street,70)
  const w = Math.min(1200,Math.max(450,Math.ceil((edge+Math.max(top.width,main.width)+margin)/50)*50))
  const d = plate(w,250,.25,white,3)
  rect(d,6,6,w-12,238,1,blue)
  frame(d,.6,'#00000030',1.2,2.4)
  for (const x of w > 700 ? [17,w/2,w-17] : [17,w-17]) {
    for (const y of [17,233]) {
      rect(d,x-4,y-4,8,8,4,'#b9bec6')
      path(d,'M-2.2 0H2.2M0 -2.2V2.2','#4c525c',1.1,x,y)
    }
  }
  madridArms(d,39,kind ? 44 : 73,blue)
  put(d,top,edge-4,92,white)
  put(d,main,edge-6,kind ? 204 : 160,white)
  return d
}

// Real plaques illustrate their own street. These four invented scenes follow the kinds that recur among them.
const brush = (d: Drawing) => (data: string, color: string, x = 0, y = 0, scale = 1, stroke = 0) => path(d,data,color,stroke,x,y,scale)

function shrubs(d: Drawing, places: [number, number, number][]) {
  const draw = brush(d)
  for (const [x,y,scale] of places) {
    draw('M-16 0Q-20 -6 -13 -8Q-13 -14 -6 -12Q-1 -18 5 -12Q12 -14 13 -7Q20 -5 16 0Z','#7f9862',x,y,scale)
    draw('M-10 -2Q-12 -6 -7 -7M-3 -3Q-5 -9 1 -10M6 -2Q4 -7 10 -7','#46674b',x,y,scale,1.3)
  }
}

// The Puerta de Alcalá beyond an avenue of poplars.
function madridAvenue(d: Drawing) {
  const draw = brush(d)
  draw('M4 112Q40 96 78 104Q120 92 164 103Q204 95 236 110V143Q180 139 120 142T4 142Z','#dcd99a')
  draw('M4 124Q50 108 96 118Q140 128 236 116V143Q180 139 120 142T4 142Z','#b9c283')
  draw('M112 104H128Q134 122 176 141Q120 143 66 141Q106 122 112 104Z','#e3b98a')
  draw('M116 106Q112 124 86 141M124 106Q130 124 152 141','#c48f62',0,0,1,.8)
  // Sepia stonework, five bays: three arches between two square doorways.
  draw('M-38 0V-27H-14V-31H14V-27H38V0Z','#ecc9ae',120,106)
  draw('M-40 -27H-14V-29.5H-40ZM14 -27H40V-29.5H14ZM-15 -31H15V-34H-15ZM-10 -34L0 -40L10 -34Z','#c98f72',120,106)
  draw('M-4 0V-16A4 4 0 0 1 4 -16V0ZM-21 0V-14A4 4 0 0 1 -13 -14V0ZM13 0V-14A4 4 0 0 1 21 -14V0ZM-34 0V-13H-28V0ZM28 0V-13H34V0Z','#94604f',120,106)
  draw('M-38 -23H-14M14 -23H38M-25 0V-27M-9.5 0V-31M9.5 0V-31M25 0V-27M-38 0V-27M38 0V-27','#b07a60',120,106,1,.7)
  draw('M-32 -29.5V-33M-20 -29.5V-33M20 -29.5V-33M32 -29.5V-33M-6 -36V-40M6 -36V-40','#b07a60',120,106,1,1.3)
  // Poplars shrink towards the gate, so the far ones go down first.
  const poplar = 'M0 -100L4 -90L3 -87L8 -78L6 -75L11 -64L8 -61L13 -49L10 -46L14 -35L10 -31L12 -22L6 -18L0 -14L-7 -18L-12 -23L-9 -31L-14 -36L-10 -46L-13 -50L-8 -60L-11 -65L-6 -75L-8 -79L-3 -87L-4 -91Z'
  const shade = 'M0 -100L4 -90L3 -87L8 -78L6 -75L11 -64L8 -61L13 -49L10 -46L14 -35L10 -31L12 -22L6 -18L0 -14L3 -26L0 -36L4 -46L0 -58L3 -70L0 -80L2 -90Z'
  const strokes = 'M-2 -84L-5 -78M-1 -72L-7 -64M-3 -60L-9 -51M-1 -48L-9 -38M-3 -34L-8 -26M5 -70L8 -65M5 -54L10 -47M5 -36L10 -29M3 -24L7 -20'
  for (const [away,foot,scale] of [[50,110,.62],[64,116,.8],[81,124,1],[100,134,1.2]]) {
    for (const x of [120-away,120+away]) {
      draw('M-1.6 -18H1.6L2.4 0H-2.4Z','#a48f78',x,foot,scale)
      draw(poplar,'#8fa777',x,foot,scale)
      draw(shade,'#5f8064',x,foot,scale)
      draw(strokes,'#3f5f4c',x,foot,scale,.9)
      draw('M-9 1Q0 -2 12 1Q2 4 -9 1Z','#8d9c62',x,foot,scale)
    }
  }
  shrubs(d,[[30,142,1],[58,142,.7],[186,142,.75],[212,142,1.05]])
}

function madridTree(d: Drawing) {
  const draw = brush(d)
  draw('M40 142Q76 126 120 128Q168 126 202 142Z','#c9cf8f')
  draw('M66 142Q100 133 140 135T186 142Z','#a9b877')
  draw('M106 138Q116 120 112 102Q102 88 82 82L84 77Q102 80 114 90L110 58L116 57L122 86Q134 72 154 66L156 71Q138 80 129 100Q127 122 138 138Q122 134 106 138Z','#b9783f')
  draw('M124 90Q134 77 148 71M128 98Q124 120 133 136M121 100Q123 118 119 134','#7d4a26',0,0,1,1.3)
  // Leaves and almond blossom spiral out from the crown, so every render matches.
  const spray = (count: number, turn: number, visit: (x: number, y: number, i: number) => void) => {
    for (let i = 1; i <= count; i++) {
      const reach = Math.sqrt(i/count), a = i*2.39996+turn
      visit(Math.round((119+62*reach*Math.cos(a))*10)/10,Math.round((58+42*reach*Math.sin(a))*10)/10,i)
    }
  }
  let dark = '', light = '', petals = '', hearts = ''
  spray(110,0,(x,y,i) => {
    const leaf = `M${x-5} ${y+2}q4-7 10-5q-2 7-10 5z`
    if (i%2) dark += leaf; else light += leaf
  })
  spray(54,1.1,(x,y) => {
    // Five round petals, each an arc between the corners of a pentagon.
    petals += `M${x} ${(y-2.6).toFixed(1)}`+['2.5 1.8','-.9 2.9','-3.1 0','-.9-2.9','2.4-1.8'].map(side => `a1.6 1.6 0 1 1 ${side}`).join('')+'z'
    hearts += `M${x-1.1} ${y}h2.2`
  })
  draw(dark,'#5f8064')
  draw(light,'#9db27f')
  draw(petals,'#f6dcd8')
  draw(petals,'#c98a8a',0,0,1,.35)
  draw(hearts,'#b5535a',0,0,1,2.2)
}

function madridFountain(d: Drawing) {
  const draw = brush(d)
  draw('M4 118Q60 110 120 112T236 118V142H4Z','#ead0a4')
  // Low houses close the square behind the fountain.
  for (const [x,w,h,wall] of [[8,44,46,'#f0cf7c'],[52,34,36,'#efd9cb'],[156,32,38,'#f3e2b4'],[188,44,48,'#e9b79c']] as [number,number,number,string][]) {
    draw(`M${x} 118V${118-h}H${x+w}V118Z`,wall)
    draw(`M${x-3} ${118-h}L${x+4} ${109-h}H${x+w-4}L${x+w+3} ${118-h}Z`,'#c0694a')
    let panes = ''
    for (let i = 0; i < 3; i++) for (let y = 126-h; y < 112; y += 15) panes += `M${x+w*(i+.5)/3-2.6} ${y}h5.2v8h-5.2Z`
    draw(panes,'#5d6f7d')
  }
  draw('M46 142Q48 124 120 124T194 142Z','#d5b483')
  draw('M66 122H174L168 138H72Z','#c9cbc6')
  draw('M140 122H174L168 138H146Z','#a5aaa8')
  draw('M62 117H178V123H62Z','#e2e3dd')
  draw('M72 118H168V120H72Z','#6f9dbb')
  draw('M112 118L115 92H125L128 118Z','#c9cbc6')
  draw('M90 84H150Q144 96 120 96T90 84Z','#d8dad5')
  draw('M124 95Q143 95 150 84H138Q134 92 124 95Z','#a5aaa8')
  draw('M116 84L118 62H122L124 84Z','#c9cbc6')
  draw('M104 58H136Q132 66 120 66T104 58Z','#d8dad5')
  draw('M120 34Q127 44 124 50L126 58H114L116 50Q113 44 120 34Z','#c9cbc6')
  draw('M106 59Q98 62 96 84M134 59Q142 62 144 84M92 85Q80 90 78 117M148 85Q160 90 162 117M100 88Q92 94 91 117M140 88Q148 94 149 117','#7fb0cf',0,0,1,1.6)
  draw('M66 122H174M72 138H168','#7c817f',0,0,1,.7)
  shrubs(d,[[26,142,1],[214,142,1]])
}

function madridBalconies(d: Drawing) {
  const draw = brush(d)
  // One vanishing point: size 1 is the near edge of the tile, 0 is the horizon.
  const at = (side: number, size: number, up: number) => `${(120+side*116*size).toFixed(1)} ${(100-up*size).toFixed(1)}`
  const quad = (side: number, near: number, far: number, low: number, high: number) =>
    `M${at(side,near,low)}L${at(side,far,low)}L${at(side,far,high)}L${at(side,near,high)}Z`
  draw('M4 142L108 104H132L236 142Z','#e6cfa6')
  draw('M4 142L108 104H111L44 142ZM236 142L132 104H129L196 142Z','#c9bfae')
  draw('M108 105V70H132V105Z','#efd9cb')
  draw('M112 70V52H128V70ZM110 52L120 36L130 52Z','#c0694a')
  draw('M116 66V60A4 4 0 0 1 124 60V66ZM115 105V90A5 5 0 0 1 125 90V105Z','#7a4a3c')
  draw('M120 37V29M117 32H123','#7a4a3c',0,0,1,1)
  const walls = [['#f0cf7c','#e9b79c','#f3e2b4'],['#e6a98a','#f3e2b4','#e8c36a']]
  for (const [i,side] of [-1,1].entries()) {
    for (const [j,[near,far,high]] of [[1,.6,86],[.6,.32,98],[.32,.105,92]].entries()) {
      draw(quad(side,near,far,-42,high),walls[i][j])
      draw(quad(side,near,far,high-1,high+5),'#b3583d')
      draw(quad(side,near,far,-42,-31),'#b9a48c')
      let panes = '', rails = ''
      for (const bay of [.08,.4,.72]) {
        const a = near+(far-near)*bay, b = near+(far-near)*(bay+.2)
        for (const up of [2,30,58]) {
          panes += quad(side,a,b,up,up+19)
          rails += `M${at(side,a+.012,up)}L${at(side,b-.012,up)}M${at(side,a+.012,up+7)}L${at(side,b-.012,up+7)}`
        }
        panes += quad(side,a,b,-38,-8)
      }
      draw(panes,'#596a63')
      draw(rails,'#2c3338',0,0,1,near > .5 ? 1.1 : .6)
    }
  }
}

// Only the whole name counts: Rosa Luxemburgo is no rose, nor Loreto Prado a meadow.
const madridTrees = /^(ALMENDROS?|OLMOS?|OLIVOS?|OLIVAR|GRANADOS?|ESPINOS?|ACACIAS?|CASTAÑOS?|NARANJOS?|LIM[OÓ]N|LIMONEROS?|HIGUERAS?|NOGAL(ES)?|PINOS?|ROBLES?|ENCINAS?|MADROÑOS?|[AÁ]RBOL(ES)?|PRIMAVERA|FLOR(ES)?|ROSAS?)( ALTA| BAJA)?$/
function madridScene(kind: string, street: string) {
  if (madridTrees.test(street)) return madridTree
  if (/^(PASEO|AVENIDA|RONDA|CAMINO|CARRETERA|PARQUE|JARD)/.test(kind) || /^(ALAMEDA|HUERTAS?|JARDINES|PRADO)$/.test(street)) return madridAvenue
  if (/^(PLAZA|PLAZUELA|GLORIETA|PUERTA)/.test(kind) || /^(FUENTES?|CAÑOS)( |$)/.test(street)) return madridFountain
  return madridBalconies
}

// Ceramic plaques remain in the historic centre: nine white tiles, a scene and brushed capitals.
function madridTiles({ name }: Sign) {
  const blue = '#1b2440', room = 218
  const d = drawing(240,240,.6)
  panel(d,'#fbf8f1')
  const run = (value: string, cap: number) => label(value,coverage(value,'Madrid Tile').missing ? 'Libre Baskerville' : 'Madrid Tile',cap)
  const { kind, street } = madridParts(name)
  // Long names take two rows, broken at the space nearest the middle.
  const single = kind ? 38 : 46, spaces = [...street.matchAll(/ /g)].map(m => m.index)
  const rows = [street]
  if (spaces.length && run(street,single).width > room*1.6) {
    const middle = spaces.reduce((a,b) => Math.abs(b-street.length/2) < Math.abs(a-street.length/2) ? b : a)
    rows.splice(0,1,street.slice(0,middle),street.slice(middle+1))
  }
  const two = rows.length > 1, top = d.items.length
  madridScene(kind,street)(d)
  // Two rows stay larger than the street type, so the scene gives up the space.
  if (kind && two) for (const item of d.items.slice(top)) if (item.kind === 'path') {
    item.x = 120+(item.x-120)*.86
    item.y = 4+(item.y-4)*.86
    item.scale *= .86
  }
  if (kind) {
    // The article is smaller than the street type and shares its baseline.
    const [, type, article = ''] = /^(.+?)(?: (DE.*))?$/.exec(kind)!, gap = article ? 7 : 0
    const [cap, small, baseline] = two ? [24,18,156] : [29,21,180]
    const fit = Math.min(1,(room-gap)/(run(type,cap).width+run(article,small).width))
    const first = run(type,cap*fit), second = run(article,small*fit)
    const x = (240-first.width-gap-second.width)/2
    put(d,first,x,baseline,blue)
    put(d,second,x+first.width+gap,baseline,blue)
  }
  const cap = two ? 28 : single
  const fit = Math.min(1,room/Math.max(...rows.map(row => run(row,cap).width)))
  const baselines = two ? kind ? [193,230] : [188,226] : [kind ? 228 : 210]
  rows.forEach((row,i) => center(d,run(row,cap*fit),baselines[i],blue))
  tiles(d,80)
  return d
}

function barcelona({ name }: Sign) {
  const d = stone(300,174,.4,'#f1efed')
  studs(d,20,17)
  studs(d,20,157)
  // Quartered shield and crown sit beside the street type, not the name.
  const red = '#b7372e'
  path(d,'M32 42H76V78L54 89L32 78Z','#fff9eb')
  path(d,'M54 42H76V62H54ZM32 62H54V88L32 78Z','#e6ae52')
  path(d,'M43 42V62M32 52H54M65 62V83M54 72H76',red,4)
  for (let i = 0; i < 4; i++) {
    rect(d,56+5*i,42,2.5,20,0,red)
    rect(d,34+5*i,62,2.5,16+2.5*i,0,red)
  }
  path(d,'M32 42H76V78L54 89L32 78ZM54 42V89M32 62H76',ink,1.3)
  path(d,'M35 28L45 34L54 25L63 34L73 28L69 39H39Z','#57544d')
  const title = capitals(name)
  const parts = title.match(/^(PLAÇA|CARRER|AVINGUDA|PASSEIG|RAMBLA|RONDA|VIA|TRAVESSERA) (?:(DE LA |DE LES |DELS |DEL |DE |D['’]))?(.+)$/)
  if (parts) {
    inscription(d,parts[1],parts[2] ? 51 : 68,20,135)
    if (parts[2]) inscription(d,parts[2].trim(),89,18,135)
  }
  inscription(d,parts?.[3] ?? title,137,25,250)
  return d
}

function amsterdam({ name }: Sign) {
  const main = label(capitals(name),'Archivo Narrow',32,.025)
  const d = enamel(Math.max(195,main.width+58),74,.22,'#163d89',9)
  frame(d,5,white,2.4,5)
  studs(d,14)
  center(d,main,53)
  return d
}

function vienna({ name, district }: Sign) {
  const number = label(text(district).replace(/^(\d+)$/,'$1.'),'Roboto Slab',25)
  const main = label(text(name),'Roboto Slab',27,.005)
  const extra = number.width ? number.width+15 : 0
  const d = enamel(Math.max(253,main.width+extra+46),76,.27,'#182f62',4)
  frame(d,5,cream,1.8,1)
  const x = (d.width-main.width-extra)/2
  put(d,number,x,51,cream)
  put(d,main,x+extra,51,cream)
  return d
}

function prague({ name, district }: Sign) {
  const main = label(capitals(name),'Archivo Narrow',30,.04)
  const area = label(capitals(district),'Barlow Condensed',15,.08)
  const d = enamel(Math.max(211,main.width+56,area.width+50),area.width ? 103 : 76,.32,'#b21e2b',9)
  frame(d,5,cream,2.3,5)
  frame(d,9,cream,.9,2)
  center(d,main,area.width ? 54 : 53,cream)
  center(d,area,84,cream)
  return d
}

function budapest({ name, district }: Sign) {
  const area = label(capitals(district),'Overpass',14,.07)
  const main = label(text(name),'Archivo Narrow',25,.025)
  const w = Math.max(188,main.width+52,area.width+42)
  const d = enamel(w,area.width ? 99 : 72,.3,'#fbfaf2',3)
  frame(d,5,ink,2.5)
  if (area.width) {
    center(d,area,28,ink)
    rect(d,5,36,w-10,1.7,0,ink)
  }
  center(d,main,area.width ? 77 : 47,ink)
  return d
}

function copenhagen({ name }: Sign) {
  const main = label(text(name),'Overpass',27,.012)
  const d = enamel(Math.max(155,main.width+44),60,.16,'#183751',2)
  frame(d,4,white,1)
  center(d,main,42)
  return d
}

function stockholm({ name, block }: Sign) {
  const main = label(text(name),'Barlow Condensed',27)
  const range = label(text(block),'Barlow Condensed',16)
  const w = Math.max(155,main.width+36,range.width+36)
  const d = enamel(w,range.width ? 86 : 58,.2,white,3)
  frame(d,3,ink,1.5,1)
  center(d,main,41,ink)
  if (range.width) {
    rect(d,3,51,w-6,2,0,ink)
    center(d,range,75,ink)
  }
  return d
}

function helsinki({ name, name2 }: Sign) {
  const main = label(text(name),'Arimo Bold',25,-.01)
  const other = label(text(name2),'Arimo Bold',25,-.01)
  const d = enamel(Math.max(173,main.width+34,other.width+34),other.width ? 84 : 52,.23,white,2)
  center(d,main,38,'#20243a')
  center(d,other,70,'#20243a')
  return d
}

// The old centre keeps one narrow enamel strip per language.
function helsinkiOld({ name, name2 }: Sign) {
  const rows = [name,name2].map(value => label(text(value).toLocaleUpperCase('fi'),'Helsinki Enamel',29))
    .filter(run => run.width)
  const w = Math.max(200,...rows.map(run => run.width+30))
  const d = drawing(w,rows.length*46,.13*rows.length)
  rows.forEach((run,i) => {
    const y = i*46
    panel(d,'#f3f2ea',2,{ x:0,y,width:w,height:46 })
    rect(d,1,y+1,w-2,44,1.5,'#00000040',1)
    for (const x of [6,w-6]) {
      rect(d,x-4,y+19,8,8,4,'#aaa597')
      rect(d,x-3,y+20,6,6,3,'#373532')
      path(d,'M-1.7 -.8L1.7 .8','#908c80',.7,x,y+23)
    }
    center(d,run,y+38,'#1c1c24')
  })
  return d
}

function brussels({ name, name2 }: Sign) {
  const main = label(capitals(name),'Barlow Condensed',24,.04)
  const other = label(capitals(name2),'Barlow Condensed',24,.04)
  const w = Math.max(214,main.width+55,other.width+55)
  const d = enamel(w,other.width ? 111 : 72,.36,'#173f73',8)
  frame(d,6,white,2,4)
  center(d,main,other.width ? 45 : 48)
  if (other.width) {
    rect(d,w*.3,55,w*.4,1,0,white)
    center(d,other,90)
  }
  return d
}

function dublin({ name, name2 }: Sign) {
  const english = text(name2)
  const main = label(capitals(english || name),'Archivo Narrow',27,.03)
  const irish = label(english ? capitals(name) : '','Archivo Narrow',27,.03)
  const d = enamel(Math.max(204,main.width+56,irish.width+56),irish.width ? 100 : 68,.227,'#007cb0',6)
  frame(d,5,white,2.5,3)
  studs(d,13)
  center(d,irish,43)
  center(d,main,irish.width ? 85 : 47)
  return d
}

function edinburgh({ name }: Sign) {
  const main = label(capitals(name),'Archivo Narrow',24,.06)
  const w = Math.max(172,main.width+56)
  const d = stone(w,72,.24,'#d0c1a7')
  rect(d,7,7,w-14,58,1,'#282c2c')
  frame(d,11,'#e3daca',1)
  center(d,main,47,'#eee6d7')
  return d
}

function liverpool({ name, district }: Sign) {
  const main = label(capitals(name),'Archivo Narrow',34,.025)
  const postcode = label(capitals(district),'Overpass',21)
  const extra = postcode.width ? postcode.width+24 : 0
  const w = Math.max(173,main.width+48)+extra
  const d = enamel(w,75,.2,'#f7f7f0',5)
  frame(d,4,ink,2.6,2)
  center(d,main,54,ink,(w-extra)/2)
  put(d,postcode,w-19,54,'#bb182c','right')
  return d
}

function athens({ name, name2 }: Sign) {
  const main = text(name).toLocaleUpperCase('el').replace(/^ΟΔΟΣ /,'')
  const other = capitals(name2)
  const d = plate(300,150,.3,'#25528c',2)
  path(d,'M25 9H275Q278 22 290 22V128Q278 128 275 141H25Q22 128 10 128V22Q22 22 25 9Z',white,2.5)
  studs(d,6,6)
  studs(d,6,144)
  inscription(d,'ΟΔΟΣ',other ? 42 : 56,22,248,white,true)
  inscription(d,main,other ? 82 : 106,27,250,white,true)
  if (other) {
    rect(d,75,90,150,2,0,white)
    inscription(d,other,123,23,250,white,true)
  }
  return d
}


function zurich({ name }: Sign) {
  const main = label(text(name),'Overpass',29)
  const d = enamel(Math.max(150,main.width+40),64,.18,'#0055a4',5)
  frame(d,3.5,white,2.5,2.5)
  center(d,main,45)
  return d
}

export function polishStreet({ name, range }: Sign) {
  const full = text(name).replace(/^al\.? Jerozolimskie$/i,'Aleje Jerozolimskie')
  const parts = /^(ulica|ul\.?|aleja|al\.?|plac|pl\.?|rondo|skwer|bulwar|most|park|osiedle) (.+)$/i.exec(full)
  // Plural Aleje belongs to the name on the blade, unlike the singular type aleja.
  const prefix = parts?.[1] ?? (/^(aleje|bulwary|wały) /i.test(full) ? '' : 'ulica')
  const kind = prefix.replace(/^ul\.?$/i,'ulica').replace(/^al\.?$/i,'aleja').replace(/^pl\.?$/i,'plac')
  const numbers = [text(range?.from),text(range?.to)].filter(Boolean)
  return { kind, street: parts?.[2] ?? full, numbers }
}

// ZDM Warszawa, MSI §6 (1997): Humanist 777 Roman Condensed. Commercial, so a local face only.
const humanist = '"Humnst777 Cn BT", "Frutiger LT 57 Cn"'

function warsaw(sign: Sign) {
  const { kind, street, numbers } = polishStreet(sign)
  const face = 'Encode Sans Condensed'
  const type = label(kind,face,40)
  const range = label(numbers.join('-'),face,40)
  const main = label(street,face,97)
  const area = label(text(sign.district),face,40)
  const runs = [type,range,main,area]
  // Older cuts lack Polish letters, and a blade must not mix two faces.
  if (!runs.some(run => /[^\x00-\xff]/.test(run.value))) {
    for (const run of runs) run.family = `${humanist}, ${run.family}`
  }
  // 280 mm blades, 45 mm end margins, four stock lengths.
  const needed = Math.max(main.width,area.width,type.width+range.width+40)+90
  const w = [550,800,1050,1350].find(width => width >= needed) ?? needed
  const d = plate(w,280,.28,'#1352ac',0)
  rect(d,0,215,w,65,0,'#da2925')
  put(d,type,45,54)
  put(d,range,w-45,54,white,'right')
  center(d,main,175)
  center(d,area,264)
  return d
}

function szczecin(sign: Sign) {
  const { kind, street, numbers } = polishStreet(sign)
  const type = label(kind,'Cabin',36)
  const range = label(numbers.join(' - '),'Cabin',36)
  const main = label(street,'Cabin',94)
  const area = label(text(sign.district),'Cabin',40)
  const w = Math.max(980,main.width+100,area.width+70,type.width+70,range.width*2+100)
  const d = plate(w,420,.42,white,0)
  const blue = '#159ed3', green = '#18856d'
  // The two overlapping waves form the top of Szczecin's SIM street panels.
  const cross = w*.39, end = w-8
  path(d,`M8 84Q${w*.16} 43 ${cross} 62Q${w*.65} 27 ${end} 38V332H8Z`,green)
  path(d,`M8 84Q${w*.16} 43 ${cross} 62Q${w*.16} 90 8 181Z`,blue)
  path(d,`M${cross} 62Q${w*.65} 27 ${end} 38V121Q${w*.69} 107 ${cross} 62Z`,'#90c961')
  rect(d,8,339,w-16,73,0,blue)
  center(d,type,165)
  put(d,range,w-40,97,white,'right')
  center(d,main,287)
  center(d,area,394)
  return d
}

// Moscow's rectangular address plates pair a street panel with a separate number.
function moscow({ name, name2, block }: Sign) {
  const street = capitals(name)
  const kinds = 'УЛИЦА|ПЕРЕУЛОК|ПРОСПЕКТ|ПЛОЩАДЬ|БУЛЬВАР|НАБЕРЕЖНАЯ|ШОССЕ|ПРОЕЗД|ТУПИК|АЛЛЕЯ'
  const prefix = new RegExp(`^(${kinds}) (.+)$`).exec(street)
  const suffix = new RegExp(`^(.+) (${kinds})$`).exec(street)
  const main = label(prefix?.[2] ?? suffix?.[1] ?? street,'Overpass',40,.025)
  const type = label(prefix?.[1] ?? suffix?.[2] ?? '','Overpass',17,.115)
  const latin = label(text(name2),'Overpass',15)
  const number = label(capitals(block),'Overpass',58)
  const w = Math.max(320,main.width+48,type.width+48,latin.width+48)
  const end = number.width ? Math.max(130,number.width+40) : 0
  const d = drawing(w+(end ? end+34 : 0),130,.3)
  const section = (x: number, width: number) => {
    panel(d,'#0b4376',6,{x,y:0,width,height:130})
    rect(d,x+9,9,width-18,112,3,white,2)
  }
  section(0,w)
  const baseline = 85+(latin.width ? 13 : 0)-(type.width ? 15 : 0)
  center(d,latin,baseline-53,white,w/2)
  center(d,main,baseline,white,w/2)
  center(d,type,baseline+29,white,w/2)
  if (end) {
    section(w+34,end)
    center(d,number,94,white,w+34+end/2)
  }
  return d
}

export const europe = {
  lisbon, rome, venice, florence, bologna, madrid, 'madrid-tiles': madridTiles, barcelona, amsterdam, vienna, prague, budapest,
  copenhagen, stockholm, helsinki, 'helsinki-old': helsinkiOld, brussels, dublin, edinburgh, liverpool, athens, zurich,
  warsaw, szczecin, moscow,
}
