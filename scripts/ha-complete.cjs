/* 全量核对：旧文档 9 块缺失内容是否补齐 */
const puppeteer=require('puppeteer-core')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE='http://127.0.0.1:5173'

async function txt(route){
  const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']})
  try{const p=await b.newPage();await p.setViewport({width:1440,height:1000});
  await p.goto(`${BASE}${route}`,{waitUntil:'domcontentloaded',timeout:60000});await sleep(2300);
  return await p.evaluate(()=>document.body.innerText)}finally{await b.close()}
}
;(async()=>{
  const t68=await txt('/docs/hr-service-agent/6-8')
  const t63=await txt('/docs/hr-service-agent/6-3')
  const t69=await txt('/docs/hr-service-agent/6-9')

  const checks=[
    ['6.8.1.1 员工侧表达原则', t68.includes('员工侧表达原则：围墙的输出侧纪律')],
    ['　围墙不预告', t68.includes('围墙不预告')],
    ['　思考链不出门', t68.includes('思考链不出门')],
    ['　机制词不上墙', t68.includes('机制词不上墙')],
    ['　演示辅具不进业务面', t68.includes('演示辅具不进业务面')],
    ['6.8.1.2 显示名称映射', t68.includes('显示名称映射：员工只认显示名')],
    ['　名字带获豆但不是豆', t68.includes('三级合伙人激励')],
    ['6.8.5 事务单规则', t68.includes('6.8.5 事务单规则')],
    ['6.8.6 IM 通道控制', t68.includes('6.8.6 IM 通道控制')],
    ['　仅推拿师客户经理', t68.includes('仅推拿师、客户经理')],
    ['　总部不受限', t68.includes('总部及其他职能岗位不受限制')],
    ['　不能一刀切', t68.includes('不能一刀切对全员生效')],
    ['6.3.3.1 归层判据', t63.includes('归层判据：凭什么进 L1')],
    ['　三条同时满足', t63.includes('三条同时满足')],
    ['6.3.3.2 三岗位归类', t63.includes('按底账归层：三岗位主要项归类')],
    ['　形式与深度两回事', t63.includes('形式与深度是两回事')],
    ['6.3.3.3 公式开放度', t63.includes('公式开放度：哪些项允许查公式')],
    ['　三条红线', t63.includes('展开公式的三条红线')],
    ['6.3.3.4 C-1 逐项', t63.includes('C-1 逐项清单：76 项现金项逐项定档')],
    ['6.3.3.5 层外兜底', t63.includes('层外问题：追问兜底')],
    ['　常乐豆固定句', t63.includes('常乐豆相关问题目前仅提供账户级汇总')],
    ['6.9 工单六条目', t69.includes('工单携带哪些条目')],
    ['　预核查报告条目', t69.includes('只复核不判定，判定权在人事')]
  ]
  let ok=0
  checks.forEach(([k,v])=>{if(v)ok++;console.log(v?'  ✓':'  ✗',k)})
  console.log(`\n${ok}/${checks.length} 项就位`)
})()
