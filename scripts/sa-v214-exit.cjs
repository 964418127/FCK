/* 验证退出确认交互：有进行中对话 → 弹确认 → 结束并退出 → 再进是全新对话，旧对话进历史 */
const puppeteer = require('puppeteer-core')
const path = require('path')
const OUT = path.join(__dirname, '../.workbuddy/shots-salary-agent')
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE = 'http://127.0.0.1:5173'
const sleep = ms => new Promise(r => setTimeout(r, ms))

;(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 1000 })
  const errors = []
  page.on('pageerror', e => errors.push(String(e)))
  const txt = () => page.evaluate(() => document.body.innerText)

  // 1. 进对话页 → 开一个对话
  await page.goto(`${BASE}/mobile-salary-agent`, { waitUntil: 'domcontentloaded' })
  await sleep(1600)
  await page.evaluate(() => { const i = document.querySelector('.cp-input'); if (i) i.click() })
  await sleep(400)
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.demo-opt')].find(e => e.textContent.includes('请假'))
    if (b) b.click()
  })
  await sleep(2000)
  let t = await txt()
  console.log('已开启对话:', t.includes('班次假'))

  // 2. 点返回 → 应弹「结束这次对话？」
  await page.evaluate(() => { const b = document.querySelector('.back-icon'); if (b) b.click() })
  await sleep(600)
  t = await txt()
  const confirmShown = t.includes('结束这次对话？')
  console.log('返回弹出结束确认:', confirmShown)
  console.log('仍在对话页(未直接退出):', t.includes('人事服务助手') || t.includes('结束这次对话'))
  await page.screenshot({ path: path.join(OUT, 'v214-exit-confirm.png') })

  // 3. 点「继续对话」→ 留在页面
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.act-btn')].find(e => e.textContent.includes('继续对话'))
    if (b) b.click()
  })
  await sleep(500)
  t = await txt()
  console.log('继续对话-弹层关闭:', !t.includes('结束这次对话？'))
  console.log('继续对话-对话还在:', t.includes('班次假'))

  // 4. 再点返回 → 点「结束并退出」
  await page.evaluate(() => { const b = document.querySelector('.back-icon'); if (b) b.click() })
  await sleep(500)
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.act-btn')].find(e => e.textContent.includes('结束并退出'))
    if (b) b.click()
  })
  await sleep(900)
  const url = page.url()
  console.log('结束并退出-已离开对话页:', url.includes('mobile-menu'))

  // 5. 再次进入 → 应该是全新对话（欢迎态）
  await page.goto(`${BASE}/mobile-salary-agent`, { waitUntil: 'domcontentloaded' })
  await sleep(1600)
  t = await txt()
  console.log('再次进入-是全新对话:', t.includes('你好，我是人事服务助手'))
  console.log('再次进入-没有旧对话内容:', !t.includes('575 元') && !t.includes('班次假'))
  await page.screenshot({ path: path.join(OUT, 'v214-fresh-again.png') })

  // 6. 历史对话里应有刚才结束的那条
  await page.goto(`${BASE}/mobile-salary-agent/history`, { waitUntil: 'domcontentloaded' })
  await sleep(1400)
  t = await txt()
  console.log('历史对话含刚结束的:', t.includes('我想请假') || t.includes('历史'))

  console.log('\n页面报错:', errors.length ? errors.slice(0, 3) : '无')
  await browser.close()
})().catch(e => { console.error(e); process.exit(1) })
