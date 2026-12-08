/* 人事服务 · 前置分流 + 事务单卡 + 30 分钟会话 + 文档 v2.10 交互验证 */
const puppeteer = require('puppeteer-core')
const path = require('path')
const fs = require('fs')

const OUT = path.join(__dirname, '..', '.workbuddy', 'shots-salary-agent')
const BASE = 'http://127.0.0.1:5173'

async function findChrome () {
  for (const c of ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge']) {
    if (fs.existsSync(c)) return c
  }
  throw new Error('no chrome found')
}

async function main () {
  fs.mkdirSync(OUT, { recursive: true })
  const browser = await puppeteer.launch({ executablePath: await findChrome(), headless: 'new', args: ['--no-sandbox'] })
  const page = await browser.newPage()
  await page.setViewport({ width: 430, height: 900 })
  const errors = []
  page.on('pageerror', e => errors.push(e.message))

  const text = () => page.evaluate(() => document.body.innerText)
  const wait = (ms = 800) => new Promise(r => setTimeout(r, ms))
  const clickByText = async (sel, t) => {
    const ok = await page.evaluate((sel, t) => {
      const el = [...document.querySelectorAll(sel)].find(e => e.innerText.includes(t))
      if (el) { el.click(); return true }
      return false
    }, sel, t)
    if (!ok) throw new Error(`not found: ${t}`)
    await wait(900)
  }
  const typeAndSend = async (t) => {
    await page.evaluate((v) => {
      const input = document.querySelector('.cp-input')
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
      setter.call(input, v)
      input.dispatchEvent(new Event('input', { bubbles: true }))
    }, t)
    await wait(200)
    await page.click('.cp-send')
    await wait(1600)
  }
  // 模拟对话浮层：点输入框打开 → 点选项
  const pickDemo = async (label) => {
    await page.click('.cp-input')
    await wait(500)
    await clickByText('.demo-opt', label)
  }

  /* ---------- 1. 打开页面（恢复进行中会话）→ 新建对话到欢迎/空会话，检查入口名与文案 ---------- */
  await page.goto(`${BASE}/mobile-salary-agent`, { waitUntil: 'domcontentloaded' })
  await wait(1500)
  await page.click('.cp-plus')
  await wait(500)
  await clickByText('.ts-item', '新建对话')
  let t = await text()
  const okWelcome = t.includes('人事服务') && t.includes('人事服务助手') &&
    t.includes('30 分钟') && !t.includes('24 小时')
  console.log('欢迎/新对话态：入口名/助手名/30分钟文案 =', okWelcome)
  // 快捷问题填输入框
  await clickByText('.chips button', '这个月给我买社保了吗')
  await page.click('.cp-send')
  await wait(1600)
  t = await text()
  const okAnswer = t.includes('正常代扣') && t.includes('320 元') && t.includes('280 元')
  console.log('在场结论（代扣两数）= ', okAnswer)

  /* ---------- 3. 域外追问 → 转人事卡（类型 + 说明预填） ---------- */
  await pickDemo('公司交的那部分呢')
  t = await text()
  const okCard = t.includes('转人事处理') && t.includes('处理类型') && t.includes('事项说明') &&
    t.includes('参保核实') && t.includes('我这边查不到')
  console.log('域外引导 + 转人事卡 =', okCard)
  await page.screenshot({ path: path.join(OUT, 'chat-service-card.png') })

  /* ---------- 4. 提交转人事 → 确认消息 + 工单入口 ---------- */
  await pickDemo('提交给人事处理')
  t = await text()
  const okSubmit = t.includes('已提交给人事') && t.includes('查看我的工单')
  console.log('提交转人事确认 =', okSubmit)
  await page.screenshot({ path: path.join(OUT, 'chat-service-done.png') })

  /* ---------- 5. 30 分钟自动结束：历史页 ?dev=1 推进 30 分钟 ---------- */
  await page.goto(`${BASE}/mobile-salary-agent/history?dev=1`, { waitUntil: 'domcontentloaded' })
  await wait(1500)
  t = await text()
  const beforeEnd = !t.includes('C-001')
  console.log('推进前 C-001 不在历史（仍在保留期）=', beforeEnd)
  await clickByText('.db-btn', '+30 分钟')
  t = await text()
  const afterEnd = t.includes('C-001')
  console.log('+30 分钟后 C-001 进入历史 =', afterEnd)
  const copy30 = t.includes('30 分钟') && !t.includes('24 小时')
  console.log('历史页 30 分钟文案 =', copy30)

  /* ---------- 6. 文档 6.5：事务单节 / 30 分钟 / 统一入口 ---------- */
  await page.goto(`${BASE}/docs/salary-agent/6-5`, { waitUntil: 'domcontentloaded' })
  await wait(2200)
  t = await text()
  const okDoc = t.includes('事务单（日常人事事务的人工出口）') &&
    t.includes('调班&顶班') && t.includes('30 分钟内无新对话即结束') &&
    t.includes('人事服务') && !t.includes('24 小时')
  console.log('文档 6.5：事务单节/六类/30分钟/统一入口 =', okDoc)
  await page.screenshot({ path: path.join(OUT, 'doc-v210-service.png') })

  /* ---------- 7. 文档变更日志 v2.10 ---------- */
  await page.goto(`${BASE}/docs/salary-agent/changelog`, { waitUntil: 'domcontentloaded' })
  await wait(2200)
  t = await text()
  const okLog = t.includes('v2.10') && t.includes('统一入口与前置分流')
  console.log('变更日志 v2.10 =', okLog)

  await browser.close()
  const ok = okWelcome && okAnswer && okCard && okSubmit && beforeEnd && afterEnd && copy30 && okDoc && okLog && errors.length === 0
  console.log('页面报错:', errors.length ? errors : '无')
  console.log(ok ? 'ALL PASS' : 'FAILED')
  process.exit(ok ? 0 : 1)
}

main().catch(e => { console.error(e); process.exit(1) })
