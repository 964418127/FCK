/* 验证文档：6.5 / 6.6 的功能说明与截图是否真实渲染 */
const puppeteer = require('puppeteer-core')
const path = require('path')
const OUT = path.join(__dirname, '../.workbuddy/shots-salary-agent')
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE = 'http://127.0.0.1:5173'
const sleep = ms => new Promise(r => setTimeout(r, ms))

async function checkPage (p, needles, minImgs) {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage()
    await page.setViewport({ width: 1440, height: 1000 })
    await page.goto(`${BASE}${p}`, { waitUntil: 'domcontentloaded', timeout: 60000 })
    await sleep(2400)
    const text = await page.evaluate(() => document.body.innerText)
    const imgs = await page.$$eval('.doc-screens img', els => els.map(e => ({
      src: e.getAttribute('src') || '', w: e.naturalWidth, h: e.naturalHeight
    })))
    return {
      missing: needles.filter(n => !text.includes(n)),
      imgCount: imgs.length,
      loaded: imgs.filter(i => i.w > 0).length,
      broken: imgs.filter(i => i.w === 0).length,
      ok: needles.every(n => text.includes(n)) && imgs.length >= minImgs && imgs.every(i => i.w > 0)
    }
  } finally { await browser.close() }
}

;(async () => {
  const a = await checkPage('/docs/salary-agent/6-5', [
    '功能入口', '移动端 → 人事 → 人事服务',
    '6.5.1 首屏只放一条消息', '6.5.2 候选问题收在输入框里',
    '6.5.3 请假分支', '6.5.4 特殊联系', '6.5.5 退出'
  ], 5)
  console.log('6.5 =', a.ok ? '通过' : '失败', '| 截图', a.imgCount, '张，加载成功', a.loaded)
  if (a.missing.length) console.log('  缺文字:', a.missing.join(' / '))
  if (a.broken) console.log('  破图:', a.broken)

  const b = await checkPage('/docs/salary-agent/6-6', [
    '移动端 → 人事 → 人事事务处理',
    '6.6.1 人事侧队列', '6.6.2 筛选抽屉', '6.6.3 工单详情',
    '6.6.4 独立聊天页', '6.6.5 员工侧'
  ], 5)
  console.log('6.6 =', b.ok ? '通过' : '失败', '| 截图', b.imgCount, '张，加载成功', b.loaded)
  if (b.missing.length) console.log('  缺文字:', b.missing.join(' / '))
  if (b.broken) console.log('  破图:', b.broken)

  // 截图存档
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage()
    await page.setViewport({ width: 1440, height: 1100 })
    await page.goto(`${BASE}/docs/salary-agent/6-5`, { waitUntil: 'domcontentloaded' })
    await sleep(2400)
    await page.evaluate(() => {
      const el = [...document.querySelectorAll('h2')].find(e => e.textContent.includes('对话页界面'))
      if (el) el.scrollIntoView({ block: 'start' })
    })
    await sleep(600)
    await page.screenshot({ path: path.join(OUT, 'doc-65-chatui.png') })

    await page.goto(`${BASE}/docs/salary-agent/6-6`, { waitUntil: 'domcontentloaded' })
    await sleep(2400)
    await page.evaluate(() => {
      const el = [...document.querySelectorAll('h3')].find(e => e.textContent.includes('6.6.1'))
      if (el) el.scrollIntoView({ block: 'start' })
    })
    await sleep(600)
    await page.screenshot({ path: path.join(OUT, 'doc-66-hr.png') })
  } finally { await browser.close() }

  process.exit(a.ok && b.ok ? 0 : 1)
})().catch(e => { console.error(e); process.exit(1) })
