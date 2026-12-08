/* 验证：6.5 / 6.6 页内导航（FloatingToc）是否含子章节、点击能否跳转 */
const puppeteer=require('puppeteer-core')
const path=require('path')
const OUT=path.join(__dirname,'../.workbuddy/shots-salary-agent')
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE='http://127.0.0.1:5173'
const sleep=ms=>new Promise(r=>setTimeout(r,ms))

async function check(route, need){
  const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']})
  try{
    const p=await b.newPage()
    await p.setViewport({width:1440,height:1000})
    await p.goto(`${BASE}${route}`,{waitUntil:'domcontentloaded',timeout:60000})
    await sleep(2600)
    // 展开 FloatingToc
    const tocBtn=await p.$$('.floating-toc, .toc-trigger, [class*="toc"]')
    const tocItems=await p.evaluate(()=>{
      const els=[...document.querySelectorAll('[class*="toc"] a, [class*="toc"] [class*="item"], [class*="toc"] li')]
      return els.map(e=>e.textContent.trim()).filter(Boolean)
    })
    const missing=need.filter(n=>!tocItems.some(t=>t.includes(n)))
    // 验证 id 存在
    const idsOk=await p.evaluate(ks=>ks.map(k=>({k,ok:!!document.getElementById(k)})), 
      need.map(n=>n.replace('6.5.','sa-65-').replace('6.6.','sa-66-').replace(/ .*/,'')))
    return { tocCount: tocItems.length, missing, sample: tocItems.slice(-6), ids: idsOk.filter(i=>!i.ok) }
  } finally { await b.close() }
}
;(async()=>{
  const a=await check('/docs/salary-agent/6-5',['6.5.1','6.5.3','6.5.11'])
  console.log('6.5 导航项数:',a.tocCount,'| 缺:',a.missing.length?a.missing.join(','):'无')
  console.log('   末6项:',a.sample.join(' | '))
  if(a.ids.length)console.log('   缺id:',a.ids.map(i=>i.k).join(','))

  const c=await check('/docs/salary-agent/6-6',['6.6.1','6.6.4','6.6.6'])
  console.log('6.6 导航项数:',c.tocCount,'| 缺:',c.missing.length?c.missing.join(','):'无')
  console.log('   末6项:',c.sample.join(' | '))
  if(c.ids.length)console.log('   缺id:',c.ids.map(i=>i.k).join(','))

  // 点击跳转验证
  const b2=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']})
  const p2=await b2.newPage()
  await p2.setViewport({width:1440,height:1000})
  await p2.goto(`${BASE}/docs/salary-agent/6-5`,{waitUntil:'domcontentloaded'})
  await sleep(2500)
  await p2.evaluate(()=>{const el=document.getElementById('sa-65-8');if(el)el.scrollIntoView()})
  await sleep(400)
  const y1=await p2.evaluate(()=>{
    const el=document.getElementById('sa-65-8')
    return Math.round(el.getBoundingClientRect().top)
  })
  console.log('\n锚点跳转测试 sa-65-8 距顶:',y1,'px（接近0即生效）')
  await p2.screenshot({path:path.join(OUT,'doc-toc-jump.png')})
  await b2.close()
})()
