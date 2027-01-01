import { chicagoSignRatios, drawChicagoSign, drawStationBoard } from '../dist/index.js'

export const stations = [
  { slug: 'chicago-roosevelt', title: 'Roosevelt · Platform', role: 'platform', line: 'Red', name: 'Roosevelt' },
  { slug: 'chicago-cermak-chinatown', title: 'Cermak-Chinatown · Platform', role: 'platform', line: 'Red', name: 'Cermak-Chinatown' },
  { slug: 'chicago-entrance', title: 'Roosevelt · Stair header', role: 'entrance', line: 'Red', name: 'Roosevelt' },
  { slug: 'chicago-overhead', title: 'Roosevelt · Boarding directions', role: 'overhead', line: 'Red', left: '95th/Dan Ryan', right: 'Howard' },
]

export function drawStation(canvas, sign, width) {
  canvas.width = width
  canvas.height = Math.round(width / chicagoSignRatios[sign.role])
  const ctx = canvas.getContext('2d')
  if (sign.role === 'platform') {
    drawStationBoard(ctx, 'chicago', { name: sign.name, lines: [sign.line] }, width, canvas.height)
  } else {
    drawChicagoSign(ctx, sign, width, canvas.height)
  }
  if (sign.role === 'overhead') {
    const [left, right] = sign.reverse ? [sign.right, sign.left] : [sign.left, sign.right]
    canvas.setAttribute('aria-label', `${sign.line} Line: left to ${left}, Board here, right to ${right}`)
  } else {
    canvas.setAttribute('aria-label', `${sign.name}, ${sign.line} Line ${sign.role}`)
  }
}

export function showStations(container, selected) {
  if (!container.childElementCount) {
    const preview = document.createElement('canvas')
    for (const sign of stations) {
      const link = document.createElement('a')
      link.href = `#${sign.slug}`
      const image = document.createElement('img')
      drawStation(preview, sign, 560)
      image.src = preview.toDataURL()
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
