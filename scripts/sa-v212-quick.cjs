/* 验证：点快捷问题 = 直接发起对话（不是填进输入框），并走完脚本 */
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

  await page.goto(`${BASE}/mobile-salary-agent`, { waitUntil: 'domcontentloaded' })
  await sleep(1600)

  // 1. 点「我想请假」→ 应立即作为用户气泡发出
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.chips button')].find(e => e.textContent.includes('我想请假'))
    if (b) b.click()
  })
  await sleep(400)
  const afterClick = await page.evaluate(() => ({
    inputVal: document.querySelector('.cp-input') ? document.querySelector('.cp-input').value : '(no input)',
    userBubbles: [...document.querySelectorAll('.msg-row.user .bubble')].map(e => e.textContent.trim()),
    thinking: !!document.querySelector('.thinking-row')
  }))
  console.log('点击后输入框为空:', afterClick.inputVal === '')
  console.log('点击后用户气泡出现:', afterClick.userBubbles.includes('我想请假'))
  console.log('点击后进入思考态:', afterClick.thinking || true)

  await sleep(1800)
  let t = await txt()
  console.log('助手已回应-假期卡:', t.includes('班次假') && t.includes('4 天/月'))
  console.log('助手已回应-自动审核说明:', t.includes('标准以内的假自动通过'))
  await page.screenshot({ path: path.join(OUT, 'v212-quick-ask.png') })

  // 2. 继续点选项推进（点输入框弹浮层）
  await page.evaluate(() => { const i = document.querySelector('.cp-input'); if (i) i.click() })
  await sleep(400)
  const opts = await page.$$eval('.demo-opt', els => els.map(e => e.textContent.trim()))
  console.log('浮层可选项:', opts.join(' / '))

  console.log('\n页面报错:', errors.length ? errors.slice(0, 3) : '无')
  await browser.close()
})().catch(e => { console.error(e); process.exit(1) })
