import { coverage, load, type Font, type FontOptions } from './fonts.js'

export type TransitSystem = 'nyc' | 'tube' | 'metro' | 'bart' | 'muni' | 'vta' | 'skyline' |
  'tokyo-metro' | 'toei' | 'mtr' | 'mrt' | 'mexico-city' | 'sao-paulo' | 'bangkok' |
  'stockholm' | 'prague' | 'chicago' | 'washington' | 'seoul' | 'jr-east' | 'la-metro' |
  'warsaw' | 'caltrain' | 'berlin' | 'vienna'

const tube = { family: 'SMS Daikonic Transit Sans', weight: 600, file: 'DaikonicTransitSans-VF.woff2' }
const song = { family: 'SMS MetroSong TC', weight: 600, file: 'MetroSongTC-Medium.woff2' }
const helvetica = 'Helvetica, "Helvetica Neue", Arial, sans-serif'
const japanese = '"Hiragino Sans", "Yu Gothic", "Noto Sans CJK JP", "Noto Sans JP", sans-serif'

const preferred: Partial<Record<TransitSystem, string>> = {
  metro: '"Parisine", ',
  mrt: '"Stroudley", ',
  muni: '"FF Transit", ',
  vta: '"FF Transit", ',
  stockholm: '"SL Gothic", ',
  prague: '"Metron", ',
  'la-metro': '"Scala Sans", "FF Scala Sans", ',
}

export function berlinVariant(text: string) {
  switch (text.trim().toLowerCase()) {
    case 'yorckstraße': return 'yorck'
    case 'parchimer allee': return 'parchimer'
  }
}

export function transitFont(system: TransitSystem, text: string): { family: string; weight: number; fonts: Font[] } {
  switch (system) {
    case 'berlin': {
      // Visual approximations of two different U7 installations, not BVG specifications.
      const variant = berlinVariant(text)
      const face = variant === 'parchimer' ? 'Encode Sans Condensed' : 'DINish'
      const { fonts } = coverage(text.normalize('NFC'),face)
      const local = variant === 'yorck' ? '"Comic Sans MS", ' : ''
      const weight = variant === 'yorck' ? 700 : variant === 'parchimer' ? 500 : 600
      return { family: local + fonts.map(f => `"${f.family}", `).join('') + 'sans-serif', weight, fonts }
    }
    case 'nyc': case 'bart': case 'chicago': case 'vienna':
      return { family: helvetica, weight: 700, fonts: [] }
    case 'caltrain':
      return { family: '"Helvetica Neue", "Helvetica Neue LT Std 65 Medium", Helvetica, Arial, sans-serif', weight: 500, fonts: [] }
    case 'sao-paulo':
      return { family: `"Frutiger", ${helvetica}`, weight: 700, fonts: [] }
    case 'washington':
      return { family: `"Helvetica Now", ${helvetica}`, weight: 500, fonts: [] }
    case 'tube':
      return { family: `"Johnston100", "New Johnston", "${tube.family}", sans-serif`, weight: tube.weight, fonts: [tube] }
    case 'tokyo-metro': case 'toei': case 'jr-east':
      return { family: /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text) ? japanese : helvetica,
        weight: 700, fonts: [] }
    case 'seoul': {
      if (!/\p{Script=Hangul}/u.test(text)) return { family: helvetica, weight: 700, fonts: [] }
      const { fonts } = coverage(text.normalize('NFC'),'Gothic A1')
      return { family: '"Seoul Namsan", "서울남산체", "SMS Gothic A1", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif',
        weight: 700, fonts }
    }
    case 'mtr': {
      const fonts = /\p{Script=Han}/u.test(text) ? [song] : []
      const chinese = fonts.length ? `"${song.family}", "Noto Serif TC", "Songti TC", "PingFang HK", ` : ''
      return { family: `Helvetica, "Helvetica Neue", "Source Sans 3", ${chinese}sans-serif`, weight: song.weight, fonts }
    }
    case 'mrt': case 'bangkok': case 'metro': case 'muni': case 'vta': case 'skyline':
    case 'mexico-city': case 'stockholm': case 'prague': case 'la-metro': case 'warsaw': {
      const face = system === 'la-metro' ? 'DINish'
        : system === 'metro' || system === 'mrt' ? 'Barlow Condensed'
        : system === 'stockholm' || system === 'prague' || system === 'warsaw' ? 'Overpass' : 'Barlow'
      const { fonts } = coverage(text.normalize('NFC'),face)
      const local = system === 'mrt' ? '"PingFang SC", "Noto Sans CJK SC", "Tamil Sangam MN", "Noto Sans Tamil", '
        : system === 'bangkok' ? '"Thonburi", "Leelawadee UI", "Noto Sans Thai", ' : ''
      return { family: (preferred[system] ?? '') + fonts.map(f => `"${f.family}", `).join('') + local + 'sans-serif', weight: 600, fonts }
    }
    default: throw new RangeError(`Unknown transit system: ${system}`)
  }
}

export async function loadTransitFonts(system: TransitSystem, text: string, options: FontOptions) {
  const face = transitFont(system,text)
  await load(face.fonts,options)
  return face
}
