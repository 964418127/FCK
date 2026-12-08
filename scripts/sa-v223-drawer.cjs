/* 验证：筛选抽屉 + 页面已选条件标签可移除 */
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

console.log('页面无内联筛选chips:', (await p.$$('.chip-wrap').length)===0)
console.log('有筛选按钮:', (await p.$$('.filter-btn')).length===1)
console.log('初始无标签:', (await tags()).length===0)
console.log('初始单数:', (await p.evaluate(()=>document.querySelector('.result-count').textContent)))
await p.screenshot({path:path.join(OUT,'v223-list-clean.png')})

// 开抽屉
await p.evaluate(()=>document.querySelector('.filter-btn').click())
await sleep(500)
console.log('抽屉打开:', (await p.$$('.drawer')).length===1)
console.log('抽屉含搜索/状态/分类/日期:', await p.evaluate(()=>{
  const t=document.querySelector('.drawer').innerText
  return ['搜索','状态','分类','提交日期','近 7 天'].every(k=>t.includes(k))
}))
await p.screenshot({path:path.join(OUT,'v223-drawer.png')})

// 选状态=处理中, 分类=请假, 近7天
await p.evaluate(()=>{
  const d=document.querySelector('.drawer')
  const pick=(kw)=>{const b=[...d.querySelectorAll('.chip')].find(e=>e.textContent.includes(kw));if(b)b.click()}
  pick('处理中'); pick('请假'); pick('近 7 天')
})
await sleep(600)
await p.evaluate(()=>{const b=[...document.querySelectorAll('.df-btn')].find(e=>e.textContent.includes('查看'));if(b)b.click()})
await sleep(600)
console.log('抽屉关闭:', (await p.$$('.drawer')).length===0)
const t1=await tags()
console.log('已选标签:', t1.join(' | '))
console.log('筛选按钮带计数:', await p.evaluate(()=>{const c=document.querySelector('.fb-count');return c?c.textContent:'无'}))
console.log('结果单数:', await p.evaluate(()=>document.querySelector('.result-count').textContent))
await p.screenshot({path:path.join(OUT,'v223-tags.png')})

// 移除一个标签
await p.evaluate(()=>{
  const tg=[...document.querySelectorAll('.cond-tag')].find(e=>e.textContent.includes('请假'))
  if(tg){const x=tg.querySelector('.ct-x');if(x)x.click()}
})
await sleep(600)
const t2=await tags()
console.log('移除请假后标签:', t2.join(' | '))
console.log('单数变化:', await p.evaluate(()=>document.querySelector('.result-count').textContent))

// 清空全部
await p.evaluate(()=>{const b=document.querySelector('.clear-all');if(b)b.click()})
await sleep(600)
console.log('清空后无标签:', (await tags()).length===0)
console.log('清空后单数:', await p.evaluate(()=>document.querySelector('.result-count').textContent))
console.log('\n报错:',errs.length?errs.slice(0,2):'无')
await b.close()})()
