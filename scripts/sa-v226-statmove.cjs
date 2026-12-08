/* 验证：抽屉纯条件无数字，页面展示结果数与状态分布 */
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

let t=await p.evaluate(()=>document.body.innerText)
console.log('页面结果数:', (await p.evaluate(()=>document.querySelector('.result-count').textContent)))
console.log('页面状态分布:', (await p.evaluate(()=>document.querySelector('.result-break').textContent.trim())))

await p.evaluate(()=>document.querySelector('.hdr-filter').click())
await sleep(500)
const drawerChips=await p.$$eval('.drawer .chip',els=>els.map(e=>e.textContent.trim()))
console.log('抽屉chips(应无数字):', drawerChips.join(' / '))
const hasNum=drawerChips.some(c=>/\d/.test(c.replace('近 7 天','').replace('近 30 天','')))
console.log('抽屉内无数字角标:', !hasNum)
console.log('抽屉底部按钮:', await p.evaluate(()=>[...document.querySelectorAll('.df-btn')].map(e=>e.textContent.trim()).join(' / ')))
await p.screenshot({path:path.join(OUT,'v226-drawer-pure.png')})

// 选待处理看页面统计变化
await p.evaluate(()=>{
  const d=document.querySelector('.drawer')
  const bt=[...d.querySelectorAll('.chip')].find(e=>e.textContent.trim()==='待处理')
  if(bt)bt.click()
  const done=[...document.querySelectorAll('.df-btn')].find(e=>e.textContent.includes('完成'))
  if(done)setTimeout(()=>done.click(),100)
})
await sleep(800)
console.log('筛待处理后结果:', (await p.evaluate(()=>document.querySelector('.result-count').textContent)))
console.log('筛待处理后分布:', (await p.evaluate(()=>document.querySelector('.result-break').textContent.trim())))
await p.screenshot({path:path.join(OUT,'v226-page-stat.png')})
console.log('\n报错:',errs.length?errs.slice(0,2):'无')
await b.close()})()
