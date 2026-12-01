import puppeteer from 'puppeteer-core'
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const url='http://localhost:5173/mobile-account-manager-attendance?mode=parttime'
const browser=await puppeteer.launch({executablePath:CHROME,headless:true,args:['--no-sandbox','--hide-scrollbars']})
const page=await browser.newPage()
await page.setViewport({width:390,height:900,deviceScaleFactor:2})
await page.evaluateOnNewDocument(()=>localStorage.removeItem('fck_parttime_tasks_v2'))
await page.goto(url,{waitUntil:'networkidle2',timeout:30000}).catch(()=>{})
await new Promise(r=>setTimeout(r,1800))
await page.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.includes('打卡记录')).click())
await new Promise(r=>setTimeout(r,500))
const info=await page.evaluate(()=>({
  month:document.querySelector('.month-text')?.textContent.trim(),
  dots:{miss:document.querySelectorAll('.dot-miss').length,ok:document.querySelectorAll('.status-dot.dot-ok').length,warn:document.querySelectorAll('.status-dot.dot-warn').length},
  clickableDays:document.querySelectorAll('.day-cell:not(.day-empty)').length
}))
console.log('月历:',JSON.stringify(info))
// 点第一个有 ok/hint 的点所在格，或今天
await page.evaluate(()=>{
  const cells=[...document.querySelectorAll('.day-cell:not(.day-empty)')]
  const okCell=cells.find(c=>c.querySelector('.dot-ok'))||cells.find(c=>c.querySelector('.dot-warn'))
  if(okCell) okCell.click()
})
await new Promise(r=>setTimeout(r,400))
console.log('点有打卡的日期:',JSON.stringify(await page.evaluate(()=>({
  head:document.querySelector('.dd-head strong')?.textContent.trim(),
  rows:[...document.querySelectorAll('.dd-row')].map(r=>r.textContent.replace(/\s+/g,' ').trim()),
  empty:document.querySelector('.dd-empty')?.textContent.trim(),
  note:document.querySelector('.dd-note')?.textContent.trim(),
  hasTimeColon:/\d{1,2}:\d{2}:\d{2}/.test(document.querySelector('.day-detail')?.textContent||'')
}))))
await page.screenshot({path:'/tmp/cal-detail.png'})
await browser.close()
