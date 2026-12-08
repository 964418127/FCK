/* 验证：日期范围筛选（快捷近7天/近30天 + 自定义起止） */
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

const presets=await p.$$eval('.month-row .chip',els=>els.map(e=>e.textContent.trim()))
console.log('快捷区间:',presets.join(' / '))
console.log('默认全部选中:', (await p.$$eval('.month-row .chip.on',els=>els.map(e=>e.textContent.trim()))).join(''))
console.log('初始卡片数:', (await p.$$eval('.ticket-card',els=>els.length)))
await p.screenshot({path:path.join(OUT,'v222-daterange-default.png')})

// 近7天
await p.evaluate(()=>{const b=[...document.querySelectorAll('.month-row .chip')].find(e=>e.textContent.includes('近 7 天'));if(b)b.click()})
await sleep(700)
let st=await p.evaluate(()=>({
  from:document.querySelectorAll('.date-input')[0].value,
  to:document.querySelectorAll('.date-input')[1].value,
  cards:document.querySelectorAll('.ticket-card').length,
  total:(document.querySelector('.chip-note')||{}).textContent
}))
console.log('近7天:', st.from, '~', st.to, '| 卡片', st.cards, '|', st.total)
await p.screenshot({path:path.join(OUT,'v222-daterange-7d.png')})

// 近30天
await p.evaluate(()=>{const b=[...document.querySelectorAll('.month-row .chip')].find(e=>e.textContent.includes('近 30 天'));if(b)b.click()})
await sleep(700)
st=await p.evaluate(()=>({
  from:document.querySelectorAll('.date-input')[0].value,
  to:document.querySelectorAll('.date-input')[1].value,
  cards:document.querySelectorAll('.ticket-card').length
}))
console.log('近30天:', st.from, '~', st.to, '| 卡片', st.cards)

// 自定义：只选 10 月全部
await p.evaluate(()=>{
  const [f,t]=document.querySelectorAll('.date-input')
  f.value='2026-10-01'; f.dispatchEvent(new Event('input',{bubbles:true})); f.dispatchEvent(new Event('change',{bubbles:true}))
  t.value='2026-10-31'; t.dispatchEvent(new Event('input',{bubbles:true})); t.dispatchEvent(new Event('change',{bubbles:true}))
})
await sleep(900)
st=await p.evaluate(()=>({
  cards:document.querySelectorAll('.ticket-card').length,
  txt:document.body.innerText
}))
console.log('自定义10月:', st.cards, '单 | 无11月单:', !st.txt.includes('11-27'))
await p.screenshot({path:path.join(OUT,'v222-daterange-custom.png')})

// 清空
await p.evaluate(()=>{const c=document.querySelector('.range-clear');if(c)c.click()})
await sleep(700)
console.log('清空后卡片数:', (await p.$$eval('.ticket-card',els=>els.length)))
console.log('\n报错:',errs.length?errs.slice(0,2):'无')
await b.close()})()
