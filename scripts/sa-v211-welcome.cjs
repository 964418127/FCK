/* 验证：冷启动进入对话页给欢迎态（五类场景），不再是旧薪酬会话；移动菜单名已改 */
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

  // 1. 冷启动直接进对话页
  await page.goto(`${BASE}/mobile-salary-agent`, { waitUntil: 'domcontentloaded' })
  await sleep(1600)
  let t = await page.evaluate(() => document.body.innerText)
  console.log('冷启动-是否欢迎态:', t.includes('薪酬疑问直接查证'))
  console.log('冷启动-不再是旧薪酬对话:', !t.includes('575 元'))
  const chips = await page.$$eval('.chips button', els => els.map(e => e.textContent.trim()))
  console.log('冷启动-快捷问题:', chips.join(' / '))
  console.log('冷启动-五类齐全:', ['客次提成', '请假', '想调', '离职', '别的事'].every(k => chips.some(c => c.includes(k))))
  await page.screenshot({ path: path.join(OUT, 'v211-welcome.png') })

  // 2. 移动菜单名
  await page.goto(`${BASE}/mobile-menu`, { waitUntil: 'domcontentloaded' })
  await sleep(1400)
  t = await page.evaluate(() => document.body.innerText)
  console.log('移动菜单-事务与工单处理:', t.includes('事务与工单处理'))
  console.log('移动菜单-无旧名薪酬工单处理:', !t.includes('薪酬工单处理'))
  await page.screenshot({ path: path.join(OUT, 'v211-mobile-menu.png') })

  console.log('\n页面报错:', errors.length ? errors.slice(0, 3) : '无')
  await browser.close()
})().catch(e => { console.error(e); process.exit(1) })
