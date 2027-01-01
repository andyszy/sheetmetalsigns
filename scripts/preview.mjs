import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import { examples } from '../demo/signs.js'

const count = examples.reduce((total,[,,signs]) => total+signs.length,0)
const catalog = JSON.parse(await readFile('maker/dist/catalog.json','utf8'))
const html = await readFile('maker/dist/index.html','utf8')
assert.equal(catalog.styles.length,examples.length)
assert.equal(catalog.styles.flatMap(style => style.examples).length,count)
for (const [id,,choices] of examples) {
  assert(html.includes(`href="#${id}"`),id)
  for (const city of new Set(choices.map(sign => sign.city).filter(Boolean))) {
    const first = choices.find(sign => sign.city === city)
    assert(html.includes(`href="#${first.slug}"`),city)
  }
}
const browser = await chromium.launch({executablePath: chromium.executablePath()})
try {
  const page = await browser.newPage({viewport:{width:1380,height:950}})
  const errors = []
  page.on('pageerror', error => errors.push(error))
  // Serve the built files to this browser only. No listening socket or dev transforms.
  await page.context().route('http://localhost/**', route => {
    const file = new URL(route.request().url()).pathname
    if (/^\/signs\/((assets|fonts)\/)?[\w.-]+$/.test(file)) {
      return route.fulfill({path:file.replace('/signs/', 'maker/dist/')})
    }
    return /^\/(demo|dist|fonts)\/[\w.-]+$/.test(file)
      ? route.fulfill({path:'.'+file}) : route.abort()
  })
  await page.goto('http://localhost/demo/index.html')
  await page.waitForSelector('main[aria-busy=false]')
  await page.evaluate(() => document.fonts.ready)
  await page.evaluate(async () => {
    const { loadTransitFonts } = await import('/dist/index.js')
    for (const [system,text] of [['tube','Bank'],['mtr','中環'],['skyline','ʻAiea Hālawa'],['metro','Opéra']]) {
      const { family,weight,fonts } = await loadTransitFonts(system,text,{base:'/fonts/'})
      const loaded = await document.fonts.load(`${weight} 36px ${family}`,text)
      if (!fonts.length || !loaded.length) throw Error(`Missing transit font: ${system}`)
    }
  })
  assert.equal(await page.locator('.plate > svg').count(),count)
  await page.screenshot({path:'.pictures/demo.png',fullPage:true})
  await page.getByText('Canvas',{exact:true}).click()
  assert.equal(await page.locator('.plate > canvas').count(),count)
  await page.screenshot({path:'.pictures/canvas.png',fullPage:true})
  await page.setViewportSize({width:380,height:800})
  assert.equal(await page.evaluate(() => document.body.scrollWidth),380)
  assert.deepEqual(errors,[])

  const painted = await page.evaluate(() => new Promise((resolve,reject) => {
    const source = `
      import { draw, loadFonts, measure } from 'http://localhost/dist/index.js'
      import { examples } from 'http://localhost/demo/signs.js'
      const canvas = new OffscreenCanvas(720,360)
      const ctx = canvas.getContext('2d')
      let count = 0
      for (const [id,,signs] of examples) for (const sign of signs) {
        await loadFonts(id,sign,{base:'http://localhost/fonts/'})
        ctx.clearRect(0,0,720,360)
        draw(ctx,id,sign,canvas)
        // The centre of the full drawing may fall between two separate blades.
        const { width, height, plate } = measure(id,sign)
        const y = 180 + (plate.y + plate.height/2 - height/2)*Math.min(720/width,360/height)
        if (!ctx.getImageData(360,y,1,1).data[3]) throw Error('Empty '+id)
        count++
      }
      postMessage(count)
    `
    const url = URL.createObjectURL(new Blob([source],{type:'text/javascript'}))
    const worker = new Worker(url,{type:'module'})
    worker.onmessage = event => resolve(event.data)
    worker.onerror = event => reject(Error(event.message))
  }))
  assert.equal(painted,count)
  await page.goto('http://localhost/signs/index.html')
  const schema = JSON.parse(await page.textContent('script[type="application/ld+json"]'))
  assert.equal(schema.url,await page.getAttribute('link[rel="canonical"]','href'))
  const card = id => page.locator(`#styles label:has(input[value="${id}"])`)
  const cards = examples.length
  await page.waitForFunction(n => document.querySelectorAll('#styles span > svg').length === n,cards)
  assert.match(await card('tokyo').textContent(), /永代通り.*Eitai-dori/)
  assert.match(await card('waikiki').textContent(), /ʻŌHUA/)
  await card('los-angeles-chinatown').click()
  assert.equal(await page.inputValue('#detail'),'大學街')
  assert.equal(await page.inputValue('#third'),'300 W')
  await page.waitForSelector('#save:enabled')
  assert.equal(await page.getAttribute('canvas','aria-label'),'College Street, 大學街, 300 W')
  await card('tokyo').click()
  assert.equal(await page.getAttribute('#street','placeholder'),'永代通り')
  assert.equal(await page.inputValue('#detail'),'Eitai-dori Ave.')
  await page.fill('#street','Sunset Avenue')
  assert.equal(await page.inputValue('#detail'),'')
  await page.waitForFunction(() => document.querySelector('#styles').textContent.includes('Sunset Avenue'))
  assert.equal(await page.locator('#styles span > svg').count(),cards)
  await page.fill('#search','zurich')
  assert.equal(await page.locator('#styles label:visible').count(),1)
  await page.locator('#styles label:visible').click()
  assert.equal(await page.locator('#styles input:checked').inputValue(),'zurich')
  await page.waitForSelector('#save:enabled')
  assert.equal(await page.inputValue('#street'),'Sunset Avenue')
  await page.fill('#street','')
  assert(await page.isChecked('#samples'))
  await page.fill('#search','Jerusalem')
  await page.locator('#styles label:visible').click()
  await page.waitForSelector('#save:enabled')
  assert.equal(await page.inputValue('#third'),'Jaffa Street')
  await page.goto('http://localhost/signs/index.html#mumbai')
  await page.waitForSelector('canvas[aria-label*="Bandra"]')
  assert.match(await page.textContent('#reference'), /Transport Medium/)
  await page.getByLabel('English district').fill('Bandra West')
  await page.waitForSelector('canvas[aria-label*="Bandra West"]')
  await page.reload()
  await page.waitForSelector('#save:enabled')
  assert.equal(await page.locator('#styles input:checked').inputValue(),'mumbai')
  assert.equal(await page.getByLabel('English district').inputValue(),'Bandra (W)')
  await page.fill('#search','Москва')
  assert.equal(await page.locator('#styles label:visible input').inputValue(),'moscow')
  await page.locator('#styles label:visible').click()
  await page.waitForSelector('#save:enabled')
  assert.match(page.url(),/#moscow$/)
  await page.fill('#search','São Paulo')
  assert.equal(await page.locator('#styles label:visible input').inputValue(),'sao-paulo')
  await page.goto('http://localhost/signs/index.html#busan')
  await page.waitForSelector('canvas[aria-label*="Jungang-daero"]')
  assert(await card('korea').locator('input').isChecked())
  await page.fill('#street','Custom Road')
  await page.fill('#street','')
  assert.equal(await page.inputValue('#detail'),'Jungang-daero')
  for (const [id,,choices] of examples.filter(([id]) => ['japan','korea'].includes(id))) {
    for (const sample of choices) {
      await page.goto(`http://localhost/signs/index.html#${sample.slug}`)
      await page.waitForSelector(`canvas[aria-label*="${sample.name2}"]`)
      assert(await card(id).locator('input').isChecked())
      assert.equal(await page.locator('#local option:checked').textContent(),`${sample.city} — ${sample.name}`)
    }
  }
  for (const [query,id,slug] of [['대전','korea','daejeon'],['Osak','japan','osaka'],['横浜市','japan','yokohama']]) {
    await page.fill('#search',query)
    assert.equal(await page.locator('#styles label:visible input').inputValue(),id)
    await card(id).click()
    assert.equal(new URL(page.url()).hash,`#${slug}`)
  }
  await page.click('#sample')
  assert.equal(await page.inputValue('#detail'),'Bashamichi')
  await page.locator('#local select').selectOption({index:2})
  assert.equal(await page.inputValue('#detail'),'Midōsuji')
  assert.equal(await page.evaluate(() => document.body.scrollWidth),380)
  for (const [query,id,slug] of [
    ['Sài Gòn','ho-chi-minh-city','ho-chi-minh-city'], ['हाजीपुर','ahmedabad','hajipur'],
    ['Joburg','cape-town','johannesburg'], ['Léopoldville','generic','kinshasa'],
    ['Tientsin','beijing','tianjin'], ['深圳市','beijing','shenzhen'],
  ]) {
    await page.fill('#search',query)
    await card(id).click()
    assert.equal(new URL(page.url()).hash,`#${slug}`)
    await page.waitForSelector('#save:enabled')
    assert.equal(await page.evaluate(() => document.body.scrollWidth),380)
  }
  assert.equal(await page.inputValue('.fields select'),'E')
  await page.locator('.fields select').selectOption('N')
  await page.fill('#street','Custom Road')
  assert.equal(await page.inputValue('.fields select'),'N')
  await page.fill('#detail','Custom Pinyin')
  await page.waitForSelector('canvas[aria-label*="Custom Pinyin"]')
  await page.goto('http://localhost/signs/index.html#bandung')
  await page.waitForSelector('canvas[aria-label*="Braga"]')
  await page.goto('http://localhost/signs/index.html#shenzhen')
  await page.waitForSelector('canvas[aria-label*="Shennan Dadao"]')
  assert.equal(await page.inputValue('.fields select'),'E')
  const png = page.waitForEvent('download')
  await page.click('#save')
  assert.equal((await png).suggestedFilename(),'shenzhen-sign.png')
  await page.fill('#search','Palo Alto')
  await card('palo-alto').click()
  await page.waitForSelector('canvas[aria-label="University Avenue, 100"]')
  await page.fill('#detail','200')
  await page.waitForSelector('canvas[aria-label="University Avenue, 200"]')
  await page.click('#sample')
  await page.waitForSelector('canvas[aria-label="Emerson Street, 400"]')
  await card('san-jose').click()
  await page.waitForSelector('canvas[aria-label="Homer Avenue"]')
  assert.match(page.url(),/#palo-alto-overhead$/)
  await page.goto('http://localhost/signs/index.html#stanford')
  await page.waitForSelector('canvas[aria-label="Museum Way, 400"]')
  const museum = await page.locator('canvas').evaluate(c => c.toDataURL())
  await page.getByLabel('Block arrow').selectOption('')
  await page.waitForSelector('#save:enabled')
  assert.notEqual(await page.locator('canvas').evaluate(c => c.toDataURL()),museum)
  await page.goto('http://localhost/signs/index.html#new-delhi')
  await page.waitForSelector('canvas[aria-label*="Akbar Road"]')
  const delhi = examples.find(([id]) => id === 'new-delhi')[2][0]
  for (const line of [delhi.name,delhi.name2,delhi.name3,delhi.name4]) {
    assert((await page.getAttribute('canvas','aria-label')).includes(line))
  }
  const download = page.waitForEvent('download')
  await page.click('#save')
  assert.equal((await download).suggestedFilename(),'new-delhi-sign.png')
  await page.click('#transit')
  await page.waitForSelector('canvas[aria-label="Roosevelt, Red Line platform"]')
  await page.getByRole('link',{ name:/Cermak-Chinatown/ }).click()
  await page.waitForSelector('canvas[aria-label="Cermak-Chinatown, Red Line platform"]')
  await page.click('#sample')
  await page.waitForSelector('canvas[aria-label="Roosevelt, Red Line entrance"]')
  await page.fill('#street','Custom Station')
  await page.getByRole('combobox',{name:'Line',exact:true}).selectOption('Green')
  await page.waitForSelector('canvas[aria-label="Custom Station, Green Line entrance"]')
  await page.goto('http://localhost/signs/index.html#chicago-overhead')
  await page.waitForSelector('canvas[aria-label="Red Line: left to 95th/Dan Ryan, Board here, right to Howard"]')
  await page.fill('#detail','North')
  await page.fill('#street','South')
  await page.getByRole('combobox',{name:'Board face'}).selectOption('Reverse')
  await page.waitForSelector('canvas[aria-label="Red Line: left to North, Board here, right to South"]')
  const board = page.waitForEvent('download')
  await page.click('#save')
  assert.equal((await board).suggestedFilename(),'chicago-overhead-sign.png')
  for (const [slug, height, name] of [['berlin-yorckstrasse',240,'Yorckstraße'],['vienna-kagran',300,'Kagran']]) {
    await page.click(`#station-cards a[href="#${slug}"]`)
    await page.waitForSelector(`canvas[aria-label^="${name},"]`)
    assert.equal(await page.locator('.fields select').count(),0)
    await page.fill('#street','Großfeldsiedlung Parchimer Allee')
    await page.waitForSelector('canvas[aria-label^="Großfeldsiedlung Parchimer Allee,"]')
    const download = page.waitForEvent('download')
    await page.click('#save')
    const file = await download
    assert.equal(file.suggestedFilename(),`${slug}-sign.png`)
    const png = await readFile(await file.path())
    assert.equal(png.readUInt32BE(16),2400)
    assert.equal(png.readUInt32BE(20),height)
  }
  assert.equal(await page.evaluate(() => document.body.scrollWidth),380)
  await page.click('#streets')
  await page.waitForSelector('canvas[aria-label*="Akbar Road"]')
  assert.equal(await page.locator('.fields select').count(),0)
  assert.deepEqual(errors,[])
  console.log(`${count} signs in SVG, Canvas and OffscreenCanvas. See .pictures/`)
} finally {
  await browser.close()
}
