/* 验证人事服务 Agent2 文档骨架 */
const puppeteer=require('puppeteer-core')
const path=require('path')
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE='http://127.0.0.1:5173'
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const OUT=path.join(__dirname,'../.workbuddy/shots-salary-agent')

async function check(route, need){
  const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']})
  try{
    const p=await b.newPage();await p.setViewport({width:1440,height:1000})
    const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,100)))
    await p.goto(`${BASE}${route}`,{waitUntil:'domcontentloaded',timeout:60000})
    await sleep(2200)
    const t=await p.evaluate(()=>document.body.innerText)
    return {miss:need.filter(n=>!t.includes(n)), errs, len:t.length}
  } finally { await b.close() }
}
;(async()=>{
  const pages=[
    ['/docs/hr-service-agent',['人事服务 Agent2','五类场景','章节']],
    ['/docs/hr-service-agent/version',['一、版本信息','Lacus7','适用范围']],
    ['/docs/hr-service-agent/notes',['名词口径','五类场景','求证链']],
    ['/docs/hr-service-agent/scope',['五类场景','做与不做','非全客户经理']],
    ['/docs/hr-service-agent/features',['本章怎么组织','6.1 总链路']],
    ['/docs/hr-service-agent/6-1',['6.1 总链路','域判定','三个出口']],
    ['/docs/hr-service-agent/6-2',['6.2 域判定','识别特征','边界情况']],
    ['/docs/hr-service-agent/6-3',['6.3 薪酬','迁移中']],
    ['/docs/hr-service-agent/6-4',['6.4 请假','假期类型','非全']],
    ['/docs/hr-service-agent/6-5',['6.5 调班顶班','要素','非全推拿师']],
    ['/docs/hr-service-agent/6-6',['6.6 离职','不推算离职结算']],
    ['/docs/hr-service-agent/6-7',['6.7 特殊联系','为什么连「你可能属于','为什么限次']],
    ['/docs/hr-service-agent/6-8',['6.8 五类共用规则','三道通用围墙','四层作答深度','会话生命周期']],
    ['/docs/hr-service-agent/6-9',['6.9 争议升级','迁移中']],
    ['/docs/hr-service-agent/6-10',['6.10 移动端界面','迁移中']],
    ['/docs/hr-service-agent/appendix',['已拍板','待决事项','入口名称与载体']]
  ]
  let ok=0,fail=0
  for(const [route,need] of pages){
    const r=await check(route,need)
    if(r.miss.length===0&&r.errs.length===0){ok++;console.log('  ✓',route)}
    else {fail++;console.log('  ✗',route, r.miss.length?'缺:'+r.miss.join(','):'', r.errs.length?'错:'+r.errs[0]:'')}
  }
  console.log(`\n${ok} 通过 / ${fail} 失败`)

  // 截图首页与6.1
  const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']})
  const p=await b.newPage();await p.setViewport({width:1440,height:1200})
  await p.goto(`${BASE}/docs/hr-service-agent`,{waitUntil:'domcontentloaded'});await sleep(2400)
  await p.screenshot({path:path.join(OUT,'ha-index.png')})
  await p.goto(`${BASE}/docs/hr-service-agent/6-1`,{waitUntil:'domcontentloaded'});await sleep(2400)
  await p.screenshot({path:path.join(OUT,'ha-61.png')})
  await b.close()
})()
