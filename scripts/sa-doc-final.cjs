/* 最终验证：6.5/6.6 全部小节 + 所有截图加载 */
const puppeteer=require('puppeteer-core')
const path=require('path')
const OUT=path.join(__dirname,'../.workbuddy/shots-salary-agent')
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE='http://127.0.0.1:5173'
const sleep=ms=>new Promise(r=>setTimeout(r,ms))

async function check(p, needles){
  const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']})
  try{
    const page=await b.newPage()
    await page.setViewport({width:1440,height:1000})
    await page.goto(`${BASE}${p}`,{waitUntil:'domcontentloaded',timeout:60000})
    await sleep(2600)
    const text=await page.evaluate(()=>document.body.innerText)
    const imgs=await page.$$eval('.doc-screens img',els=>els.map(e=>({w:e.naturalWidth,h:e.naturalHeight})))
    return {
      miss:needles.filter(n=>!text.includes(n)),
      count:imgs.length,
      broken:imgs.filter(i=>i.w===0).length,
      sizes:[...new Set(imgs.map(i=>`${i.w}x${i.h}`))]
    }
  } finally { await b.close() }
}
;(async()=>{
  const a=await check('/docs/salary-agent/6-5',[
    '6.5.1 首屏','6.5.2 输入框是主体','6.5.3 薪酬：从求证到成单','6.5.4 常乐豆',
    '6.5.5 本月预估','6.5.6 请假','6.5.7 调班顶班','6.5.8 特殊联系','6.5.9 离职',
    '6.5.10 退出','6.5.11 历史对话'
  ])
  console.log('6.5:',a.miss.length?'缺 '+a.miss.join(','):'小节齐全','| 截图',a.count,'张','破图',a.broken,'| 尺寸',a.sizes.join(','))

  const c=await check('/docs/salary-agent/6-6',[
    '6.6.1 人事侧队列','6.6.2 筛选抽屉','6.6.3 工单详情',
    '6.6.4 独立聊天页','6.6.5 已结案','6.6.6 员工侧'
  ])
  console.log('6.6:',c.miss.length?'缺 '+c.miss.join(','):'小节齐全','| 截图',c.count,'张','破图',c.broken,'| 尺寸',c.sizes.join(','))

  const b2=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']})
  const page=await b2.newPage()
  await page.setViewport({width:1440,height:1200})
  for(const [route,sel,file] of [['/docs/salary-agent/6-5','6.5.3','doc-65-salary.png'],['/docs/salary-agent/6-6','6.6.1','doc-66-hr.png']]){
    await page.goto(`${BASE}${route}`,{waitUntil:'domcontentloaded'})
    await sleep(2400)
    await page.evaluate(s=>{const el=[...document.querySelectorAll('h3')].find(e=>e.textContent.includes(s));if(el)el.scrollIntoView({block:'start'})},sel)
    await sleep(700)
    await page.screenshot({path:path.join(OUT,file)})
  }
  await b2.close()
  console.log('\n截图存档完成')
})()
