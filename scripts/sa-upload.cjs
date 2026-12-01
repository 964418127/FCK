/* 验证：工具栏「上传截图」→ 模拟选图 → 作为带截图的消息发出；取证第三问上传后推进复核 */
const puppeteer = require('puppeteer-core')
const path = require('path')
const fs = require('fs')

const OUT = path.join(__dirname, '..', '.workbuddy', 'shots-salary-agent')
const URL = 'http://localhost:5173/mobile-salary-agent'

async function findChrome () {
  const candidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
  ]
  for (const c of candidates) if (fs.existsSync(c)) return c
  throw new Error('no chrome found')
}
const sleep = ms => new Promise(r => setTimeout(r, ms))

async function openUpload (page) {
  await page.click('.cp-plus')
  await sleep(250)
  await page.$$eval('.ts-item', els => {
    const b = els.find(e => e.textContent.includes('上传截图'))
    if (b) b.click()
  })
  await sleep(300)
}

async function main () {
  fs.mkdirSync(OUT, { recursive: true })
  const browser = await puppeteer.launch({
    executablePath: await findChrome(),
    headless: 'new',
    args: ['--no-sandbox', '--window-size=430,900']
  })
  const page = await browser.newPage()
  await page.setViewport({ width: 430, height: 900 })
  const errors = []
  page.on('pageerror', e => errors.push(`pageerror: ${e.message}`))
  page.on('console', m => { if (m.type() === 'error') errors.push(`console: ${m.text()}`) })

  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 30000 })
  await sleep(2200)

  // 工具栏应含「上传截图」项
  await page.click('.cp-plus')
  await sleep(250)
  const tools = await page.$$eval('.ts-item', els => els.map(e => e.textContent.trim()))
  console.log('工具栏项:', tools)
  await page.screenshot({ path: path.join(OUT, 'chat-tools-upload.png') })

  // 点上传 → 弹选图层
  await page.$$eval('.ts-item', els => {
    const b = els.find(e => e.textContent.includes('上传截图'))
    if (b) b.click()
  })
  await sleep(300)
  const up = await page.evaluate(() => ({
    open: !!document.querySelector('.up-list'),
    files: [...document.querySelectorAll('.up-item .up-name')].map(e => e.textContent.trim()),
    privacy: document.querySelector('.up-privacy')?.textContent.trim()
  }))
  console.log('选图层:', JSON.stringify(up))
  await page.screenshot({ path: path.join(OUT, 'chat-upload-sheet.png') })

  // 选一张截图 → 消息带截图标签发出；当前节点 a2（非取证问），走通用确认
  await page.$$eval('.up-item', els => {
    const b = els.find(e => e.textContent.includes('排班表截图'))
    if (b) b.click()
  })
  await sleep(1300)
  const sent = await page.evaluate(() => ({
    sheetClosed: !document.querySelector('.up-list'),
    shotTags: [...document.querySelectorAll('.chat-scroll .shot-tag')].map(e => e.textContent.trim()),
    lastAgent: [...document.querySelectorAll('.chat-scroll .msg-row.agent .bubble')].slice(-1)[0]?.innerText.trim()
  }))
  console.log('上传后:', JSON.stringify(sent))

  // 走到取证第三问 a5 再上传 → 应推进到 a6（「已核对你上传的记录」）
  // a2 → 点「金额算错了」 → a3 → 点唯一项 → a4 → 点唯一项 → a5
  async function clickOpt (text) {
    await page.$$eval('.demo-opt', (els, t) => {
      const b = els.find(e => e.textContent.includes(t))
      if (b) b.click()
    }, text)
    await sleep(1200)
  }
  // a2 的选项在「模拟对话」浮层里，需先点输入框弹出
  await page.click('.cp-input')
  await sleep(300)
  await clickOpt('金额算错了') // → a3
  await page.click('.cp-input'); await sleep(300)
  await clickOpt('客次提成，11 月') // → a4
  await page.click('.cp-input'); await sleep(300)
  await clickOpt('应该是 28 客次') // → a5

  const atA5 = await page.$$eval('.chat-scroll .msg-row.agent .bubble', els => els.slice(-1)[0]?.innerText.trim())
  console.log('取证第三问:', atA5)

  await openUpload(page)
  await page.$$eval('.up-item', els => {
    const b = els.find(e => e.textContent.includes('订单明细截图'))
    if (b) b.click()
  })
  await sleep(1300)
  const a6 = await page.evaluate(() => ({
    lastAgent: [...document.querySelectorAll('.chat-scroll .msg-row.agent .bubble')].slice(-1)[0]?.innerText.trim(),
    shotCount: document.querySelectorAll('.chat-scroll .shot-tag').length
  }))
  console.log('取证上传后:', JSON.stringify(a6))

  console.log('errors:', errors.length ? errors.join('\n') : 'none')

  const ok =
    tools.includes('上传截图') &&
    up.open && up.files.length === 3 && /脱敏/.test(up.privacy) &&
    sent.sheetClosed && sent.shotTags.some(t => t.includes('排班表截图')) &&
    /截图收到/.test(sent.lastAgent) &&
    /第三问/.test(atA5) &&
    /已核对你上传的记录/.test(a6.lastAgent) && a6.shotCount >= 2 &&
    errors.length === 0
  console.log(ok ? 'RESULT: PASS' : 'RESULT: FAIL')
  await browser.close()
  if (!ok) process.exit(1)
}
main().catch(e => { console.error(e); process.exit(1) })
