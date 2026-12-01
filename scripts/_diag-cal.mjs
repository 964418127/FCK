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
console.log(JSON.stringify(await page.evaluate(()=>{
  const out=[]
  document.querySelectorAll('.day-cell:not(.day-empty)').forEach((c,i)=>{
    const n=c.querySelector('.day-num')?.textContent
    const dot=c.querySelector('.status-dot')?.className||''
    if(dot) out.push({day:n,dot:dot.replace('status-dot ','')})
  })
  return out
}),null,0))
await browser.close()
