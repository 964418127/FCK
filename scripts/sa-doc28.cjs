/* 薪酬查询 Agent 文档 v2.8 · 6.6 新章节与 5.1/6.5/6.2 渲染验证 */
const puppeteer = require('puppeteer-core')
const path = require('path')

const OUT = path.resolve(__dirname, '../.workbuddy/shots-salary-agent')
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const wait = ms => new Promise(r => setTimeout(r, ms))

async function main () {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })
  const page = await browser.newPage()
  await page.setViewport({ width: 1280, height: 1000 })
  const errors = []
  page.on('pageerror', e => errors.push(String(e)))
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })

  const visit = async (url) => {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 })
    await wait(1200)
    return page.evaluate(() => document.body.innerText)
  }

  // 6.6 新章节
  let t = await visit('http://localhost:5199/docs/salary-agent/6-6')
  console.log('6.6 标题在场:', t.includes('6.6 争议升级与薪酬工单'))
  console.log('升级总原则在场:', t.includes('闸门在 Agent 侧') && t.includes('员工确认后才成立'))
  console.log('归因三型在场:', t.includes('误解型') && t.includes('规则不认型'))
  console.log('取证三问在场:', t.includes('问位置') && t.includes('问依据'))
  console.log('闸门条件在场:', t.includes('复核对话 ≥ 2 轮'))
  console.log('预核查只复核不判定:', t.includes('只复核不判定') || t.includes('不改变结论，只出报告'))
  console.log('常乐豆禁升级在场:', t.includes('常乐豆类疑问不开放工单升级'))
  await page.screenshot({ path: path.join(OUT, 'doc-66.png') })

  // 5.1 链路段
  t = await visit('http://localhost:5199/docs/salary-agent/scope')
  console.log('5.1 链路标题在场:', t.includes('争议升级链路'))
  console.log('IM 旁路在场:', t.includes('IM 直聊拦截'))
  console.log('旧人工出口节点已撤:', !t.includes('显式转人工）'))
  console.log('5.3 做表新口径:', t.includes('争议升级与薪酬工单'))
  await page.screenshot({ path: path.join(OUT, 'doc-51.png') })

  // 6.5
  t = await visit('http://localhost:5199/docs/salary-agent/6-5')
  console.log('6.5 IM 控制在场:', t.includes('IM 通道控制') && t.includes('人事 → 员工：可主动'))
  console.log('6.5 会话保留在场:', t.includes('咨询会话的保留与结束') && t.includes('未结案不掐断'))
  console.log('6.5 旧显式转人工已撤:', !t.includes('只提供显式转人工路径'))
  await page.screenshot({ path: path.join(OUT, 'doc-65.png') })

  // 6.2 表达原则
  t = await visit('http://localhost:5199/docs/salary-agent/6-2')
  console.log('6.2 表达原则在场:', t.includes('员工侧表达原则') && t.includes('围墙不预告'))

  // 变更日志与版本
  t = await visit('http://localhost:5199/docs/salary-agent/changelog')
  console.log('变更日志 v2.8 在场:', t.includes('v2.8') && t.includes('争议升级与薪酬工单'))

  console.log('errors:', errors.length ? errors.join('\n') : 'none')
  await browser.close()
}

main().catch(e => { console.error(e); process.exit(1) })
