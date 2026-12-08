/* 验证已结案卡片不再变形 */
const puppeteer=require('puppeteer-core')
const path=require('path')
const OUT=path.join(__dirname,'../.workbuddy/shots-salary-agent')
;(async()=>{
const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--no-sandbox']})
const p=await b.newPage();await p.setViewport({width:430,height:930,deviceScaleFactor:2})
await p.goto('http://127.0.0.1:5173/mobile-salary-agent/hr',{waitUntil:'domcontentloaded'})
await new Promise(r=>setTimeout(r,1600))
// 滚到已结案区
await p.evaluate(()=>{const els=[...document.querySelectorAll('.section-title')].find(e=>e.textContent.includes('已结案'));if(els)els.scrollIntoView({block:'start'})})
await new Promise(r=>setTimeout(r,500))
const info=await p.evaluate(()=>{
  const cards=[...document.querySelectorAll('.ticket-card.closed')]
  return cards.map(c=>{
    const r=c.getBoundingClientRect()
    const head=c.querySelector('.tc-head')
    const title=c.querySelector('.tc-title-line')
    return {
      h:Math.round(r.height),
      headH:Math.round(head.getBoundingClientRect().height),
      titleH:Math.round(title.getBoundingClientRect().height),
      title:c.querySelector('.tc-title-line').textContent.trim()
    }
  })
})
console.log(JSON.stringify(info,null,1))
const uniform=info.every(i=>i.headH<=26 && i.titleH<=22)
console.log('卡片高度一致且未变形:', uniform)
await p.screenshot({path:path.join(OUT,'v220-closed-fixed.png')})
await b.close()})()
