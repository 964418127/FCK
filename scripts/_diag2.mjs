import puppeteer from 'puppeteer-core'
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const url='http://localhost:5173/mobile-account-manager-attendance?mode=parttime'
const browser=await puppeteer.launch({executablePath:CHROME,headless:true,args:['--no-sandbox']})
const page=await browser.newPage()
await page.setViewport({width:390,height:900})
await page.evaluateOnNewDocument(()=>localStorage.removeItem('fck_parttime_tasks_v2'))
await page.goto(url,{waitUntil:'networkidle2',timeout:30000}).catch(()=>{})
await new Promise(r=>setTimeout(r,1600))
await page.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.includes('打卡记录')).click())
await new Promise(r=>setTimeout(r,400))
// 点 8 号
await page.evaluate(()=>{
  const c=[...document.querySelectorAll('.day-cell:not(.day-empty)')].find(x=>x.querySelector('.day-num')?.textContent==='8')
  if(c)c.click()
})
await new Promise(r=>setTimeout(r,300))
console.log('8号详情:',JSON.stringify(await page.evaluate(()=>({
  head:document.querySelector('.dd-head strong')?.textContent.trim(),
  rows:[...document.querySelectorAll('.dd-row')].map(r=>({t:r.textContent.replace(/\s+/g,' ').trim(),cls:r.querySelector('.dd-result')?.className}))
}))))
await browser.close()
