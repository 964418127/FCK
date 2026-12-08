/* 验证：模拟问题只在点输入框后弹出，页面不固定显示 */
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

  await page.goto(`${BASE}/mobile-salary-agent`, { waitUntil: 'domcontentloaded' })
  await sleep(1600)

  // 1. 页面不固定显示问题（无 chips / suggest）
  const before = await page.evaluate(() => ({
    chips: document.querySelectorAll('.chips button, .suggest-chip').length,
    hasHello: document.body.innerText.includes('你好，我是人事服务助手'),
    demoOpen: !!document.querySelector('.demo-mask')
  }))
  console.log('页面无固定问题按钮:', before.chips === 0)
  console.log('助手首条消息在:', before.hasHello)
  console.log('初始无浮层:', !before.demoOpen)
  await page.screenshot({ path: path.join(OUT, 'v213-welcome-clean.png') })

  // 2. 点输入框 → 弹出模拟问题
  await page.evaluate(() => { const i = document.querySelector('.cp-input'); if (i) i.click() })
  await sleep(500)
  const after = await page.evaluate(() => ({
    maskOpen: !!document.querySelector('.demo-mask'),
    opts: [...document.querySelectorAll('.demo-opt')].map(e => e.textContent.trim())
  }))
  console.log('点输入框弹出浮层:', after.maskOpen)
  console.log('浮层内问题数:', after.opts.length, '|', after.opts.join(' / '))
  await page.screenshot({ path: path.join(OUT, 'v213-demo-open.png') })

  // 3. 点其中一句 → 直接发起对话
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.demo-opt')].find(e => e.textContent.includes('请假'))
    if (b) b.click()
  })
  await sleep(2000)
  const after2 = await page.evaluate(() => ({
    maskOpen: !!document.querySelector('.demo-mask'),
    userBubbles: [...document.querySelectorAll('.msg-row.user .bubble')].map(e => e.textContent.trim()),
    text: document.body.innerText
  }))
  console.log('点后浮层关闭:', !after2.maskOpen)
  console.log('点后成为用户消息:', after2.userBubbles.includes('我想请假'))
  console.log('助手已回假期卡:', after2.text.includes('班次假'))
  await page.screenshot({ path: path.join(OUT, 'v213-after-ask.png') })

  console.log('\n页面报错:', errors.length ? errors.slice(0, 3) : '无')
  await browser.close()
})().catch(e => { console.error(e); process.exit(1) })
