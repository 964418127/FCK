/**
 * 一次性：登录常乐管理系统 → 跳转非全排班管理页 → 截图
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
  console.log('[after-login]', page.url())

  await page.goto('http://192.168.110.238:8888/#/PartTimeManagerScheduling', { waitUntil: 'networkidle2', timeout: 30000 })
  await sleep(2500)
  console.log('[final-url]', page.url())
  await page.screenshot({ path: '/tmp/ptms-logged-in.png', fullPage: false })
  console.log('[shot] /tmp/ptms-logged-in.png')
} finally {
  await browser.close()
}
