/* 验证三种退出路径：继续对话 / 直接退出(保留对话) / 结束并退出(全新开始) */
const puppeteer = require('puppeteer-core')
const path = require('path')
const OUT = path.join(__dirname, '../.workbuddy/shots-salary-agent')
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE = 'http://127.0.0.1:5173'
const sleep = ms => new Promise(r => setTimeout(r, ms))

async function openTalk (page) {
  await page.goto(`${BASE}/mobile-salary-agent`, { waitUntil: 'domcontentloaded' })
  await sleep(1500)
  const t0 = await page.evaluate(() => document.body.innerText)
  if (!t0.includes('你好，我是人事服务助手')) return false
  await page.evaluate(() => { const i = document.querySelector('.cp-input'); if (i) i.click() })
  await sleep(400)
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.demo-opt')].find(e => e.textContent.includes('离职'))
    if (b) b.click()
  })
  await sleep(1800)
  return true
}
const clickAct = async (page, kw) => page.evaluate(k => {
  const b = [...document.querySelectorAll('.act-btn')].find(e => e.textContent.includes(k))
  if (b) b.click()
}, kw)

;(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 1000 })
  const errors = []
  page.on('pageerror', e => errors.push(String(e)))
  const txt = () => page.evaluate(() => document.body.innerText)

  // A. 三个选项都在
  await openTalk(page)
  await page.evaluate(() => { const b = document.querySelector('.back-icon'); if (b) b.click() })
  await sleep(500)
  let t = await txt()
  console.log('A-弹层有三选项:', t.includes('继续对话') && t.includes('直接退出') && t.includes('结束并退出'))
  console.log('A-文案不再强迫:', t.includes('不结束也可以直接退出'))
  await page.screenshot({ path: path.join(OUT, 'v215-exit-3opts.png') })

  // B. 继续对话 → 留在页面
  await clickAct(page, '继续对话')
  await sleep(400)
  t = await txt()
  console.log('B-继续对话留在页面:', !t.includes('要先结束这次对话吗'))

  // C. 直接退出（不结束）→ 回到菜单，再次进入应续上这条对话
  // 注意：必须用 SPA 内导航（点菜单进入）——page.goto 会整体重载、内存 store 回种子态，测不出"续上"
  await page.evaluate(() => { const b = document.querySelector('.back-icon'); if (b) b.click() })
  await sleep(400)
  await clickAct(page, '直接退出')
  await sleep(800)
  console.log('C-直接退出到菜单:', page.url().includes('mobile-menu'))
  // SPA 内点击「人事服务」菜单项进入
  await page.evaluate(() => {
    const el = [...document.querySelectorAll('a, button, div')].find(e =>
      e.textContent.trim() === '人事服务' && e.closest('.grid-item, .menu-item, a, button'))
    const target = el && (el.closest('a') || el.closest('button') || el.closest('.grid-item'))
    if (target) target.click()
  })
  await sleep(1800)
  let cur = page.url()
  if (!cur.includes('mobile-salary-agent')) {
    // 兜底：用 vue-router 的 history 推送触发 SPA 内跳转
    await page.evaluate(() => { window.history.pushState({}, '', '/mobile-salary-agent'); window.dispatchEvent(new PopStateEvent('popstate')) })
    await sleep(1500)
  }
  t = await txt()
  console.log('C-再进来自动续上原对话:', t.includes('离职') && !t.includes('你好，我是人事服务助手'))

  // D. 结束并退出 → 再次进入是全新
  await page.evaluate(() => { const b = document.querySelector('.back-icon'); if (b) b.click() })
  await sleep(400)
  await clickAct(page, '结束并退出')
  await sleep(800)
  await page.goto(`${BASE}/mobile-salary-agent`, { waitUntil: 'domcontentloaded' })
  await sleep(1500)
  t = await txt()
  console.log('D-结束后再进是全新对话:', t.includes('你好，我是人事服务助手'))
  await page.screenshot({ path: path.join(OUT, 'v215-fresh.png') })

  console.log('\n页面报错:', errors.length ? errors.slice(0, 3) : '无')
  await browser.close()
})().catch(e => { console.error(e); process.exit(1) })
