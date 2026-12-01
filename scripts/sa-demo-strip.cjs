/* 验证：模拟对话选项从对话流移到底部「模拟对话」条（种子会话已停在 a2 节点） */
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

  const demoLabels = await page.$$eval('.demo-opt', els => els.map(e => e.textContent.trim()))
  console.log('模拟对话选项:', demoLabels)

  // 断言：选项在 demo-strip 内；对话流里不再有 opt-group / demo-opt；输入框为空且可输入
  const check = await page.evaluate(() => {
    const strip = document.querySelector('.demo-strip')
    const chatScroll = document.querySelector('.chat-scroll')
    const input = document.querySelector('.cp-input')
    return {
      stripExists: !!strip,
      stripFlag: strip ? strip.querySelector('.demo-flag')?.textContent.trim() : null,
      stripTip: strip ? strip.querySelector('.demo-tip')?.textContent.trim() : null,
      optsInStrip: strip ? strip.querySelectorAll('.demo-opt').length : 0,
      optsInChat: chatScroll ? chatScroll.querySelectorAll('.opt-group').length : 0,
      demoOptInChat: chatScroll ? chatScroll.querySelectorAll('.demo-opt').length : 0,
      inputValue: input ? input.value : null,
      inputPlaceholder: input ? input.placeholder : null
    }
  })
  console.log('断言:', JSON.stringify(check, null, 2))
  await page.screenshot({ path: path.join(OUT, 'chat-demo-strip.png') })

  // 验证点击模拟对话选项仍能推进（点「金额算错了」后选项区切换）
  if (demoLabels.includes('金额算错了')) {
    await page.$$eval('.demo-opt', els => {
      const b = els.find(e => e.textContent.includes('金额算错了'))
      if (b) b.click()
    })
    await sleep(1200)
    const afterLabels = await page.$$eval('.demo-opt', els => els.map(e => e.textContent.trim()))
    console.log('点击后选项:', afterLabels)
    check.clickAdvances = afterLabels.some(t => t.includes('客次提成，11 月'))
  }

  console.log('errors:', errors.length ? errors.join('\n') : 'none')

  const ok = check.stripExists && check.stripFlag === '模拟对话' &&
    check.optsInStrip === 2 && check.optsInChat === 0 &&
    check.demoOptInChat === 0 && check.inputValue === '' &&
    demoLabels.includes('金额算错了') && demoLabels.includes('规则不合理') &&
    check.clickAdvances === true && errors.length === 0
  console.log(ok ? 'RESULT: PASS' : 'RESULT: FAIL')
  await browser.close()
  if (!ok) process.exit(1)
}
main().catch(e => { console.error(e); process.exit(1) })
