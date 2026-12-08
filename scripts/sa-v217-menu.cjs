/* 验证移动菜单分组：人事服务归人事组、通知归通用组、推拿师组不再有这两项 */
const puppeteer=require('puppeteer-core')
const path=require('path')
const OUT=path.join(__dirname,'../.workbuddy/shots-salary-agent')
;(async()=>{
const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--no-sandbox']})
const p=await b.newPage()
await p.setViewport({width:430,height:1000,deviceScaleFactor:2})
const errs=[];p.on('pageerror',e=>errs.push(String(e)))
await p.goto('http://127.0.0.1:5173/mobile-menu',{waitUntil:'domcontentloaded'})
await new Promise(r=>setTimeout(r,1500))
const groups=await p.evaluate(()=>{
  const out=[]
  document.querySelectorAll('.menu-group, .group, section').forEach(g=>{
    const h=g.querySelector('h2,h3,.group-title')
    if(!h)return
    const items=[...g.querySelectorAll('.grid-item,.menu-item,button,a')].map(e=>e.textContent.replace(/\s+/g,'').trim()).filter(Boolean)
    out.push({title:h.textContent.trim(),items})
  })
  return out
})
console.log(JSON.stringify(groups,null,1).slice(0,1400))
const t=await p.evaluate(()=>document.body.innerText)
console.log('\n含"通用"分组:', t.includes('通用'))
await p.screenshot({path:path.join(OUT,'v217-menu.png')})
console.log('报错:',errs.length?errs.slice(0,2):'无')
await b.close()})()
