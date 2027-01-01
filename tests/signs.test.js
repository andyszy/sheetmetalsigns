import { describe, expect, it } from 'vitest'
import { examples } from '../demo/signs.js'
import { abbreviate, fontsFor, measure, styleFor, toSVG } from '../src/index.ts'
import { historicLA, losAngeles, sanFrancisco } from '../src/america.ts'
import { generic, hongKong, korea, tokyo } from '../src/world.ts'
import { gothic } from '../src/gothic.ts'

describe('local naming', () => {
  it('resolves local spellings to the same plate as their maker examples', () => {
    for (const [city,country,slug] of [
      ['Sài Gòn','VN','ho-chi-minh-city'], ['深圳市','CN','shenzhen'], ['Èkó','NG','lagos'],
      ['Luanda','AO','luanda'], ['Léopoldville','CD','kinshasa'], ['Bogotá D.C.','CO','bogota'],
      ['Lima','PE','lima'], ['हाजीपुर','IN','hajipur'], ['تهران','IR','tehran'],
      ['Bandoeng','ID','bandung'], ['KL','MY','kuala-lumpur'], ['Dar es Salaam','TZ','dar-es-salaam'],
      ['蘇州','CN','suzhou'], ['Hangchow','CN','hangzhou'], ['武漢','CN','wuhan'],
      ['Tientsin','CN','tianjin'], ['الإسكندرية','EG','alexandria'], ['Jozi','ZA','johannesburg'],
      ['Chungking','CN','chongqing'], ['Ar-Riyāḑ','SA','riyadh'],
      ['Soerabaja','ID','surabaya'],
      ['南京市','CN','nanjing'], ['瀋陽','CN','shenyang'],
      ['成都','CN','chengdu'], ['पुणे','IN','pune'], ['ရန်ကုန်','MM','yangon'],
      ['አዲስ አበባ','ET','addis-ababa'], ['الخرطوم','SD','khartoum'], ['عمان','JO','amman'],
    ]) {
      expect(styleFor({city,country}),city).toBe(slug)
      expect(styleFor({city,country:'US'}),city).toBeUndefined()
      const matches = examples.flatMap(([id,,signs]) => signs
        .filter(s => (s.slug ?? id) === slug).map(s => [id,s]))
      expect(matches,city).toHaveLength(1)
      const [[id,sign]] = matches
      expect(toSVG(slug,sign)).toBe(toSVG(id,sign))
    }
  })

  it('distinguishes Seoul from national plates and matches local council names', () => {
    expect(styleFor({city:'서울',country:'KR',lat:37.56,lon:126.98})).toBe('seoul')
    expect(styleFor({city:'Seoul',country:'US'})).toBeUndefined()
    expect(styleFor({city:'City of Sydney Council',country:'AU'})).toBe('sydney')
    expect(styleFor({city:'Warszawa',country:'PL'})).toBe('warsaw')
  })
  it('separates Bologna’s lowercase street type from its mixed-case name', () => {
    expect(styleFor({city:'Bologna',country:'IT'})).toBe('bologna')
    expect(styleFor({city:'Bulåggna',country:'IT'})).toBe('bologna')
    expect(styleFor({city:'Bulåggna',country:'US'})).toBeUndefined()
    const sign = {name:'Via A. Cavalieri Ducati'}
    const svg = toSVG('bologna',sign)
    expect(svg).toMatch(/<rect [^>]+fill="#fff"\/><rect [^>]+stroke="#19488e"[^>]*\/>/)
    expect(svg).toMatch(/>via<\/text><text [^>]+text-anchor="middle"[^>]*>A\. Cavalieri Ducati<\/text>/)
    expect(toSVG('bologna',{name:'Sergio Vieira de Mello'}).match(/<text /g)).toHaveLength(1)
    const longer = measure('bologna',{name:'Piazza Sergio Vieira de Mello'})
    const short = measure('bologna',sign)
    expect(longer.width).toBeGreaterThan(short.width)
    expect(longer.height).toBe(short.height)
  })
  it('uses Sydney stock blades and preserves descending address ranges', () => {
    const sign = {name:'George Street',block:'341 - 275'}
    expect(toSVG('sydney',sign)).toMatch(/>George St<.*>341 - 275</)
    expect(measure('sydney',sign).width).toBeCloseTo(1.105)
    expect(measure('sydney',{name:'Foss St'}).width).toBeCloseTo(.905)
    expect(toSVG('sydney',{name:'Foss St'})).not.toContain('341 - 275')
  })

  it('draws Greek capitals without relying on an installed Greek font', () => {
    const ermou = toSVG('athens',{name:'Ερμού'})
    expect(ermou).not.toContain('<text')
    expect(ermou).toBe(toSVG('athens',{name:'ΟΔΟΣ ΕΡΜΟΥ'}))
    expect(ermou).not.toBe(toSVG('athens',{name:'Αθηνάς'}))
  })

  it('keeps bilingual street plates opt-in and omits absent translations', () => {
    expect(styleFor({city:'Toronto Koreatown',country:'CA'})).toBe('toronto-koreatown')
    expect(styleFor({city:'Toronto'})).toBe('toronto')
    expect(styleFor({city:'Chinatown'})).toBeUndefined()
    const id = 'san-francisco-chinatown'
    expect(abbreviate(id,'Grant Avenue').name).toBe('GRANT')
    expect(measure(id,{name:'Grant Avenue',name2:'都板街'}).outline).toHaveLength(2)
    expect(measure(id,{name:'Grant Avenue'}).outline).toHaveLength(1)
  })
  it('distinguishes numbered avenues from named ones in San Francisco', () => {
    const sf = name => abbreviate('san-francisco',name).name
    expect(sf('19th Avenue')).toBe('19TH AVE')
    expect(sf('Van Ness Ave.')).toBe('VAN NESS')
    expect(sf('Lombard Street')).toBe('LOMBARD')
    expect(sf('3rd Street')).toBe('3RD')
    for (const [type, short] of Object.entries({ Way:'WAY', Plaza:'PLAZA', Terrace:'TER', Court:'CT',
      Place:'PL', Lane:'LN', Alley:'ALY', Boulevard:'BLVD' })) {
      expect(sf('Test '+type)).toBe('TEST '+short)
    }
  })

  it('separates the small or raised words only in the cities that use them', () => {
    expect(abbreviate('new-york','West 43rd Street')).toMatchObject({name:'W 43', suffix:'ST'})
    expect(abbreviate('new-york','5th Avenue')).toMatchObject({name:'5', suffix:'AV'})
    expect(abbreviate('new-york','Broadway').suffix).toBe('')
    expect(abbreviate('los-angeles','Hollywood Boulevard')).toMatchObject({name:'Hollywood', suffix:'Bl'})
    expect(abbreviate('los-angeles','North Highland Avenue')).toMatchObject({name:'N Highland', suffix:'Av'})
    expect(abbreviate('los-angeles-historic','Melrose Avenue')).toMatchObject({name:'MELROSE',suffix:'AVE.'})
    expect(abbreviate('waikiki','Kalākaua Ave.')).toMatchObject({name:'KALĀKAUA', suffix:'AV'})
    expect(abbreviate('chicago','North Michigan Avenue')).toEqual({name:'MICHIGAN',prefix:'N',suffix:'AVE'})
    expect(abbreviate('london','Oxford Street').name).toBe('OXFORD STREET')
  })

  it('keeps the postcode on the last line and uses only known or supplied French names', () => {
    const oxford = toSVG('london',{name:'Oxford Street', district:'W1'})
    expect(oxford).toMatch(/>OXFORD<.*>STREET<.*fill="#b3122e".*>W1</)
    expect(oxford).not.toMatch(/Westminster|<line/i)
    expect(toSVG('new-orleans',{name:'ST ANN'})).toContain('Rue Ste. Anne')
    expect(toSVG('new-orleans',{name:'Chartres Street'})).toContain('Rue de Chartres')
    expect(toSVG('new-orleans',{name:'Unknown Street'})).not.toContain('Rue')
    expect(toSVG('new-orleans',{name:'Unknown',name2:'My translation'})).toContain('My translation')
  })

  it('recognises Quarter street titles, including saints, avenues and the governor', () => {
    for (const [name,tab] of [
      ['Bourbon Street','Rue Bourbon'], ['Royal St.','Rue Royale'], ['Saint Peter Street','Rue St. Pierre'],
      ['Governor Nicholls Street','Rue de l’Hôpital'], ['GOV. NICHOLLS','Rue de l’Hôpital'],
      ['Ursulines Avenue','Rue des Ursulines'], ['Orleans Ave','Rue d’Orléans'],
    ]) expect(toSVG('new-orleans',{name})).toContain(`>${tab}</text>`)
    expect(toSVG('new-orleans',{name:'Royal Street',name2:'Custom'})).not.toContain('Rue Royale')
  })
})

describe('style lookup', () => {
  it('does not extend the French Quarter to the rest of New Orleans', () => {
    const at = (lat,lon) => styleFor({city:'New Orleans',lat,lon})
    expect(at(29.9575,-90.063)).toBe('new-orleans') // Jackson Square
    expect(at(29.9584,-90.066)).toBe('new-orleans')
    expect(at(29.951,-90.071)).toBeUndefined() // beyond Canal
    expect(at(29.962,-90.071)).toBeUndefined() // beyond Rampart
    expect(at(29.964,-90.056)).toBeUndefined() // beyond Esplanade
    expect(styleFor({city:'New Orleans'})).toBeUndefined()
    expect(styleFor({city:'French Quarter'})).toBe('new-orleans')
  })

  it('recognises the neighbourhood, country, city aliases and coordinate-only inputs', () => {
    expect(styleFor({city:'Honolulu',lat:21.278,lon:-157.827})).toBe('waikiki')
    expect(styleFor({city:'Honolulu',lat:21.307,lon:-157.858})).toBe('honolulu')
    expect(styleFor({city:'Honolulu'})).toBe('honolulu')
    expect(styleFor({lat:21.307,lon:-157.858})).toBe('honolulu')
    expect(styleFor({city:'Los Angeles'})).toBe('los-angeles')
    expect(styleFor({city:'Historic LA'})).toBe('los-angeles-historic')
    expect(styleFor({city:'Bangalore'})).toBe('bengaluru')
    expect(styleFor({city:'Bengaluru'})).toBe('bengaluru')
    expect(styleFor({city:'Waikīkī'})).toBe('waikiki')
    expect(styleFor({city:'Jeju',country:'kr'})).toBe('korea')
    expect(styleFor({city:'New York City'})).toBe('new-york')
    expect(styleFor({lat:37.79,lon:-122.42})).toBe('san-francisco')
    expect(styleFor({lat:35.68,lon:139.76})).toBe('tokyo')
    expect(styleFor({city:'Sydney'})).toBe('sydney')
    expect(styleFor({city:'Auckland'})).toBe('auckland')
    expect(styleFor({city:'Hamilton',country:'CA'})).toBeUndefined()
    expect(styleFor({city:'Hamilton',country:'NZ'})).toBe('hamilton-nz')
  })

  it('recognises local spellings and distinguishes Beverly Hills from Los Angeles', () => {
    expect(styleFor({city:'Praha', country:'CZ'})).toBe('prague')
    expect(styleFor({city:'Zürich', country:'CH'})).toBe('zurich')
    expect(styleFor({city:'Macao', country:'MO'})).toBe('macau')
    expect(styleFor({city:'Sydney', country:'CA'})).toBeUndefined()
    expect(styleFor({city:'Beverly Hills', country:'US', lat:34.07, lon:-118.4})).toBe('beverly-hills')
  })

  it('checks the country for city names, boxes and neighbourhood polygons', () => {
    for (const [city,country,id] of [
      ['Chicago','Us','chicago'], ['London','gb','london'], ['Paris','FR','paris'],
      ['Berlin','dE','berlin'], ['Tokyo','jp','tokyo'], ['Kowloon','hk','hong-kong'],
      ['Busan','Kr','korea'], ['Waikiki','US','waikiki'],
      ['DKI Jakarta','ID','jakarta'], ['नई दिल्ली','IN','new-delhi'], ['廣州','CN','guangzhou'],
      ['القاهرة','EG','cairo'], ['Maynila','PH','manila'], ['কলকাতা','IN','kolkata'],
      ['کراچی','PK','karachi'], ['لاہور','PK','lahore'], ['São Paulo','BR','sao-paulo'],
      ['Москва','RU','moscow'],
      ['Ōtautahi','NZ','christchurch'], ['Bangalore','IN','bengaluru'], ['சென்னை','IN','chennai'],
      ['大阪市','JP','osaka'], ['Brasília','BR','brasilia'], ['대전','KR','korea'],
    ]) {
      expect(styleFor({city,country})).toBe(id)
      expect(styleFor({city,country:'CA'})).toBeUndefined()
    }
    expect(styleFor({city:'Shenzhen',country:'CN',lat:22.5431,lon:114.0579})).toBe('shenzhen')
    expect(styleFor({city:'深圳市',country:'HK',lat:22.5431,lon:114.0579})).toBeUndefined()
    expect(styleFor({country:'hK',lat:22.32,lon:114.17})).toBe('hong-kong')
    expect(styleFor({country:'fr',lat:29.9575,lon:-90.063})).toBeUndefined()
    expect(styleFor({country:'jp',lat:21.278,lon:-157.827})).toBeUndefined()
    expect(styleFor({country:'KR'})).toBe('korea')
  })

  it('includes all five boroughs, but stops at the Hudson even with a New York city hint', () => {
    for (const [lat,lon] of [[40.7128,-74.006],[40.6782,-73.9442],[40.7282,-73.7949],
      [40.8448,-73.8648],[40.5795,-74.1502]]) {
      expect(styleFor({lat,lon})).toBe('new-york')
      expect(styleFor({lat,lon,country:'gb'})).toBeUndefined()
    }
    for (const [lat,lon] of [[40.7178,-74.0431],[40.744,-74.0324],[40.7357,-74.1724]]) {
      expect(styleFor({lat,lon})).toBeUndefined()
      expect(styleFor({lat,lon,city:'New York',country:'US'})).toBeUndefined()
    }
  })
})

describe('plain signs', () => {
  const runs = d => d.items.filter(i => i.kind === 'text')
  it('keeps the spelling and picks only the required files', () => {
    expect(styleFor({city:'generic'})).toBeUndefined()
    expect(measure('generic',{name:'Pi'}).width).toBeCloseTo(.6)
    expect(measure('generic',{name:'Pi'}).height).toBeCloseTo(.2)
    expect(toSVG('generic',{name:'North Main Street',green:true})).toMatch(/#00694b.*>North Main Street</)
    const sign = {name:'Хрещатик',name2:'Khreshchatyk'}
    expect(toSVG('generic',sign)).toContain('#3d4a57')
    expect(measure('generic',sign).height).toBeCloseTo(.3)
    expect(runs(generic(sign))[1].size).toBeLessThan(runs(generic(sign))[0].size)
    expect(fontsFor('generic',{name:sign.name}).map(f => f.family)).toEqual(['SMS Overpass Cyrillic'])
    // Overpass lacks these letters, so the whole name takes the device's font.
    expect(fontsFor('generic',{name:'Trần Hưng Đạo'})).toEqual([])
    expect(fontsFor('generic',{name:'Võ Nguyên Giáp'}).length).toBeGreaterThan(0)
    expect(fontsFor('generic',{name:'улица Ленина'}).map(f => f.family)).toEqual(['SMS Overpass Cyrillic'])
    expect(fontsFor('generic',{name:'Łódzka'})).toHaveLength(2)
  })

  it('keeps both ends of a 60-letter name and wraps between words when possible', () => {
    for (const name of ['W'.repeat(60),'Boulevard of the International Exhibition and Convention Hall']) {
      const d = generic({name}), text = runs(d)
      expect(text).toHaveLength(name.includes(' ') ? 2 : 1)
      expect(text.map(t => t.value).join(' ')).toBe(name)
      expect(d.width*d.unit).toBeLessThanOrEqual(2.5)
      for (const t of text) {
        expect(t.x).toBeGreaterThan(8)
        expect(t.x+t.width/2).toBeCloseTo(d.width/2)
        expect(t.spacing).toBe(0)
      }
    }
  })

  it('estimates device scripts without fonts or a canvas, ignoring marks', () => {
    const run = name => runs(generic({name}))[0]
    for (const name of ['Αθηνάς','شارع 12','רחוב 2','ถนนสุขุมวิท','पथ','গলি','道','かな','길','လမ်း','ქუჩა','փողոց','መንገድ']) {
      const t = run(name)
      expect(t.fonts).toEqual([])
      expect(t.width).toBeGreaterThan(0)
      expect(t.spacing).toBe(0)
      expect(t.y-t.ascent*t.scale).toBeGreaterThan(8)
      expect(t.y+t.descent*t.scale).toBeLessThan(88)
    }
    expect(run('شَ').width).toBe(run('ش').width)
    expect(run('ش').width).toBeLessThan(run('道').width)
    expect(toSVG('generic',{name:'12 شارع الرشيد'})).toContain('direction="rtl" text-anchor="end"')
    expect(toSVG('generic',{name:'רחוב 2'})).toContain('direction="rtl"')
  })
})

describe('centre-line lettering', () => {
  const letters = name => sanFrancisco({name}).items.filter(i => i.clip)
  it('fits stock metal by changing both width and side bearings, not pen thickness', () => {
    const short = letters('Lombard'), long = letters('Leavenworth')
    expect(short[0].clip.width).toBeGreaterThan(long[0].clip.width)
    const gap = run => run[1].x-run[0].x-run[0].scale*run[0].clip.width
    expect(gap(short)).toBeGreaterThan(gap(long))
    const pens = [...short,...long,...letters('The Embarcadero')].map(i => i.stroke*i.scale)
    expect(new Set(pens).size).toBe(1)
    for (const [name,w] of [['Hyde',.61],['Mason',.61],['Lombard',.76],['Leavenworth',.91]]) {
      const { plate } = measure('san-francisco',{name})
      expect(plate.width).toBeCloseTo(w)
      expect(plate.height).toBeCloseTo(.15)
    }
  })

  it('keeps the SF cap near half-height with open tracking and generous margins', () => {
    const d = sanFrancisco({name:'Lombard'})
    const run = letters('Lombard')
    const cap = run[0].scale
    expect(cap/d.plate.height).toBeCloseTo(.5,1)
    expect(run[0].stroke).toBeCloseTo(.16,2)
    expect(run[0].x/d.width).toBeGreaterThan(.12)
    expect(run[0].x/d.width).toBeLessThan(.20)
    const gaps = run.slice(1).map((g,i) => (g.x-run[i].x)/cap-run[i].clip.width)
    expect(Math.min(...gaps)).toBeGreaterThan(.27)
    expect(Math.max(...gaps)).toBeLessThan(.35)
    const long = letters('Leavenworth')
    expect(long[7].clip.width).toBeLessThan(run[1].clip.width*.94) // O
    expect(long[0].scale).toBe(cap)
    const border = d.items.find(i => i.kind === 'rect' && i.stroke)
    expect(border.stroke/cap).toBeCloseTo(.068,2)
  })

  it('sets a compact SF number plate against the top edge, inset from the indicated end', () => {
    for (const arrow of ['left','right']) {
      const d = sanFrancisco({name:'Lombard',block:1000,arrow})
      const tab = d.items[0]
      const inset = arrow === 'left' ? tab.x : d.width-tab.width-tab.x
      expect(inset/d.width).toBeCloseTo(1/3,1)
      expect(tab.width).toBeLessThan(d.width/2)
      expect(tab.y+tab.height).toBe(d.plate.y)
      const number = d.items.filter(i => i.clip && i.y<d.plate.y)
      const last = number.at(-1)
      const tip = d.items.find(i => i.kind === 'path' && !i.stroke)
      const xs = [...tip.d.matchAll(/([\d.]+),/g)].map(m => Number(m[1]))
      const gap = arrow === 'left' ? number[0].x-Math.max(...xs)
        : Math.min(...xs)-last.x-last.clip.width*last.scale
      expect(gap).toBeGreaterThan(0)
      expect(gap).toBeLessThan(number[0].scale/3)
    }
  })

  it('leaves space between all glyphs and inside both borders, even past the narrowest series', () => {
    for (const name of ['I','HYDE','19TH AVE','LOMBARD','LEAVENWORTH','THE EMBARCADERO',
      'WWWWWWWWWWWWWW','MARTIN LUTHER KING JR DR','ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789']) {
      const d = sanFrancisco({name})
      const glyphs = letters(name)
      expect(glyphs).toHaveLength(name.replaceAll(' ','').length)
      let edge = 8
      for (const { x,y,scale,clip } of glyphs) {
        expect(x).toBeGreaterThan(edge)
        expect(y).toBeGreaterThan(8)
        expect(y+scale*clip.height).toBeLessThan(d.height-8)
        edge = x+scale*clip.width
      }
      expect(edge).toBeLessThan(d.width-8)
    }
  })

  describe('outer end', () => {
    it.each([
      ['los-angeles',losAngeles,{name:'Hollywood Boulevard',block:6700,suffixDirection:'W'}],
      ['los-angeles-historic',historicLA,{name:'Melrose Avenue',block:7600,suffixDirection:'W'}],
      ['korea',korea,{name:'풍무로69번길',name2:'Pungmu-ro 69beon-gil'}],
      ['tokyo',tokyo,{name:'永代通り',name2:'Eitai-dori Ave.'}],
      ['hong-kong',hongKong,{name:'Hing Wah Street',name2:'興華街'}],
    ])('%s reflects the metal or chevron, not the lettering', (id,layout,sign) => {
      const left = layout({...sign,outer:'left'})
      const right = layout({...sign,outer:'right'})
      expect(right.width).toBe(left.width)
      expect(right.height).toBe(left.height)
      const edge = d => {
        if (id !== 'hong-kong') return d.outline[0]
        const chevron = d.items.find(i => i.kind === 'path')
        return [...chevron.d.matchAll(/([\d.]+),([\d.]+)/g)].map(([,x,y]) => [+x,+y])
      }
      const points = xy => xy.map(([x,y]) => `${x.toFixed(4)},${y.toFixed(4)}`).sort()
      expect(points(edge(right))).toEqual(points(edge(left).map(([x,y]) => [left.width-x,y])))
      expect(points(edge(right))).not.toEqual(points(edge(left)))
      const runs = d => d.items.filter(i => i.kind === 'text' || i.clip)
        .map(i => [i.value ?? i.d,i.scale,i.y])
      expect(runs(right)).toEqual(runs(left))
      expect(toSVG(id,sign)).toBe(toSVG(id,{...sign,outer:'left'}))
      expect(toSVG(id,{...sign,arrow:'right'})).toBe(toSVG(id,{...sign,outer:'right'}))
      expect(toSVG(id,{...sign,arrow:'right',outer:'left'})).toBe(toSVG(id,sign))
    })

    it('keeps the Korean range arrow independent of the cutout', () => {
      const sign = {name:'세종대로',outer:'right',range:{from:86,to:1}}
      const left = {...sign,arrow:'left'}, right = {...sign,arrow:'right'}
      expect(measure('korea',left)).toEqual(measure('korea',right))
      expect(toSVG('korea',left)).not.toBe(toSVG('korea',right))
      expect(toSVG('korea',left)).toMatch(/>86<.*>1</)
    })
  })

  it('has a complete lower case, with real descenders, and composes Latin accents', () => {
    const run = gothic('abcdefghijklmnopqrstuvwxyz',36,1,.12,.13)
    expect(run.glyphs.filter(g => !g.d)).toEqual([])
    expect(run.glyphs.filter(g => g.bottom > 1).map(g => g.ch).join('')).toBe('gjpqy')
    expect(gothic('ÉÑĀ',54,1,.143,.16).glyphs.every(g => g.accent)).toBe(true)
    expect(fontsFor('san-francisco',{name:'Café Street'})).toEqual([])
    for (const id of ['san-francisco','new-york','los-angeles','chicago']) {
      expect(fontsFor(id,{name:'Van Ness Avenue',block:100})).toEqual([])
      expect(fontsFor(id,{name:'A & 永'}).map(f=>f.family)).toEqual(['SMS Overpass'])
      expect(toSVG(id,{name:'A & 永'})).toContain('>A &amp; 永</text>')
    }
  })
})

describe('metal and SVG', () => {
  it('removes the separate former-name plate in Kuala Lumpur when cleared', () => {
    const name = 'Jalan Tuanku Abdul Rahman'
    const current = measure('kuala-lumpur',{name})
    const pair = measure('kuala-lumpur',{name,name2:'Jalan Batu Road'})
    expect(pair.outline).toHaveLength(2)
    expect(pair.height).toBeGreaterThan(current.height)
    expect(current.outline).toHaveLength(1)
    expect(current.height).toBe(current.plate.height)
  })

  it('keeps the Macao tile grid fixed and separates the two scripts regardless of input order', () => {
    const name = 'Avenida Doutor Stanley Ho', name2 = '何鴻燊博士大馬路'
    const svg = toSVG('macau',{name,name2})
    expect(svg).toBe(toSVG('macau',{name:name2,name2:name}))
    expect(svg).toMatch(/>何鴻燊博士大馬路<.*>AVENIDA<.*>DOUTOR STANLEY HO</)
    expect(measure('macau',{name,name2})).toEqual(measure('macau',{name:'Rua da Felicidade'}))
  })

  it('keeps the Dubai district separate from both editable street names', () => {
    const svg = toSVG('dubai-zaabeel',{name:'Al Majles St',name2:'شارع المجلس'})
    expect(svg).toMatch(/>زعبيل<.*>شارع المجلس<.*>Al Majles St</s)
    expect(svg).toBe(toSVG('dubai-zaabeel',{name:'شارع المجلس',name2:'Al Majles St'}))
  })

  it('renders a distinct plate for each style with only a shared street name', () => {
    const plates = new Map()
    for (const [id] of examples) {
      const svg = toSVG(id, {name:'Sunset Avenue'})
      expect(plates.get(svg),id).toBeUndefined()
      plates.set(svg,id)
    }
  })

  it.each(examples)('%s has a bounded outline and the same aspect ratio in metres and SVG', (id,_,signs) => {
    for (const sign of signs) {
      const {width,height,plate,outline} = measure(id,sign)
      expect(plate.height).toBeGreaterThan(0)
      expect(plate.y+plate.height).toBeLessThanOrEqual(height+1e-9)
      expect(outline.length).toBeGreaterThan(0)
      for (const polygon of outline) {
        expect(polygon.length).toBeGreaterThanOrEqual(3)
        expect(polygon.every(([x,y]) => x>=-1e-9 && x<=width+1e-9 && y>=-1e-9 && y<=height+1e-9)).toBe(true)
      }
      const svg = toSVG(id,sign)
      expect(svg).not.toMatch(/NaN|undefined|Infinity/)
      const [,w,h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)
      expect(+w/+h).toBeCloseTo(width/height,5)
      expect(svg).toMatch(/<(text|path) /)
    }
  })

  it('reserves space for attachments only when present and on the indicated side', () => {
    const sf = arrow => measure('san-francisco',{name:'Hyde',block:1000,arrow})
    expect(sf('left').outline[0][0][0]).toBeLessThan(sf('right').outline[0][0][0])
    expect(sf('left').plate.y).toBeGreaterThan(0)
    expect(measure('paris',{name:'Rue du Bac'}).plate.y).toBe(0)
    expect(measure('paris',{name:'Rue du Bac',district:7}).plate.y).toBeGreaterThan(0)
    const wa = measure('waikiki',{name:'Kūhiō Avenue'})
    expect(wa.height).toBeGreaterThan(wa.plate.height)
    expect(wa.outline.flat().some(([,y]) => y>wa.plate.height)).toBe(true)
  })

  it('escapes text including the secondary line', () => {
    const svg = toSVG('new-orleans',{name:'A & B', name2:`<script>"x" & 'y'</script>`})
    expect(svg).not.toContain('<script>')
    expect(svg).toContain('A &amp; B')
    expect(svg).toContain('&lt;script&gt;&quot;x&quot; &amp; &apos;y&apos;&lt;/script&gt;')
  })
})
