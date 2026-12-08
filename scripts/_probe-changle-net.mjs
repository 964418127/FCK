/**
 * 一次性：登录常乐系统 → 抓排班策略页的网络请求，找出超时/跨域的接口
 */
import puppeteer from 'puppeteer-core'

const sleep = ms => new Promise(r => setTimeout(r, ms))
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--window-size=1440,1000']
})

try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 2 })
  page.on('dialog', d => d.dismiss().catch(() => {}))

  page.on('requestfailed', req => {
    console.log('[FAIL]', req.method(), req.url(), '|', req.failure()?.errorText)
  })
  page.on('response', res => {
    if (res.status() >= 400 || res.status() === 0) {
      console.log('[HTTP ' + res.status() + ']', res.request().method(), res.url())
    }
  })
  page.on('console', msg => {
    const t = msg.text()
    if (t.includes('CORS') || t.includes('Access-Control') || t.includes('Cross-Origin')) {
      console.log('[CONSOLE-CORS]', t)
    }
  })

  await page.goto('http://192.168.110.238:8888/#/login', { waitUntil: 'networkidle2', timeout: 30000 })
  await sleep(1500)
  await page.type('input[placeholder="用户名"]', '110506', { delay: 30 })
  await page.type('input[placeholder="密码"]', 'wg17608150647', { delay: 30 })
  await sleep(300)
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('登录'))
    if (btn) btn.click()
  })
  await sleep(3000)

  console.log('===== 进入排班策略页 =====')
  await page.goto('http://192.168.110.238:8888/#/PartTimeManagerScheduling', { waitUntil: 'networkidle2', timeout: 30000 })
  await sleep(6000)
  await page.screenshot({ path: '/tmp/ptms-network.png' })
  console.log('[done]')
} finally {
  await browser.close()
}
