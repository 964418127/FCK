import puppeteer from 'puppeteer-core'
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const url='http://localhost:5173/mobile-account-manager-attendance?mode=parttime'
const browser=await puppeteer.launch({executablePath:CHROME,headless:true,args:['--no-sandbox','--hide-scrollbars']})
const page=await browser.newPage()
await page.setViewport({width:390,height:1000,deviceScaleFactor:2})
await page.evaluateOnNewDocument(()=>localStorage.removeItem('fck_parttime_tasks_v2'))
await page.goto(url,{waitUntil:'networkidle2',timeout:30000}).catch(()=>{})
await new Promise(r=>setTimeout(r,1600))
await page.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.includes('打卡记录')).click())
await new Promise(r=>setTimeout(r,400))
await page.evaluate(()=>{const c=[...document.querySelectorAll('.day-cell:not(.day-empty)')].find(x=>x.querySelector('.day-num')?.textContent==='15');if(c)c.click()})
await new Promise(r=>setTimeout(r,300))
await page.evaluate(()=>{const d=document.querySelector('.day-detail');if(d)d.scrollIntoView({block:'center'})})
await new Promise(r=>setTimeout(r,300))
await page.screenshot({path:'/tmp/cal-final.png'})
await browser.close()
