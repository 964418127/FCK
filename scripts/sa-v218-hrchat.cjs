/* 验证：工单详情不再内嵌聊天输入框，改为「进入沟通」入口；聊天页收发正常 */
const puppeteer=require('puppeteer-core')
const path=require('path')
const OUT=path.join(__dirname,'../.workbuddy/shots-salary-agent')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
;(async()=>{
const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--no-sandbox']})
const p=await b.newPage()
await p.setViewport({width:430,height:930,deviceScaleFactor:2})
const errs=[];p.on('pageerror',e=>errs.push(String(e)))
const txt=()=>p.evaluate(()=>document.body.innerText)

// 1. 打开人事列表 → 找 processing 状态的工单（请假那条有消息）→ 进详情
await p.goto('http://127.0.0.1:5173/mobile-salary-agent/hr',{waitUntil:'domcontentloaded'})
await sleep(1600)
await p.evaluate(()=>{
  const c=[...document.querySelectorAll('.ticket-card')].find(e=>e.textContent.includes('12 月 3 日请假一天'))
  if(c)c.click()
})
await sleep(700)
let t=await txt()
console.log('详情-无内嵌输入框:', (await p.$$('.reply-input')).length===0)
console.log('详情-无内嵌发送按钮:', !t.split('\n').includes('发送'))
console.log('详情-有沟通概况:', t.includes('共 2 条消息'))
console.log('详情-有进入沟通入口:', t.includes('进入沟通'))
await p.screenshot({path:path.join(OUT,'v218-detail-no-input.png')})

// 2. 点进入沟通 → 跳聊天页
await p.evaluate(()=>{
  const btn=[...document.querySelectorAll('.act-btn')].find(e=>e.textContent.includes('进入沟通'))
  if(btn)btn.click()
})
await sleep(1400)
console.log('聊天页-URL:', p.url().includes('hr-chat'))
t=await txt()
console.log('聊天页-有事由边界条:', t.includes('本通道仅就这件事沟通'))
console.log('聊天页-有输入框:', (await p.$$('.cp-input')).length===1)
await p.screenshot({path:path.join(OUT,'v218-hr-chat.png')})

// 3. 发一条消息
await p.type('.cp-input','这天名额确实满了，我帮你走审批，今天内回复。')
await sleep(300)
await p.evaluate(()=>{const b=document.querySelector('.cp-send');if(b)b.click()})
await sleep(700)
t=await txt()
console.log('聊天页-消息已发送:', t.includes('我帮你走审批'))
await p.screenshot({path:path.join(OUT,'v218-hr-chat-sent.png')})

// 4. 返回列表 → 该工单消息数增加
await p.evaluate(()=>{const b=document.querySelector('.back-icon');if(b)b.click()})
await sleep(1200)
t=await txt()
console.log('返回列表-消息数更新为3:', t.includes('通道 3 条消息'))

console.log('\n报错:',errs.length?errs.slice(0,2):'无')
await b.close()})()
