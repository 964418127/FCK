/* 验证：指标看板四格 + 点格子筛选 */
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

const cells=await p.$$eval('.board-cell',els=>els.map(e=>({
  num:e.querySelector('b').textContent, lab:e.querySelector('span').textContent, h:Math.round(e.getBoundingClientRect().height)
})))
console.log('看板四格:', cells.map(c=>`${c.lab}${c.num}`).join(' / '))
console.log('四格高度一致:', new Set(cells.map(c=>c.h)).size===1, '| 高度', cells[0].h)
const boardH=await p.evaluate(()=>Math.round(document.querySelector('.board').getBoundingClientRect().height))
console.log('看板总高度(紧凑):', boardH)
await p.screenshot({path:path.join(OUT,'v227-board.png')})

// 点「待处理」
await p.evaluate(()=>{
  const c=[...document.querySelectorAll('.board-cell')].find(e=>e.textContent.includes('待处理'))
  if(c)c.click()
})
await sleep(700)
console.log('点待处理后-选中态:', await p.$$eval('.board-cell.on',els=>els.map(e=>e.querySelector('span').textContent).join('')))
console.log('点待处理后-列表数:', (await p.$$eval('.ticket-card',els=>els.length)))
console.log('点待处理后-条件标签:', await p.$$eval('.cond-tag',els=>els.map(e=>e.textContent.replace('×','').trim()).join(' | ')))
await p.screenshot({path:path.join(OUT,'v227-board-filtered.png')})

// 再点一次取消
await p.evaluate(()=>{
  const c=[...document.querySelectorAll('.board-cell')].find(e=>e.textContent.includes('待处理'))
  if(c)c.click()
})
await sleep(700)
console.log('再点取消-列表数:', (await p.$$eval('.ticket-card',els=>els.length)))
console.log('\n报错:',errs.length?errs.slice(0,2):'无')
await b.close()})()
