/* 验证：去掉统计大卡、状态数量进胶囊、新增月份筛选默认全部 */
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

console.log('无统计大卡:', (await p.$$('.stat-cell')).length===0)
const statusChips=await p.$$eval('.status-row .chip',els=>els.map(e=>e.textContent.replace(/\s+/g,'').trim()))
console.log('状态胶囊带数量:', statusChips.join(' / '))
const monthChips=await p.$$eval('.month-row .chip',els=>els.map(e=>e.textContent.replace(/\s+/g,'').trim()))
console.log('月份胶囊:', monthChips.join(' / '))
const monthOn=await p.$$eval('.month-row .chip.on',els=>els.map(e=>e.textContent.trim()))
console.log('月份默认选中:', monthOn.join(''))
await p.screenshot({path:path.join(OUT,'v221-hr-compact.png')})

// 点 10 月
await p.evaluate(()=>{
  const b=[...document.querySelectorAll('.month-row .chip')].find(e=>e.textContent.includes('10 月'))
  if(b)b.click()
})
await sleep(700)
const cards=await p.$$eval('.ticket-card',els=>els.length)
const t=await p.evaluate(()=>document.body.innerText)
console.log('筛 10 月后卡片数:', cards, '| 只剩10月单:', !t.includes('11-27'))
await p.screenshot({path:path.join(OUT,'v221-hr-oct.png')})

// 回到全部月份
await p.evaluate(()=>{
  const b=[...document.querySelectorAll('.month-row .chip')].find(e=>e.textContent.includes('全部月份'))
  if(b)b.click()
})
await sleep(600)
console.log('回全部月份卡片数:', (await p.$$eval('.ticket-card',els=>els.length)))
console.log('\n报错:',errs.length?errs.slice(0,2):'无')
await b.close()})()
