import { chicagoSignRatios, drawChicagoSign, drawStationBoard, loadTransitFonts, stationBoardRatio } from '../dist/index.js'

export const stations = [
  { slug: 'chicago-roosevelt', title: 'Roosevelt · Platform', role: 'platform', line: 'Red', name: 'Roosevelt' },
  { slug: 'chicago-cermak-chinatown', title: 'Cermak-Chinatown · Platform', role: 'platform', line: 'Red', name: 'Cermak-Chinatown' },
  { slug: 'chicago-entrance', title: 'Roosevelt · Stair header', role: 'entrance', line: 'Red', name: 'Roosevelt' },
  { slug: 'chicago-overhead', title: 'Roosevelt · Boarding directions', role: 'overhead', line: 'Red', left: '95th/Dan Ryan', right: 'Howard' },
].map(sign => ({ system: 'chicago', ...sign }))

for (const [system, line, lineColor, names] of [
  ['berlin', 'Berlin U7', undefined, [['yorckstrasse', 'Yorckstraße'], ['parchimer-allee', 'Parchimer Allee']]],
  ['vienna', 'Vienna U1', '#c8102e', [['kagran', 'Kagran'], ['grossfeldsiedlung', 'Großfeldsiedlung']]],
]) {
  for (const [slug, name] of names) {
    stations.push({ system, line, lineColor, name, slug: `${system}-${slug}`, title: `${line} · ${name}`, role: 'platform' })
  }
}

export function drawStation(canvas, sign, width) {
  canvas.width = width
  const ratio = sign.role === 'platform' ? stationBoardRatio(sign.system, sign) : chicagoSignRatios[sign.role]
  canvas.height = Math.round(width / ratio)
  const ctx = canvas.getContext('2d')
  if (sign.role === 'platform') {
    drawStationBoard(ctx, sign.system, { name: sign.name, lines: [sign.line], lineColor: sign.lineColor }, width, canvas.height)
  } else {
    drawChicagoSign(ctx, sign, width, canvas.height)
  }
  if (sign.role === 'overhead') {
    const [left, right] = sign.reverse ? [sign.right, sign.left] : [sign.left, sign.right]
    canvas.setAttribute('aria-label', `${sign.line} Line: left to ${left}, Board here, right to ${right}`)
  } else {
    const line = sign.system === 'chicago' ? `${sign.line} Line` : sign.line
    canvas.setAttribute('aria-label', `${sign.name}, ${line} ${sign.role}`)
  }
}

export function showStations(container, selected, fonts) {
  if (!container.childElementCount) {
    const preview = document.createElement('canvas')
    for (const sign of stations) {
      const link = document.createElement('a')
      link.href = `#${sign.slug}`
      const image = document.createElement('img')
      loadTransitFonts(sign.system, sign.name ?? sign.left, fonts).then(() => {
        drawStation(preview, sign, 560)
        image.src = preview.toDataURL()
      }).catch(error => {
        console.error(error)
        image.remove()
      })
      image.alt = ''
      link.append(image, sign.title)
      container.append(link)
    }
  }
  for (const link of container.children) {
    if (link.hash === `#${selected.slug}`) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
}
