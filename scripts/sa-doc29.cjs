/* 验证 v2.9：6.3 兜底表新增「常乐豆政策/标准查询」行 + 版本页已 bump */
const puppeteer = require('puppeteer-core')
const path = require('path')
const fs = require('fs')

const OUT = path.join(__dirname, '..', '.workbuddy', 'shots-salary-agent')

async function findChrome () {
  const candidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
  ]
  for (const c of candidates) if (fs.existsSync(c)) return c
  throw new Error('no chrome found')
}
const sleep = ms => new Promise(r => setTimeout(r, ms))

async function main () {
  fs.mkdirSync(OUT, { recursive: true })
  const browser = await puppeteer.launch({
    executablePath: await findChrome(),
    headless: 'new',
    args: ['--no-sandbox', '--window-size=1280,900']
  })
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', e => errors.push(`pageerror: ${e.message}`))

  // 6.3 兜底节
  await page.goto('http://localhost:5173/docs/salary-agent/6-3', { waitUntil: 'domcontentloaded', timeout: 30000 })
  await sleep(2200)
  const fallback = await page.evaluate(() => {
    const sec = document.querySelector('#sa-63-fallback')
    if (!sec) return { found: false }
    const rows = [...sec.querySelectorAll('tbody tr')].map(tr => tr.innerText.replace(/\s+/g, ' '))
    return {
      found: true,
      rowTexts: rows,
      hasPolicyRow: rows.some(t => t.includes('常乐豆政策 / 标准查询') && t.includes('12 月的常乐豆标准')),
      hasFutureLine: rows.some(t => t.includes('未来月份还没有结算，查不了') && t.includes('未来月份（业务未发生）仍不做'))
    }
  })
  console.log('6.3 兜底节:', JSON.stringify(fallback, null, 2))
  await page.evaluate(() => document.querySelector('#sa-63-fallback')?.scrollIntoView())
  await sleep(400)
  await page.screenshot({ path: path.join(OUT, 'doc-v29-fallback.png') })

  // 版本页 + 变更日志页
  await page.goto('http://localhost:5173/docs/salary-agent/version', { waitUntil: 'domcontentloaded', timeout: 30000 })
  await sleep(2200)
  const okVer = await page.evaluate(() => {
    const t = document.body.innerText
    return t.includes('v2.9') && t.includes('2026-12-01')
  })
  console.log('版本页 v2.9/2026-12-01:', okVer)
  await page.goto('http://localhost:5173/docs/salary-agent/changelog', { waitUntil: 'domcontentloaded', timeout: 30000 })
  await sleep(2200)
  const okLog = await page.evaluate(() => {
    const t = document.body.innerText
    return t.includes('v2.9') && t.includes('常乐豆政策 / 标准查询')
  })
  console.log('变更日志 v2.9 行:', okVer)

  console.log('errors:', errors.length ? errors.join('\n') : 'none')
  const ok = fallback.found && fallback.hasPolicyRow && fallback.hasFutureLine && okVer && okLog && errors.length === 0
  console.log(ok ? 'RESULT: PASS' : 'RESULT: FAIL')
  await browser.close()
  if (!ok) process.exit(1)
}
main().catch(e => { console.error(e); process.exit(1) })
