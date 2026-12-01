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
for(const day of ['10','15','20']){
  await page.evaluate((d)=>{const c=[...document.querySelectorAll('.day-cell:not(.day-empty)')].find(x=>x.querySelector('.day-num')?.textContent===d);if(c)c.click()},day)
  await new Promise(r=>setTimeout(r,250))
  console.log(day+'号:',JSON.stringify(await page.evaluate(()=>({
    rows:[...document.querySelectorAll('.dd-row')].map(r=>({t:r.textContent.replace(/\s+/g,' ').trim(),cls:r.querySelector('.dd-result')?.className})),
    empty:document.querySelector('.dd-empty')?.textContent.trim()
  }))))
}
await browser.close()
