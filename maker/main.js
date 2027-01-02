import { chicagoLines, draw, letteringFor, loadFonts, loadTransitFonts, measure, styleFor, toSVG } from '../dist/index.js'
import { drawStation, showStations, stations } from './stations.js'
import { typefaces } from './typefaces.js'
import { examples } from '../demo/signs.js'

const street = document.querySelector('#street')
const detail = document.querySelector('#detail')
const third = document.querySelector('#third')
const samples = document.querySelector('#samples')
const local = document.querySelector('#local select')
const search = document.querySelector('#search')
const styles = document.querySelector('#styles')
const canvas = document.querySelector('canvas')
const message = document.querySelector('[role=alert]')
const save = document.querySelector('#save')
const streets = document.querySelector('#streets')
const transit = document.querySelector('#transit')
const fonts = { base: './fonts/' }
const oneWay = { '': 'None', left: 'Left', right: 'Right' }
const twoWay = { ...oneWay, both: 'Both ways' }
const pedestrian = { ...twoWay, pedestrian: 'Pedestrian street' }
const arrows = {
  amman: oneWay,
  oakland: oneWay, berkeley: oneWay, 'mountain-view': oneWay, stanford: oneWay, 'warsaw-old-town': oneWay,
  'new-york-downtown': oneWay, istanbul: twoWay, izmir: twoWay, santiago: twoWay,
  talca: twoWay, temuco: twoWay, 'las-condes-el-golf': twoWay,
  'buenos-aires': pedestrian, 'buenos-aires-blue': pedestrian,
  auckland: twoWay, wellington: twoWay,
}
const fields = {
  pune: ['name2', 'Second line'],
  chengdu: ['name2', 'Pinyin'],
  amman: ['name2', 'English name'],
  khartoum: ['name2', 'English name'],
  yangon: ['name2', 'English name'],
  'addis-ababa': ['name2', 'Romanization'],
  'ho-chi-minh-city': ['name2', 'Street type (above)'],
  bandung: ['name2', 'Sundanese name'],
  surabaya: ['name2', 'Former name'],
  'kuala-lumpur': ['name2', 'Former name'],
  'helsinki-old': ['name2', 'Second line'],
  bogota: ['name2', 'Common name'],
  tehran: ['name2', 'Romanization'],
  alexandria: ['name2', 'French name'],
  riyadh: ['name2', 'English name'],
  beijing: ['name2', 'Pinyin'],
  nanjing: ['name2', 'Pinyin'],
  ...Object.fromEntries(examples.filter(([id]) => id.endsWith('-chinatown'))
    .map(([id]) => [id, ['name2', 'Chinese name']])),
  'seattle-olmsted': ['block', 'Block'],
  'new-york-historic': ['name2', 'Historic district'],
  'new-york-downtown': ['name2', 'Second line'],
  'portland-historic': ['name2', 'Historic district'],
  'london-banglatown': ['name2', 'Bengali name'],
  'toronto-koreatown': ['name2', 'Korean inscription'],
  'san-francisco': ['block', 'Block'],
  'palo-alto': ['block', 'Block'],
  ...Object.fromEntries(['oakland', 'berkeley', 'mountain-view', 'stanford']
    .map(id => [id, ['block', 'Block']])),
  'los-angeles': ['block', 'Block'],
  'los-angeles-historic': ['block', 'Block'],
  honolulu: ['block', 'Block'],
  'beverly-hills': ['block', 'Block'],
  waikiki: ['block', 'Block'],
  london: ['district', 'Postcode district'],
  birmingham: ['district', 'Postal district'],
  glasgow: ['district', 'Neighbourhood'],
  paris: ['district', 'Arrondissement'],
  'new-orleans': ['name2', 'French name'],
  korea: ['name2', 'Romanization'],
  japan: ['name2', 'Romanization'],
  'fukuoka-tenjin': ['name2', 'Romanization'],
  generic: ['name2', 'Second line'],
  warsaw: ['district', 'District'],
  szczecin: ['district', 'District'],
  toronto: ['district', 'Neighbourhood'],
  ...Object.fromEntries(['dhaka', 'new-delhi', 'kolkata', 'karachi', 'lahore', 'cairo',
    'bengaluru', 'hyderabad', 'chennai', 'ahmedabad'].map(id => [id, ['name2', 'English name']])),
  perth: ['block', 'Number'],
  adelaide: ['name2', 'Second name'],
  guangzhou: ['name2', 'Romanization'],
  moscow: ['name2', 'Transliteration'],
  'sao-paulo': ['name2', 'Short name'],
  brasilia: ['name2', 'Second block'],
  fortaleza: ['district', 'Neighbourhood'],
  'dubai-zaabeel': ['name2', 'Arabic name'],
  'rio-corner': ['name2', 'Biography'],
  tokyo: ['name2', 'Second line'],
  houston: ['block', 'Block'],
  phoenix: ['block', 'Block'],
  calgary: ['district', 'Direction'],
  edmonton: ['district', 'Direction'],
  'hong-kong': ['name2', 'Second line'],
  macau: ['name2', 'Chinese name'],
  dubai: ['name2', 'Arabic name'],
  ...Object.fromEntries(['helsinki', 'brussels', 'dublin', 'athens', 'bangkok', 'taipei',
    'shanghai', 'mumbai', 'jerusalem']
    .map(id => [id, ['name2', 'Second line']])),
  'rio-de-janeiro': ['name2', 'Biography'],
  vienna: ['district', 'District'],
  prague: ['district', 'Quarter - numbered district'],
  budapest: ['district', 'District'],
  liverpool: ['district', 'Postcode'],
  ...Object.fromEntries(['istanbul', 'ankara', 'krakow', 'poznan', 'gdansk', 'warsaw-old-town']
    .map(id => [id, ['district', 'District']])),
  izmir: ['block', 'TN number'],
  montreal: ['suffixDirection', 'Direction'],
  vancouver: ['district', 'Neighbourhood'],
  'washington-dc': ['district', 'Quadrant'],
  seattle: ['district', 'Direction'],
  portland: ['district', 'Direction'],
  philadelphia: ['block', 'Block'],
  stockholm: ['block', 'Block range'],
  sydney: ['block', 'Address range'],
  'melbourne-old': ['block', 'Address range (optional)'],
  'buenos-aires': ['block', 'Block range'],
  'buenos-aires-blue': ['block', 'Block range'],
  'las-condes-el-golf': ['block', 'Number'],
}

const extraFields = {
  amman: ['name3', 'Neighbourhood'],
  istanbul: ['name2', 'Neighbourhood'],
  izmir: ['name2', 'Neighbourhood'],
  ankara: ['name2', 'Neighbourhood'],
  'warsaw-old-town': ['block', 'House number'],
  'kuala-lumpur': ['block', 'Postcode'],
  'buenos-aires': ['district', 'Comuna (optional)'],
  'philadelphia-chinatown': ['block', 'Block'],
  'fukuoka-tenjin': ['block', 'Marker'],
  hyderabad: ['name3', 'Urdu name'],
  chennai: ['district', 'Zone'],
  'new-delhi': ['name3', 'Punjabi name'],
  'sao-paulo': ['block', 'Postal code'],
  fortaleza: ['block', 'Postal code'],
  moscow: ['block', 'House number'],
  guangzhou: ['name3', 'Left cross street'],
  toronto: ['block', 'Address'],
  mumbai: ['name3', 'Marathi district'],
  'rio-de-janeiro': ['district', 'District'],
  jerusalem: ['name3', 'Third line'],
  'san-francisco-chinatown': ['block', 'Block'],
  'los-angeles-chinatown': ['block', 'Block'],
  'honolulu-chinatown': ['block', 'Block'],
  'vancouver-chinatown': ['block', 'Block'],
  'portland-chinatown': ['block', 'Block'],
  'portland-historic': ['block', 'Block'],
  'new-york-downtown': ['block', 'Address numbers'],
  'london-chinatown': ['district', 'Postcode district'],
  'london-banglatown': ['district', 'Postcode district'],
}

let style, station
const additional = new Map()
let localExample
let revision = 0
async function render() {
  const current = ++revision
  const sign = { name: street.value.trim() || street.placeholder }
  if (localExample) {
    const { arrow, outer, green } = localExample
    Object.assign(sign, { arrow: additional.has('arrow') ? undefined : arrow, outer, green })
    if (style === 'guangzhou') sign.suffixDirection = localExample.suffixDirection
  }
  save.disabled = true
  message.textContent = ''
  if (fields[style] && detail.value.trim()) sign[fields[style][0]] = detail.value.trim()
  if (extraFields[style] && third.value.trim()) sign[extraFields[style][0]] = third.value.trim()
  for (const [key, input] of additional) {
    if (key === 'from' || key === 'to') continue
    if (input.value.trim()) sign[key] = input.value.trim()
  }
  const from = additional.get('from')?.value.trim(), to = additional.get('to')?.value.trim()
  if (from && to) sign.range = { from, to }
  try {
    let stacks
    if (station) {
      const board = station.role === 'overhead'
        ? { ...station, line: sign.line, left: sign.name, right: detail.value.trim() || detail.placeholder, reverse: sign.face === 'Reverse' }
        : { ...station, line: sign.line ?? station.line, name: sign.name }
      const face = await loadTransitFonts(board.system, sign.name, fonts)
      if (current !== revision) return
      drawStation(canvas, board, 2400)
      stacks = [face.family]
      document.querySelector('#reference').textContent = {
        chicago: 'Chicago rail signs: Helvetica where installed, then Helvetica Neue, Arial or sans-serif. Proportions are estimated.',
        berlin: 'Berlin U7 approximations: local Comic Sans MS for Yorckstraße when available, Encode Sans Condensed for Parchimer Allee, otherwise DINish. Original faces unconfirmed.',
        vienna: 'Vienna U1: local bold sans serif on red. Typeface, colour and proportions are estimates.',
      }[board.system]
    } else {
      await loadFonts(style, sign, fonts)
      if (current !== revision) return
      const { width, height } = measure(style, sign)
      canvas.width = 2400
      canvas.height = Math.round(canvas.width * height / width)
      draw(canvas.getContext('2d'), style, sign, canvas)
      stacks = letteringFor(style, sign)
      document.querySelector('#reference').textContent = typefaces[style] ? `On the street: ${typefaces[style]}` : ''
      canvas.setAttribute('aria-label', [sign.name, sign.name2, sign.name3, sign.name4, sign.block, sign.district].filter(Boolean).join(', '))
    }
    const lettering = new Set()
    for (const stack of stacks) {
      for (const face of stack.replaceAll('"', '').split(', ')) {
        if (face === 'system-ui') {
          lettering.add('Device fonts')
          break
        }
        if (face === 'sans-serif') continue
        lettering.add(face.replace(/^SMS /, '').replace(/ (Ext|Cyrillic)$/, ''))
        if (face.startsWith('SMS ')) break
      }
    }
    document.querySelector('#lettering').textContent = `Preview font choices: ${[...lettering].join(' · ') || 'Drawn lettering'}`
    canvas.hidden = false
    save.disabled = false
  } catch (error) {
    if (current !== revision) return
    console.error(error)
    canvas.hidden = true
    message.textContent = 'Could not draw this sign. Edit the name or try again.'
  }
}

function select(id, sample) {
  const previousAxis = id === style ? additional.get('suffixDirection')?.value : undefined
  style = id
  localExample = sample
  const example = sample ?? examples.find(([key]) => key === id)[2][0]
  const overhead = station?.role === 'overhead'
  street.previousElementSibling.textContent = overhead ? 'Front left destination' : station ? 'Station name' : 'Street name'
  street.placeholder = overhead ? example.left : example.name
  if (sample) street.value = station ? street.placeholder : ''
  const [key, title] = overhead ? ['right', 'Front right destination'] : fields[id] ?? []
  detail.parentElement.hidden = !key
  detail.previousElementSibling.textContent = title ?? ''
  detail.maxLength = overhead || key === 'name2' ? 60 : 24
  detail.placeholder = sample?.[key] ?? ''
  detail.value = sample ? [sample[key], key === 'block' && !id.startsWith('philadelphia') ? sample.suffixDirection : null].filter(v => v != null).join(' ') : ''
  const [extra, caption] = extraFields[id] ?? []
  third.parentElement.hidden = !extra
  third.previousElementSibling.textContent = caption ?? ''
  third.value = sample?.[extra] ?? ''
  for (const input of additional.values()) input.parentElement.remove()
  additional.clear()
  if (station) {
    function choice(key, title, values, value) {
      const label = document.createElement('label')
      const input = document.createElement('select')
      input.replaceChildren(...values.map(name => new Option(name)))
      input.value = value
      input.onchange = render
      label.append(title, input)
      save.before(label)
      additional.set(key, input)
    }
    if (station.system === 'chicago') choice('line', 'Line', chicagoLines, station.line)
    if (overhead) choice('face', 'Board face', ['Front', 'Reverse'], 'Front')
    render()
    return
  }
  function add(key, title, value) {
    const label = document.createElement('label')
    const input = document.createElement('input')
    input.maxLength = key === 'name4' ? 60 : 32
    input.value = value ?? ''
    input.oninput = render
    label.append(title, input)
    save.before(label)
    additional.set(key, input)
  }
  if (id === 'mumbai') add('district', 'English district', sample?.district)
  if (id === 'amman') add('district', 'District', sample?.district)
  if (id === 'istanbul') add('block', 'TN number', sample?.block)
  if (id === 'new-delhi') {
    add('name4', 'Urdu name', sample?.name4)
    add('block', 'PIN code', sample?.block)
  }
  if (id === 'guangzhou') add('name4', 'Right cross street', sample?.name4)
  if (id.startsWith('philadelphia')) add('suffixDirection', 'Compass letter', sample?.suffixDirection)
  if (arrows[id]) {
    const label = document.createElement('label')
    const direction = document.createElement('select')
    for (const [value, title] of Object.entries(arrows[id])) {
      direction.add(new Option(title, value))
    }
    direction.value = sample?.arrow ?? ''
    direction.onchange = render
    label.append(arrows[id] === oneWay && fields[id][0] === 'block' ? 'Block arrow' : 'Arrow', direction)
    save.before(label)
    additional.set('arrow', direction)
  }
  if (id === 'buenos-aires') {
    const label = document.createElement('label')
    const side = document.createElement('select')
    // The arrow sits opposite the outer (street name) end.
    side.add(new Option('Left', 'right'))
    side.add(new Option('Right', 'left'))
    side.value = sample?.outer ?? 'right'
    side.onchange = render
    label.append('Arrow panel', side)
    save.before(label)
    additional.set('outer', side)
  }
  if (id === 'beijing' || id === 'nanjing' || id === 'chengdu') {
    const label = document.createElement('label')
    const axis = document.createElement('select')
    const directions = id === 'chengdu'
      ? [['', 'None'], ['N', 'North'], ['E', 'East'], ['S', 'South'], ['W', 'West']]
      : [['N', 'South → North'], ['E', 'West → East'], ['S', 'North → South'], ['W', 'East → West']]
    for (const [value, title] of directions) {
      axis.add(new Option(title, value))
    }
    const fallback = id === 'chengdu' ? '' : 'N'
    axis.value = sample ? sample.suffixDirection ?? fallback : previousAxis ?? selected.suffixDirection ?? fallback
    axis.onchange = render
    label.append('Street direction', axis)
    save.before(label)
    additional.set('suffixDirection', axis)
  }
  if (id === 'chennai') add('block', 'Ward', sample?.block)
  if (id === 'rio-de-janeiro') add('block', 'Postal code', sample?.block)
  if (['warsaw', 'krakow', 'poznan', 'ankara', 'szczecin', 'shanghai', 'rio-de-janeiro', 'sao-paulo', 'belo-horizonte',
    'brisbane', 'korea', 'istanbul', 'santiago-centro', 'temuco', 'auckland'].includes(id)) {
    add('from', 'From', sample?.range?.from)
    add('to', 'To', sample?.range?.to)
  }
  render()
}

const cards = examples.map(([id, city, choices]) => {
  const label = document.createElement('label')
  label.innerHTML = `<input type="radio" name="style" value="${id}">
    <span><span aria-hidden="true"></span><span>${city}</span></span>`
  const radio = label.querySelector('input')
  const card = { id, city, choices, label, radio, preview: label.querySelector('span span') }
  radio.onclick = () => {
    choose(card, card.match ?? choices[0], samples.checked || !street.value.trim())
    if (document.querySelector('.sky').getBoundingClientRect().top < 0) window.scrollTo(0, 0)
  }
  styles.append(label)
  return card
})

let active, selected
function choose(card, sample, showSample, writeHash = true) {
  const changed = active !== card
  active = card
  selected = sample
  streets.hash = sample.slug ?? card.id
  if (writeHash) history.replaceState(null, '', `#${sample.slug ?? card.id}`)
  card.radio.checked = true
  const grouped = card.choices.some(sign => sign.city)
  local.parentElement.hidden = !grouped
  if (grouped) {
    local.replaceChildren(...card.choices.map(sign => new Option(sign.city ? `${sign.city} — ${sign.name}` : sign.name)))
    local.selectedIndex = card.choices.indexOf(sample)
  }
  if (showSample) select(card.id, sample)
  else if (changed) select(card.id)
  updateGrid()
}

let gridRevision = 0
async function updateGrid() {
  const current = ++gridRevision
  const name = street.value.trim() || street.placeholder
  const warning = document.querySelector('#warning')
  warning.textContent = ''
  await Promise.all(cards.map(async card => {
    const { id, preview } = card
    const sample = card.match ?? (card === active && selected.city ? selected : card.choices[0])
    const key = samples.checked ? sample : name
    if (card.rendered === key) return
    const sign = samples.checked ? sample : { name }
    try {
      await loadFonts(id, sign, fonts)
      if (current === gridRevision) {
        preview.innerHTML = toSVG(id, sign)
        card.rendered = key
      }
    } catch (error) {
      if (current !== gridRevision) return
      console.error(error)
      card.rendered = undefined
      preview.replaceChildren()
      warning.textContent = 'Some previews could not load. Edit the street name to retry.'
    }
  }))
}

const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
search.oninput = () => {
  const query = normalize(search.value.trim())
  const match = styleFor({ city: search.value })
  let refresh = false
  for (const card of cards) {
    const { label, city, id, choices } = card
    const sample = query && !normalize(city).includes(query) ? choices.find(sign => sign.city &&
      (normalize(sign.city).includes(query) || sign.slug === match)) : undefined
    if (card.match !== sample) {
      card.match = sample
      card.preview.nextElementSibling.textContent = sample ? `${sample.city} (${city.split(' · ')[0]})` : city
      refresh = true
    }
    label.hidden = !sample && id !== match && !normalize(city).includes(query) && !id.includes(query)
  }
  if (refresh) updateGrid()
  document.querySelector('#empty').hidden = cards.some(({ label }) => !label.hidden)
}
samples.onchange = () => {
  if (!samples.checked && !street.value.trim()) street.value = street.placeholder
  updateGrid()
}
let timer
street.oninput = () => {
  if (station) return render()
  samples.checked = !street.value.trim()
  if (samples.checked) select(style, selected)
  else if (localExample) select(style)
  else render()
  clearTimeout(timer)
  timer = setTimeout(updateGrid, 120)
}
detail.oninput = third.oninput = render
function tryExample(sample) {
  samples.checked = true
  choose(active, sample, true)
}
local.onchange = () => tryExample(active.choices[local.selectedIndex])
document.querySelector('#sample').onclick = () => {
  if (station) {
    location.hash = stations[(stations.indexOf(station) + 1) % stations.length].slug
    return
  }
  const { choices } = active
  tryExample(localExample ? choices[(choices.indexOf(selected) + 1) % choices.length] : selected)
}
save.onclick = () => {
  const link = document.createElement('a')
  link.download = `${station?.slug ?? selected?.slug ?? style}-sign.png`
  link.href = canvas.toDataURL()
  link.click()
}
function showSelection() {
  const slug = location.hash === '#buenos-aires-casa' ? 'buenos-aires' : location.hash.slice(1)
  station = stations.find(sign => sign.slug === slug)
  document.querySelector('h1').textContent = station ? 'Station Sign Maker' : 'Street Sign Maker'
  document.querySelector('#stations').hidden = !station
  document.querySelector('#street-styles').hidden = !!station
  document.querySelector('.guide').hidden = !!station
  const [current, other] = station ? [transit, streets] : [streets, transit]
  current.setAttribute('aria-current', 'page')
  other.removeAttribute('aria-current')
  if (station) {
    clearTimeout(timer)
    transit.hash = station.slug
    local.parentElement.hidden = true
    showStations(document.querySelector('#station-cards'), station, fonts)
    select(station.slug, station)
    return
  }
  const card = cards.find(card => card.id === slug || card.choices.some(sign => sign.slug === slug)) ?? cards[0]
  samples.checked = true
  choose(card, card.choices.find(sign => sign.slug === slug) ?? card.choices[0], true, false)
}
window.onhashchange = () => {
  showSelection()
  window.scrollTo(0, 0)
}
showSelection()
