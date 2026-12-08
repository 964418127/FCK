/* 原型五类场景改造验证：对话页场景脚本 / 人事聊天通道 / 员工侧事项 / PC 列表 */
const puppeteer = require('puppeteer-core')
const path = require('path')
const OUT = path.join(__dirname, '../.workbuddy/shots-salary-agent')
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE = 'http://127.0.0.1:5173'
const sleep = ms => new Promise(r => setTimeout(r, ms))

;(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 1000 })
  const errors = []
  page.on('pageerror', e => errors.push(String(e)))

  const txt = () => page.evaluate(() => document.body.innerText)
  const clickText = async (sel, t) => {
    await page.$$eval(sel, (els, t) => {
      const b = els.find(e => e.textContent.includes(t))
      if (b) b.click()
    }, t)
  }

  /* 1. 对话页：请假分支（展示假期余额 + 超名额转审核）
     注意：进入页会恢复进行中的会话，须先「新建对话」回到欢迎态才能点快捷问题 */
  await page.goto(`${BASE}/mobile-salary-agent`, { waitUntil: 'domcontentloaded' })
  await sleep(1200)
  await page.evaluate(() => { const b = document.querySelector('.cp-plus'); if (b) b.click() })
  await sleep(400)
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.ts-item')].find(e => e.textContent.includes('新建对话'))
    if (b) b.click()
  })
  await sleep(900)
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.chips button')].find(e => e.textContent.includes('我想请假'))
    if (b) b.click()
  })
  await sleep(1200)
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.cp-send')][0]
    if (b) b.click()
  })
  await sleep(1600)
  let t = await txt()
  console.log('请假分支-假期余额卡:', t.includes('班次假') && t.includes('4 天/月'))
  console.log('请假分支-标准内自动说明:', t.includes('标准以内的假自动通过'))

  // 点选项：12月3日请假 → 超出名额转人事
  await page.evaluate(() => {
    const i = document.querySelector('.cp-input'); if (i) i.click()
  })
  await sleep(300)
  await clickText('.demo-opt', '12 月 3 日请一天班次假')
  await sleep(1500)
  t = await txt()
  console.log('请假-超名额需审核:', t.includes('名额已经满了'))
  console.log('请假-说明审核在假勤系统:', t.includes('假勤系统'))

  // 转给人事
  await page.evaluate(() => { const i = document.querySelector('.cp-input'); if (i) i.click() })
  await sleep(300)
  await clickText('.demo-opt', '转给人事')
  await sleep(1500)
  t = await txt()
  console.log('请假-转人事成功:', t.includes('已提交给人事'))
  await page.screenshot({ path: path.join(OUT, 'v211-leave-flow.png') })

  /* 2. 特殊联系：月限 1 次提示 */
  await page.goto(`${BASE}/mobile-salary-agent`, { waitUntil: 'domcontentloaded' })
  await sleep(1000)
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.cp-plus')][0]; if (b) b.click()
  })
  await sleep(400)
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.ts-item')].find(e => e.textContent.includes('新建对话'))
    if (b) b.click()
  })
  await sleep(800)
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('.chips button')].find(e => e.textContent.includes('别的事'))
    if (b) b.click()
  })
  await sleep(500)
  await page.evaluate(() => { const b = document.querySelector('.cp-send'); if (b) b.click() })
  await sleep(1600)
  t = await txt()
  console.log('特殊联系-月限1次提示:', t.includes('每月可以提交 1 次'))
  console.log('特殊联系-引导发内容含图:', t.includes('截图') || t.includes('图片'))
  await page.screenshot({ path: path.join(OUT, 'v211-special.png') })

  /* 3. 人事侧：聊天通道 + 分组 */
  await page.goto(`${BASE}/mobile-salary-agent/hr`, { waitUntil: 'domcontentloaded' })
  await sleep(1200)
  t = await txt()
  console.log('人事侧-标题:', t.includes('事务与工单处理'))
  // 只看分组标题（.section-title）的顺序，避开顶部说明文字里同名关键词
  const groupOrder = await page.$$eval('.section-title', els => els.map(e => e.textContent.trim()))
  const idx = (kw) => groupOrder.findIndex(s => s.includes(kw))
  const orderOk = idx('调班') > -1 && idx('调班') < idx('请假') && idx('请假') < idx('薪酬')
  console.log('人事侧-大类分组顺序:', orderOk, '| 实际分组:', groupOrder.join(' → '))
  // 特殊联系种子是已结案 → 落在已结案区；未结案时才出现「单列·月限1次」分组标题
  console.log('人事侧-特殊联系可见:', t.includes('特殊联系'))
  // 打开第一条（调班顶班）接单
  await page.evaluate(() => { const b = document.querySelector('.ticket-card'); if (b) b.click() })
  await sleep(600)
  t = await txt()
  const hasTake = t.includes('接单并开启沟通通道')
  console.log('人事侧-接单按钮:', hasTake)
  if (hasTake) {
    await clickText('.act-btn', '接单并开启沟通通道')
    await sleep(600)
    t = await txt()
    console.log('人事侧-通道输入框出现:', t.includes('沟通通道（只聊本单事由）'))
    console.log('人事侧-关闭/标记完成按钮:', t.includes('标记处理完成') && t.includes('关闭工单'))
    // 发一条消息
    await page.evaluate(() => {
      const ta = document.querySelector('.reply-input')
      if (ta) {
        ta.value = '收到，我协调一下同门店的班次安排。'
        ta.dispatchEvent(new Event('input', { bubbles: true }))
      }
    })
    await sleep(300)
    await clickText('.act-btn', '发送')
    await sleep(600)
    t = await txt()
    console.log('人事侧-消息发出:', t.includes('我协调一下同门店'))
    await page.screenshot({ path: path.join(OUT, 'v211-hr-channel.png') })
  }

  /* 4. 员工侧：事项与工单 */
  await page.goto(`${BASE}/mobile-salary-agent/tickets`, { waitUntil: 'domcontentloaded' })
  await sleep(1200)
  t = await txt()
  console.log('员工侧-标题:', t.includes('我的事项与工单'))
  console.log('员工侧-双额度:', t.includes('本月薪酬工单额度') && t.includes('特殊联系'))
  console.log('员工侧-场景标签:', t.includes('调班&顶班') || t.includes('请假'))
  await page.screenshot({ path: path.join(OUT, 'v211-my-entries.png') })

  /* 5. PC 列表 */
  await page.goto(`${BASE}/salary-agent-tickets`, { waitUntil: 'domcontentloaded' })
  await sleep(1400)
  t = await txt()
  console.log('PC-标题:', t.includes('事务与工单列表'))
  console.log('PC-场景筛选:', t.includes('场景'))
  console.log('PC-五类场景统计条:', t.includes('特殊联系'))
  await page.screenshot({ path: path.join(OUT, 'v211-pc-list.png') })

  console.log('\n页面报错:', errors.length ? errors.slice(0, 3) : '无')
  await browser.close()
})().catch(e => { console.error(e); process.exit(1) })
