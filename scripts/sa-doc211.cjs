/* 文档 v2.11 渲染验证：第五章两段式结构 + 菜单名 + 版本页；每页独立 browser 隔离 */
const puppeteer = require('puppeteer-core')
const path = require('path')
const OUT = path.join(__dirname, '../.workbuddy/shots-salary-agent')
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE = 'http://127.0.0.1:5173'
const sleep = ms => new Promise(r => setTimeout(r, ms))

async function checkDoc (pagePath, needles) {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage()
    await page.setViewport({ width: 1440, height: 1000 })
    await page.goto(`${BASE}${pagePath}`, { waitUntil: 'domcontentloaded', timeout: 60000 })
    await sleep(2200)
    const text = await page.evaluate(() => document.body.innerText)
    const got = needles.map(n => ({ n, ok: text.includes(n) }))
    return { len: text.length, got }
  } finally {
    await browser.close()
  }
}

;(async () => {
  const cases = [
    { p: '/docs/salary-agent/scope', name: '第五章', needles: [
      '两段式设计', '5.2 第 1 段·通路：五类场景与殊途同归', '5.3 通道主题边界、队列与关闭',
      '5.4 第 2 段·减量：逐场景拆人事介入点', '调班&顶班', '特殊联系', 'P0 / P1 / P2',
      '24 小时自动关闭', '与场景无关，消息未送达', '非全推拿师'
    ]},
    { p: '/docs/salary-agent/version', name: '版本页', needles: [
      '人事服务 Agent', 'v2.11', '第 1 段五类场景', 'Lacus7'
    ]},
    { p: '/docs/salary-agent/changelog', name: '变更日志', needles: [ 'v2.11', '两段式全局范围' ]},
    { p: '/docs/salary-agent/6-5', name: '6.5', needles: [ '五类固定枚举', '特殊联系月限 1 次', '新聊天通道' ]},
    { p: '/docs/salary-agent/6-6', name: '6.6', needles: [ '接单开聊天通道', '次月新工单' ]}
  ]
  let allOk = true
  for (const c of cases) {
    const r = await checkDoc(c.p, c.needles)
    const fail = r.got.filter(g => !g.ok).map(g => g.n)
    const ok = fail.length === 0 && r.len > 200
    allOk = allOk && ok
    console.log(`${c.name} (文本长度 ${r.len}) = ${ok ? '通过' : '失败'}`)
    if (fail.length) console.log('  缺失:', fail.join(' | '))
  }

  // 文档中心菜单名
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })
  try {
    const page = await browser.newPage()
    await page.goto(`${BASE}/docs`, { waitUntil: 'domcontentloaded', timeout: 60000 })
    await sleep(2200)
    const menuOk = await page.evaluate(() => document.body.innerText.includes('人事服务 Agent'))
    console.log('文档中心菜单名【人事服务 Agent】 =', menuOk)
    allOk = allOk && menuOk
  } finally { await browser.close() }

  console.log(allOk ? '\n全绿' : '\n有失败项')
  process.exit(allOk ? 0 : 1)
})().catch(e => { console.error(e); process.exit(1) })
