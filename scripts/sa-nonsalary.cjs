/* 验证 6.5.2.5 非薪酬四类应答口径 */
const puppeteer=require('puppeteer-core')
const path=require('path')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
;(async()=>{
  const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--no-sandbox']})
  try{
    const p=await b.newPage();await p.setViewport({width:1500,height:1300})
    await p.goto('http://127.0.0.1:5173/docs/salary-agent/6-5',{waitUntil:'domcontentloaded',timeout:60000})
    await sleep(2800)
    const t=await p.evaluate(()=>document.body.innerText)
    const checks={
      '节标题':t.includes('6.5.2.5 非薪酬四类：Agent 到底怎么答'),
      '三条底线':t.includes('不解读制度、不承诺结果'),
      '请假能答/不能答':t.includes('本人各类假期的') && t.includes('不判断「这次能不能批」'),
      '调班':t.includes('不判断能不能调成'),
      '离职':t.includes('不推算离职结算金额'),
      '特殊联系':t.includes('不做任何实质解答'),
      '话术骨架4条':(t.match(/话术骨架/g)||[]).length===4,
      '为什么没有求证链':t.includes('为什么这四类不像薪酬那样有求证链')
    }
    Object.entries(checks).forEach(([k,v])=>console.log(v?'✓':'✗',k))

    // 6.1-6.4 交叉引用
    for(const [route,name] of [['/docs/salary-agent/6-1','6.1'],['/docs/salary-agent/6-2','6.2'],['/docs/salary-agent/6-3','6.3'],['/docs/salary-agent/6-4','6.4']]){
      await p.goto(`http://127.0.0.1:5173${route}`,{waitUntil:'domcontentloaded'})
      await sleep(2200)
      const x=await p.evaluate(()=>document.body.innerText)
      console.log(x.includes('6.5.2.5')?'✓':'✗', name,'有交叉引用')
    }

    await p.goto('http://127.0.0.1:5173/docs/salary-agent/6-5',{waitUntil:'domcontentloaded'})
    await sleep(2500)
    await p.evaluate(()=>{const el=document.getElementById('sa-65-nonsalary');if(el)el.scrollIntoView({block:'start'})})
    await sleep(700)
    await p.screenshot({path:path.join(__dirname,'../.workbuddy/shots-salary-agent/doc-nonsalary.png')})
  } finally { await b.close() }
})()
