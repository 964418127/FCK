/* 验证：接单措辞已统一为「接受咨询」 */
const puppeteer=require('puppeteer-core')
const path=require('path')
const OUT=path.join(__dirname,'../.workbuddy/shots-salary-agent')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
;(async()=>{
const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--no-sandbox']})
const p=await b.newPage();await p.setViewport({width:430,height:930,deviceScaleFactor:2})
const errs=[];p.on('pageerror',e=>errs.push(String(e)))

await p.goto('http://127.0.0.1:5173/mobile-salary-agent/hr',{waitUntil:'domcontentloaded'})
await sleep(1600)
// 打开待处理的调班单
await p.evaluate(()=>{
  const c=[...document.querySelectorAll('.ticket-card')].find(e=>e.textContent.includes('本周六班次想调换'))
  if(c)c.click()
})
await sleep(700)
let t=await p.evaluate(()=>document.body.innerText)
console.log('按钮文案正确:', t.includes('接受咨询并开始处理'))
console.log('无接单字样:', !t.includes('接单'))
await p.screenshot({path:path.join(OUT,'v219-accept.png')})

// 点接受 → 状态变处理中
await p.evaluate(()=>{
  const btn=[...document.querySelectorAll('.act-btn')].find(e=>e.textContent.includes('接受咨询'))
  if(btn)btn.click()
})
await sleep(800)
t=await p.evaluate(()=>document.body.innerText)
console.log('接受后可开始沟通:', t.includes('开始沟通'))
console.log('接受后无接单字样:', !t.includes('接单'))
console.log('\n报错:',errs.length?errs.slice(0,2):'无')
await b.close()})()
