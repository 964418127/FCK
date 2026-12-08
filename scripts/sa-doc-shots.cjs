/**
 * 人事服务 Agent 文档截图（全量）：按脚本节点逐屏截图，覆盖五类场景完整链路 + 人事侧 + 员工侧。
 * 用法：node scripts/sa-doc-shots.cjs
 * 输出：src/docs/assets/pages/sa-*.png（430×932 @2x = 860×1864 竖版）
 */
const puppeteer = require('puppeteer-core')
const path = require('path')
const fs = require('fs')

const OUT = path.join(__dirname, '../src/docs/assets/pages')
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE = 'http://127.0.0.1:5173'
const sleep = ms => new Promise(r => setTimeout(r, ms))

/** 点输入框弹出模拟对话浮层，选含 kw 的选项 */
async function pick (p, kw, wait = 2000) {
  await p.evaluate(() => { const i = document.querySelector('.cp-input'); if (i) i.click() })
  await sleep(450)
  await p.evaluate(k => {
    const b = [...document.querySelectorAll('.demo-opt')].find(e => e.textContent.includes(k))
    if (b) b.click()
  }, kw)
  await sleep(wait)
}
/** 新建对话回到欢迎态 */
async function newDialog (p) {
  await p.evaluate(() => { const b = document.querySelector('.cp-plus'); if (b) b.click() })
  await sleep(400)
  await p.evaluate(() => {
    const b = [...document.querySelectorAll('.ts-item')].find(e => e.textContent.includes('新建对话'))
    if (b) b.click()
  })
  await sleep(800)
}
/** 点 + 号功能项 */
async function tool (p, label, wait = 1200) {
  await p.evaluate(() => { const b = document.querySelector('.cp-plus'); if (b) b.click() })
  await sleep(400)
  await p.evaluate(l => {
    const b = [...document.querySelectorAll('.ts-item')].find(e => e.textContent.includes(l))
    if (b) b.click()
  }, label)
  await sleep(wait)
}
/** 从欢迎态发起一次提问：点输入框 → 浮层里选含 kw 的候选问题 */
async function ask (p, kw) {
  await p.evaluate(() => { const i = document.querySelector('.cp-input'); if (i) i.click() })
  await sleep(500)
  await p.evaluate(k => {
    const b = [...document.querySelectorAll('.demo-opt')].find(e => e.textContent.includes(k))
    if (b) b.click()
  }, kw)
  await sleep(2200)
}

const shots = [
  /* ---------- 一、对话页基础 ---------- */
  { name: 'sa-01-welcome', url: '/mobile-salary-agent', prep: async () => {} },
  { name: 'sa-02-quick-options', url: '/mobile-salary-agent', prep: async (p) => {
    await p.evaluate(() => { const i = document.querySelector('.cp-input'); if (i) i.click() })
    await sleep(600)
  } },
  { name: 'sa-03-tools', url: '/mobile-salary-agent', prep: async (p) => {
    await p.evaluate(() => { const b = document.querySelector('.cp-plus'); if (b) b.click() })
    await sleep(600)
  } },
  { name: 'sa-04-upload', url: '/mobile-salary-agent', prep: async (p) => { await tool(p, '上传截图') } },

  /* ---------- 二、薪酬：完整求证链（a1 → done，逐步） ---------- */
  { name: 'sa-10-piecework-verify', url: '/mobile-salary-agent', prep: async (p) => { await ask(p, '客次提成') } },
  { name: 'sa-11-attribution', url: '/mobile-salary-agent', prep: async (p) => {
    await ask(p, '客次提成'); await pick(p, '客次提成不对')
  } },
  { name: 'sa-12-evidence-q1', url: '/mobile-salary-agent', prep: async (p) => {
    await ask(p, '客次提成'); await pick(p, '客次提成不对'); await pick(p, '金额算错了')
  } },
  { name: 'sa-13-evidence-q2', url: '/mobile-salary-agent', prep: async (p) => {
    await ask(p, '客次提成'); await pick(p, '客次提成不对'); await pick(p, '金额算错了')
    await pick(p, '11 月 1 日到 11 月 15 日')
  } },
  { name: 'sa-14-evidence-q3', url: '/mobile-salary-agent', prep: async (p) => {
    await ask(p, '客次提成'); await pick(p, '客次提成不对'); await pick(p, '金额算错了')
    await pick(p, '11 月 1 日到 11 月 15 日'); await pick(p, '应该是 28 客次')
  } },
  { name: 'sa-15-evidence-shot', url: '/mobile-salary-agent', prep: async (p) => {
    await ask(p, '客次提成'); await pick(p, '客次提成不对'); await pick(p, '金额算错了')
    await pick(p, '11 月 1 日到 11 月 15 日'); await pick(p, '应该是 28 客次')
    await pick(p, '11-12 我接待了 5 单')
  } },
  { name: 'sa-16-recheck-deviate', url: '/mobile-salary-agent', prep: async (p) => {
    await ask(p, '客次提成'); await pick(p, '客次提成不对'); await pick(p, '金额算错了')
    await pick(p, '11 月 1 日到 11 月 15 日'); await pick(p, '应该是 28 客次')
    await pick(p, '11-12 我接待了 5 单'); await pick(p, '有 1 单是到店后取消')
  } },
  { name: 'sa-17-ticket-offer', url: '/mobile-salary-agent', prep: async (p) => {
    await ask(p, '客次提成'); await pick(p, '客次提成不对'); await pick(p, '金额算错了')
    await pick(p, '11 月 1 日到 11 月 15 日'); await pick(p, '应该是 28 客次')
    await pick(p, '11-12 我接待了 5 单'); await pick(p, '有 1 单是到店后取消')
    await pick(p, '那这 12.5 元怎么办')
  } },
  { name: 'sa-18-ticket-confirm', url: '/mobile-salary-agent', prep: async (p) => {
    await ask(p, '客次提成'); await pick(p, '客次提成不对'); await pick(p, '金额算错了')
    await pick(p, '11 月 1 日到 11 月 15 日'); await pick(p, '应该是 28 客次')
    await pick(p, '11-12 我接待了 5 单'); await pick(p, '有 1 单是到店后取消')
    await pick(p, '那这 12.5 元怎么办'); await pick(p, '确认，提交工单', 1200)
  } },
  { name: 'sa-19-ticket-done', url: '/mobile-salary-agent', prep: async (p) => {
    await ask(p, '客次提成'); await pick(p, '客次提成不对'); await pick(p, '金额算错了')
    await pick(p, '11 月 1 日到 11 月 15 日'); await pick(p, '应该是 28 客次')
    await pick(p, '11-12 我接待了 5 单'); await pick(p, '有 1 单是到店后取消')
    await pick(p, '那这 12.5 元怎么办'); await pick(p, '确认，提交工单', 1200)
    await p.evaluate(() => {
      const b = [...document.querySelectorAll('.act-btn')].find(e => e.textContent.includes('确认提交'))
      if (b) b.click()
    })
    await sleep(1500)
  } },

  /* ---------- 三、常乐豆账户级（b1-b3） ---------- */
  { name: 'sa-20-bean', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '常乐豆')
  } },
  { name: 'sa-21-bean-followup', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '常乐豆')
    await pick(p, '好的')
  } },

  /* ---------- 四、本月预估（f1-f4） ---------- */
  { name: 'sa-25-estimate', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '提成有多少')
  } },
  { name: 'sa-26-estimate-gap', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '提成有多少')
    await pick(p, '预估和实际发放差多少')
  } },

  /* ---------- 五、社保分流（s1-s5） ---------- */
  { name: 'sa-30-social', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '社保')
  } },
  { name: 'sa-31-social-outsource', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '社保')
    await pick(p, '公司交的那部分呢')
  } },
  { name: 'sa-32-social-ticket', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '社保')
    await pick(p, '公司交的那部分呢')
    await pick(p, '提交给人事处理')
  } },

  /* ---------- 六、请假（l1-l5） ---------- */
  { name: 'sa-40-leave-quota', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '请假')
  } },
  { name: 'sa-41-leave-review', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '请假')
    await pick(p, '12 月 3 日')
  } },
  { name: 'sa-42-leave-ticket', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '请假')
    await pick(p, '12 月 3 日')
    await pick(p, '转给人事')
  } },

  /* ---------- 七、调班顶班（h1-h4） ---------- */
  { name: 'sa-50-shift', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '调一下')
  } },
  { name: 'sa-51-shift-ticket', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '调一下')
    await pick(p, '11-28 下午')
  } },

  /* ---------- 八、特殊联系（sp1-sp4） ---------- */
  { name: 'sa-60-special', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '别的事')
  } },
  { name: 'sa-61-special-ticket', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '别的事')
    await pick(p, '储物柜')
  } },

  /* ---------- 九、离职（r1-r4） ---------- */
  { name: 'sa-70-resign', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '离职')
  } },
  { name: 'sa-71-resign-ticket', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '离职')
    await pick(p, '转给人事')
  } },

  /* ---------- 十、退出确认 ---------- */
  { name: 'sa-80-exit-confirm', url: '/mobile-salary-agent', prep: async (p) => {
    await newDialog(p); await ask(p, '请假')
    await p.evaluate(() => { const b = document.querySelector('.back-icon'); if (b) b.click() })
    await sleep(700)
  } },

  /* ---------- 十一、历史与工单 ---------- */
  { name: 'sa-85-history', url: '/mobile-salary-agent/history', prep: async () => {} },
  { name: 'sa-85b-history-detail', url: '/mobile-salary-agent/history', prep: async (p) => {
    await p.evaluate(() => { const c = document.querySelector('.session-card'); if (c) c.click() })
    await sleep(1200)
  } },
  { name: 'sa-86-my-tickets', url: '/mobile-salary-agent/tickets', prep: async () => {} },
  { name: 'sa-87-my-ticket-detail', url: '/mobile-salary-agent/tickets', prep: async (p) => {
    await p.evaluate(() => { const c = document.querySelector('.ticket-card'); if (c) c.click() })
    await sleep(800)
  } },
  /* 员工侧薪酬工单详情（三件套：主张 / 证据 / 复核 / 答复） */
  { name: 'sa-88-my-ticket-salary', url: '/mobile-salary-agent/tickets', prep: async (p) => {
    await p.evaluate(() => {
      const c = [...document.querySelectorAll('.ticket-card')].find(e => e.textContent.includes('保底补差') || e.textContent.includes('客次提成单价'))
      if (c) c.click()
    })
    await sleep(900)
  } },
  /* 成单后「查看我的工单」跳转 */
  { name: 'sa-89-ticket-jump', url: '/mobile-salary-agent', prep: async (p) => {
    await ask(p, '客次提成'); await pick(p, '客次提成不对'); await pick(p, '金额算错了')
    await pick(p, '11 月 1 日到 11 月 15 日'); await pick(p, '应该是 28 客次')
    await pick(p, '11-12 我接待了 5 单'); await pick(p, '有 1 单是到店后取消')
    await pick(p, '那这 12.5 元怎么办'); await pick(p, '确认，提交工单', 1200)
    await p.evaluate(() => {
      const b = [...document.querySelectorAll('.act-btn')].find(e => e.textContent.includes('确认提交'))
      if (b) b.click()
    })
    await sleep(1500)
    await p.evaluate(() => { const b = document.querySelector('.ticket-link'); if (b) b.click() })
    await sleep(1200)
  } },

  /* ---------- 十二、人事侧 ---------- */
  { name: 'sa-90-hr-list', url: '/mobile-salary-agent/hr', prep: async () => {} },
  { name: 'sa-91-hr-filter', url: '/mobile-salary-agent/hr', prep: async (p) => {
    await p.evaluate(() => { const b = document.querySelector('.hdr-filter'); if (b) b.click() })
    await sleep(700)
  } },
  { name: 'sa-92-hr-filtered', url: '/mobile-salary-agent/hr', prep: async (p) => {
    await p.evaluate(() => { const b = document.querySelector('.hdr-filter'); if (b) b.click() })
    await sleep(500)
    await p.evaluate(() => {
      const d = document.querySelector('.drawer')
      const bt = [...d.querySelectorAll('.chip')].find(e => e.textContent.trim() === '待处理')
      if (bt) bt.click()
      const done = [...document.querySelectorAll('.df-btn')].find(e => e.textContent.includes('完成'))
      if (done) setTimeout(() => done.click(), 120)
    })
    await sleep(900)
  } },
  { name: 'sa-93-hr-detail-pending', url: '/mobile-salary-agent/hr', prep: async (p) => {
    await p.evaluate(() => {
      const c = [...document.querySelectorAll('.ticket-card')].find(e => e.textContent.includes('本周六班次想调换'))
      if (c) c.click()
    })
    await sleep(800)
  } },
  { name: 'sa-94-hr-detail-salary', url: '/mobile-salary-agent/hr', prep: async (p) => {
    await p.evaluate(() => {
      const c = [...document.querySelectorAll('.ticket-card')].find(e => e.textContent.includes('保底补差'))
      if (c) c.click()
    })
    await sleep(800)
  } },
  { name: 'sa-95-hr-chat', url: '/mobile-salary-agent/hr', prep: async (p) => {
    await p.evaluate(() => {
      const c = [...document.querySelectorAll('.ticket-card')].find(e => e.textContent.includes('12 月 3 日请假一天'))
      if (c) c.click()
    })
    await sleep(700)
    await p.evaluate(() => {
      const b = [...document.querySelectorAll('.act-btn')].find(e => e.textContent.includes('进入沟通'))
      if (b) b.click()
    })
    await sleep(1400)
  } },
  { name: 'sa-96-hr-chat-sent', url: '/mobile-salary-agent/hr', prep: async (p) => {
    await p.evaluate(() => {
      const c = [...document.querySelectorAll('.ticket-card')].find(e => e.textContent.includes('12 月 3 日请假一天'))
      if (c) c.click()
    })
    await sleep(700)
    await p.evaluate(() => {
      const b = [...document.querySelectorAll('.act-btn')].find(e => e.textContent.includes('进入沟通'))
      if (b) b.click()
    })
    await sleep(1400)
    await p.type('.cp-input', '这天名额确实满了，我先帮你走审批，今天内给答复。')
    await sleep(300)
    await p.evaluate(() => { const b = document.querySelector('.cp-send'); if (b) b.click() })
    await sleep(800)
  } },
  { name: 'sa-97-hr-closed', url: '/mobile-salary-agent/hr', prep: async (p) => {
    await p.evaluate(() => {
      const c = [...document.querySelectorAll('.ticket-card.closed')].find(e => e.textContent.includes('投诉扣款'))
      if (c) c.click()
    })
    await sleep(800)
  } }
]

const ONLY = (process.env.ONLY || '').split(',').filter(Boolean)

;(async () => {
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true })
  let ok = 0, fail = 0
  for (const s of shots) {
    if (ONLY.length && !ONLY.some(k => s.name.includes(k))) continue
    let browser
    try {
      browser = await puppeteer.launch({
        executablePath: CHROME,
        headless: 'new',
        args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars']
      })
      const page = await browser.newPage()
      await page.setViewport({ width: 430, height: 932, deviceScaleFactor: 2 })
      await page.goto(`${BASE}${s.url}`, { waitUntil: 'domcontentloaded', timeout: 60000 })
      await sleep(1800)
      await s.prep(page)
      await sleep(350)
      await page.screenshot({ path: path.join(OUT, `${s.name}.png`) })
      console.log('  ✓', s.name)
      ok++
    } catch (e) {
      console.log('  ✗', s.name, '-', e.message.slice(0, 80))
      fail++
    } finally {
      if (browser) await browser.close()
    }
  }
  console.log(`\n完成：${ok} 张成功，${fail} 张失败 → ${OUT}`)
})().catch(e => { console.error(e); process.exit(1) })
