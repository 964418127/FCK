/* 人事服务 Agent2 全量验证 */
const puppeteer=require('puppeteer-core')
const path=require('path')
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE='http://127.0.0.1:5173'
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const OUT=path.join(__dirname,'../.workbuddy/shots-salary-agent')

async function check(route, need, minImgs=0){
  const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']})
  try{
    const p=await b.newPage();await p.setViewport({width:1440,height:1000})
    const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,80)))
    await p.goto(`${BASE}${route}`,{waitUntil:'domcontentloaded',timeout:60000})
    await sleep(2200)
    const t=await p.evaluate(()=>document.body.innerText)
    const imgs=await p.$$eval('.doc-screens img',e=>e.map(i=>i.naturalWidth))
    return {miss:need.filter(n=>!t.includes(n)), errs, imgs:imgs.length, broken:imgs.filter(w=>w===0).length}
  } finally { await b.close() }
}
;(async()=>{
  const pages=[
    ['/docs/hr-service-agent',['人事服务 Agent2','五类场景'],0],
    ['/docs/hr-service-agent/version',['一、版本信息','Lacus7'],0],
    ['/docs/hr-service-agent/changelog',['二、变更日志','v1.0'],0],
    ['/docs/hr-service-agent/notes',['名词口径','五类场景','求证链','政策命中值'],0],
    ['/docs/hr-service-agent/background',['四、需求背景','找不到人','两段式'],0],
    ['/docs/hr-service-agent/scope',['五、需求范围','做与不做','非全客户经理'],0],
    ['/docs/hr-service-agent/features',['本章怎么组织','6.1 总链路'],0],
    ['/docs/hr-service-agent/6-1',['6.1 总链路','域判定','三个出口'],0],
    ['/docs/hr-service-agent/6-2',['6.2 域判定','识别特征','边界情况'],0],
    ['/docs/hr-service-agent/6-3',['6.3 薪酬','三类取数通道','裁剪清单','四步求证链','不服归因'],2],
    ['/docs/hr-service-agent/6-4',['6.4 请假','假期类型','非全'],1],
    ['/docs/hr-service-agent/6-5',['6.5 调班顶班','要收齐哪些要素','非全推拿师'],1],
    ['/docs/hr-service-agent/6-6',['6.6 离职','不推算离职结算'],1],
    ['/docs/hr-service-agent/6-7',['6.7 特殊联系','为什么连「你可能属于','为什么限次'],0],
    ['/docs/hr-service-agent/6-8',['6.8 五类共用规则','三道通用围墙','四层作答深度','通道与额度','会话生命周期'],0],
    ['/docs/hr-service-agent/6-9',['6.9 争议升级','三条解锁条件','预核查','接受咨询并开始处理'],1],
    ['/docs/hr-service-agent/6-10',['6.10 移动端界面','我的事项与工单','工单沟通'],2],
    ['/docs/hr-service-agent/appendix',['已拍板','待决事项','入口名称与载体'],0]
  ]
  let ok=0,fail=0
  for(const [route,need,minImgs] of pages){
    const r=await check(route,need,minImgs)
    const pass = r.miss.length===0 && r.errs.length===0 && r.broken===0 && r.imgs>=minImgs
    if(pass){ok++;console.log('  ✓',route,`[${r.imgs}图]`)}
    else {fail++;console.log('  ✗',route, r.miss.length?'缺:'+r.miss.join(','):'', r.errs.length?'错:'+r.errs[0]:'', r.broken?'破图'+r.broken:'', r.imgs<minImgs?`图${r.imgs}<${minImgs}`:'')}
  }
  console.log(`\n${ok} 通过 / ${fail} 失败`)

  // 截图 6.3 与 6.9
  const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']})
  const p=await b.newPage();await p.setViewport({width:1440,height:1200})
  for(const [r,f] of [['/docs/hr-service-agent/6-3','ha-63-final.png'],['/docs/hr-service-agent/6-9','ha-69-final.png'],['/docs/hr-service-agent/6-10','ha-610-final.png']]){
    await p.goto(`${BASE}${r}`,{waitUntil:'domcontentloaded'});await sleep(2400)
    await p.screenshot({path:path.join(OUT,f)})
  }
  await b.close()
})()
