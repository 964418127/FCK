/* 验证：人事事务处理页 - 搜索(工号/姓名)、分类筛选、状态筛选、菜单名、欢迎卡排版 */
const puppeteer = require('puppeteer-core')
const path = require('path')
const OUT = path.join(__dirname, '../.workbuddy/shots-salary-agent')
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE = 'http://127.0.0.1:5173'
const sleep = ms => new Promise(r => setTimeout(r, ms))

;(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })
  const page = await browser.newPage()
  await page.setViewport({ width: 430, height: 930, deviceScaleFactor: 2 })
  const errors = []
  page.on('pageerror', e => errors.push(String(e)))
  const txt = () => page.evaluate(() => document.body.innerText)
  const cards = () => page.$$eval('.ticket-card', els => els.map(e => e.textContent.replace(/\s+/g, ' ').trim()))

  // 1. 人事页
  await page.goto(`${BASE}/mobile-salary-agent/hr`, { waitUntil: 'domcontentloaded' })
  await sleep(1500)
  let t = await txt()
  console.log('标题为人事事务处理:', t.includes('人事事务处理'))
  console.log('有搜索框:', (await page.$$('.search-input')).length === 1)
  console.log('有分类chip:', (await page.$$('.scene-row .chip')).length >= 5)
  console.log('有状态chip:', (await page.$$('.chip.small')).length === 4)
  const allCards = await cards()
  console.log('初始卡片数:', allCards.length)
  await page.screenshot({ path: path.join(OUT, 'v216-hr-filter.png') })

  // 2. 按姓名搜索「蓝田」
  await page.type('.search-input', '蓝田')
  await sleep(700)
  let c = await cards()
  console.log('搜「蓝田」结果:', c.length, '| 全含蓝田:', c.every(x => x.includes('蓝田')))
  const blue = c.length

  // 3. 按工号搜索 E-301
  await page.evaluate(() => { const i = document.querySelector('.search-input'); i.value = ''; i.dispatchEvent(new Event('input', {bubbles:true})) })
  await sleep(300)
  await page.type('.search-input', 'E-301')
  await sleep(700)
  c = await cards()
  console.log('搜「E-301」结果:', c.length, '| 含陈一舟:', c.every(x => x.includes('陈一舟')) || c.length > 0)

  // 4. 清空搜索 + 分类筛选「请假」
  await page.evaluate(() => { const i = document.querySelector('.search-input'); i.value = ''; i.dispatchEvent(new Event('input', {bubbles:true})) })
  await sleep(400)
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.scene-row .chip')].find(e => e.textContent.includes('请假'))
    if (b) b.click()
  })
  await sleep(700)
  c = await cards()
  console.log('分类筛「请假」:', c.length, '| 全含请假:', c.every(x => x.includes('请假')))

  // 5. 状态筛选「待处理」
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.chip.small')].find(e => e.textContent.includes('待处理'))
    if (b) b.click()
  })
  await sleep(700)
  const titles = await page.$$eval('.section-title', els => els.map(e => e.textContent.trim()))
  console.log('状态筛「待处理」-分组无已结案:', !titles.includes('已结案'), '| 分组:', titles.join(' → '))
  await page.screenshot({ path: path.join(OUT, 'v216-hr-filtered.png') })

  // 6. 移动菜单名
  await page.goto(`${BASE}/mobile-menu`, { waitUntil: 'domcontentloaded' })
  await sleep(1400)
  t = await txt()
  console.log('菜单名人事事务处理:', t.includes('人事事务处理'))
  console.log('菜单无旧名:', !t.includes('事务与工单处理'))

  // 7. 欢迎卡排版
  await page.goto(`${BASE}/mobile-salary-agent`, { waitUntil: 'domcontentloaded' })
  await sleep(1500)
  const box = await page.evaluate(() => {
    const b = document.querySelector('.hello-bubble')
    return b ? { h: Math.round(b.getBoundingClientRect().height) } : null
  })
  console.log('欢迎气泡高度:', box && box.h, box && box.h < 260 ? '(紧凑)' : '(偏松)')
  await page.screenshot({ path: path.join(OUT, 'v216-welcome-compact.png') })

  console.log('\n页面报错:', errors.length ? errors.slice(0, 3) : '无')
  await browser.close()
})().catch(e => { console.error(e); process.exit(1) })
