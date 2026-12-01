/* 验证：点击输入框才弹出「模拟对话」浮层；选项从对话流移除；点选项即发送并收起（种子会话停在 a2） */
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

  // 默认态：浮层未出现，输入框为空
  const before = await page.evaluate(() => ({
    maskOpen: !!document.querySelector('.demo-mask'),
    optsInChat: document.querySelectorAll('.chat-scroll .opt-group').length,
    inputValue: document.querySelector('.cp-input')?.value
  }))
  console.log('默认态:', JSON.stringify(before))
  await page.screenshot({ path: path.join(OUT, 'chat-demo-default.png') })

  // 点输入框 → 浮层弹出
  await page.click('.cp-input')
  await sleep(400)
  const opened = await page.evaluate(() => {
    const mask = document.querySelector('.demo-mask')
    return {
      maskOpen: !!mask,
      flag: mask?.querySelector('.demo-flag')?.textContent.trim(),
      opts: mask ? [...mask.querySelectorAll('.demo-opt')].map(e => e.textContent.trim()) : []
    }
  })
  console.log('点输入框后:', JSON.stringify(opened))
  await page.screenshot({ path: path.join(OUT, 'chat-demo-open.png') })

  // 输入路径：浮层开着时打字 → 自动收起、输入框有值
  await page.type('.cp-input', '常乐豆')
  await sleep(200)
  const typed = await page.evaluate(() => ({
    maskOpen: !!document.querySelector('.demo-mask'),
    inputValue: document.querySelector('.cp-input')?.value
  }))
  console.log('打字后:', JSON.stringify(typed))

  // 清空输入框，重新点开浮层，点选项「金额算错了」→ 收起浮层 + 推进脚本
  await page.$eval('.cp-input', el => { el.value = ''; el.dispatchEvent(new Event('input', { bubbles: true })) })
  await page.click('.cp-input')
  await sleep(300)
  await page.$$eval('.demo-opt', els => {
    const b = els.find(e => e.textContent.includes('金额算错了'))
    if (b) b.click()
  })
  await sleep(1300)
  const after = await page.evaluate(() => ({
    maskOpen: !!document.querySelector('.demo-mask'),
    userTail: [...document.querySelectorAll('.chat-scroll .msg-row.user .bubble')].slice(-1)[0]?.textContent.trim()
  }))
  console.log('点选项后:', JSON.stringify(after))

  console.log('errors:', errors.length ? errors.join('\n') : 'none')

  const ok =
    before.maskOpen === false && before.optsInChat === 0 && before.inputValue === '' &&
    opened.maskOpen === true && opened.flag === '模拟对话' &&
    opened.opts.includes('金额算错了') && opened.opts.includes('规则不合理') &&
    typed.maskOpen === false && typed.inputValue === '常乐豆' &&
    after.maskOpen === false && after.userTail === '金额算错了' &&
    errors.length === 0
  console.log(ok ? 'RESULT: PASS' : 'RESULT: FAIL')
  await browser.close()
  if (!ok) process.exit(1)
}
main().catch(e => { console.error(e); process.exit(1) })
