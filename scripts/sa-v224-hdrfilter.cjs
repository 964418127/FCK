/* 验证：搜索常驻页面，筛选入口在页头右上角，页头不再显示人事姓名 */
const puppeteer=require('puppeteer-core')
const path=require('path')
const OUT=path.join(__dirname,'../.workbuddy/shots-salary-agent')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
;(async()=>{
const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--no-sandbox']})
const p=await b.newPage();await p.setViewport({width:430,height:930,deviceScaleFactor:2})
const errs=[];p.on('pageerror',e=>errs.push(String(e)))
const tags=()=>p.$$eval('.cond-tag',els=>els.map(e=>e.textContent.replace(/×/g,'').trim()))
await p.goto('http://127.0.0.1:5173/mobile-salary-agent/hr',{waitUntil:'domcontentloaded'})
await sleep(1600)

console.log('页头无"人事·顾清岚":', !(await p.evaluate(()=>document.querySelector('.page-header').innerText.includes('顾清岚'))))
console.log('页头有筛选按钮:', (await p.$$('.hdr-filter')).length===1)
console.log('搜索框在页面(非抽屉):', await p.evaluate(()=>{
  const s=document.querySelector('.search-row')
  return !!s && !s.closest('.drawer')
}))
await p.screenshot({path:path.join(OUT,'v224-header.png')})

// 用搜索
await p.type('.search-input','蓝田')
await sleep(700)
console.log('搜索生效-标签:', (await tags()).join(' | '))
console.log('搜索后单数:', await p.evaluate(()=>document.querySelector('.result-count').textContent))

// 开抽屉：不应再有搜索框
await p.evaluate(()=>document.querySelector('.hdr-filter').click())
await sleep(500)
console.log('抽屉内无搜索组:', await p.evaluate(()=>!document.querySelector('.drawer').innerText.includes('搜索')))
console.log('抽屉含状态/分类/日期:', await p.evaluate(()=>{
  const t=document.querySelector('.drawer').innerText
  return ['状态','分类','提交日期'].every(k=>t.includes(k))
}))
await p.screenshot({path:path.join(OUT,'v224-drawer2.png')})

// 选分类=薪酬
await p.evaluate(()=>{
  const d=document.querySelector('.drawer')
  const bt=[...d.querySelectorAll('.chip')].find(e=>e.textContent.trim().startsWith('薪酬'))
  if(bt)bt.click()
})
await sleep(600)
await p.evaluate(()=>{const b=[...document.querySelectorAll('.df-btn')].find(e=>e.textContent.includes('查看'));if(b)b.click()})
await sleep(600)
console.log('组合条件标签:', (await tags()).join(' | '))
console.log('计数徽标:', await p.evaluate(()=>{const c=document.querySelector('.hf-count');return c?c.textContent:'无'}))
await p.screenshot({path:path.join(OUT,'v224-combined.png')})
console.log('\n报错:',errs.length?errs.slice(0,2):'无')
await b.close()})()
