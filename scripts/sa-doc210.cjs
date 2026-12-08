/* 文档 v2.10 全章串讲验证：菜单改名 / 第5章总图四步+双出口 / 6.1-6.4 同步 / SVG 无溢出
 * 每个文档页用独立 browser 实例，规避 dev server 连续 SPA 导航渲染不稳定的验证层问题。 */
const puppeteer = require('puppeteer-core')
const path = require('path')
const fs = require('fs')

const OUT = path.join(__dirname, '..', '.workbuddy', 'shots-salary-agent')
const BASE = 'http://127.0.0.1:5173'
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

const sleep = (ms) => new Promise(r => setTimeout(r, ms))

async function openDoc (route) {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 1000 })
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  await page.goto(`${BASE}${route}`, { waitUntil: 'domcontentloaded', timeout: 60000 })
  // 轮询直到章节正文出现（gate + SPA 首屏需要时间）
  let bodyText = ''
  for (let i = 0; i < 20; i++) {
    bodyText = await page.evaluate(() => document.body.innerText)
    if (bodyText.length > 200) break
    await sleep(400)
  }
  return { browser, page, errors, text: bodyText }
}

async function check (label, route, needles, screenshot) {
  const { browser, page, errors, text } = await openDoc(route)
  const ok = needles.every(n => text.includes(n)) && errors.length === 0
  console.log(`${label} =`, ok, '| 文本长度', text.length)
  if (screenshot) await page.screenshot({ path: path.join(OUT, screenshot), fullPage: true })
  await browser.close()
  return ok
}

async function main () {
  fs.mkdirSync(OUT, { recursive: true })
  const results = {}

  results.menuRenamed = await check('文档中心菜单/目录改名【人事服务】', '/docs', ['人事服务'])
  // 目录里不应再有旧文档名
  {
    const { browser, text } = await openDoc('/docs')
    results.noOldName = !text.includes('薪酬查询 Agent')
    await browser.close()
    console.log('文档中心无旧名「薪酬查询 Agent」=', results.noOldName)
  }

  results.versionDoc = await check('版本信息文档名与 v2.10', '/docs/salary-agent/version', ['人事服务 · 产品需求说明', 'v2.10'])

  /* 第5章：正文 + 双出口 + SVG 视口 */
  {
    const { browser, page, text } = await openDoc('/docs/salary-agent/scope')
    results.scopeText = ['前置分流', '域外事务单链路', '六类固定枚举', '争议升级链路', 'v2.10'].every(n => text.includes(n))
    console.log('5.1 正文四步+双出口+v2.10 =', results.scopeText, '| 文本长度', text.length)
    const svg = await page.evaluate(() => {
      const s = document.querySelector('svg.doc-svg')
      if (!s) return null
      const vb = (s.getAttribute('viewBox') || '').split(/\s+/).map(Number)
      let maxY = 0
      s.querySelectorAll('text,rect,line').forEach(e => { const b = e.getBBox(); maxY = Math.max(maxY, b.y + b.height) })
      return { vbH: vb[3] || 0, maxY: Math.round(maxY) }
    })
    results.svgFit = svg && svg.maxY <= svg.vbH + 2
    console.log('5.1 SVG viewBox/内容高度 =', JSON.stringify(svg), '无溢出=', results.svgFit)
    results.scopeDo = ['前置分流（域判定）', '事务单（域外出口）'].every(n => text.includes(n))
    console.log('5.3 做表加前置分流/事务单两行 =', results.scopeDo)
    await page.screenshot({ path: path.join(OUT, 'doc-v210-scope.png'), fullPage: true })
    await browser.close()
  }

  results.s61 = await check('6.1 取数通道前置边界', '/docs/salary-agent/6-1', ['域外问题不进取数通道'])
  results.s62 = await check('6.2 员工侧表达新纪律', '/docs/salary-agent/6-2', ['域外只引导、不解读'])
  results.s63 = await check('6.3 兜底表域外行', '/docs/salary-agent/6-3', ['非薪酬域问题'])
  results.s64 = await check('6.4 求证链边界域外行', '/docs/salary-agent/6-4', ['域外问题不进链路'])
  results.s65 = await check('6.5 主动通道两条+事务单节', '/docs/salary-agent/6-5', ['员工侧主动通道（两条，均经入口）', '事务单（日常人事事务的人工出口）'])

  const ok = Object.values(results).every(Boolean)
  console.log(ok ? 'ALL PASS' : 'FAILED')
  process.exit(ok ? 0 : 1)
}

main().catch(e => { console.error(e); process.exit(1) })
