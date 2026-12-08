/* 验证 C-1 逐项清单完整迁移 */
const puppeteer=require('puppeteer-core')
const path=require('path')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
;(async()=>{
  const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--no-sandbox']})
  try{
    const p=await b.newPage();await p.setViewport({width:1440,height:1200})
    await p.goto('http://127.0.0.1:5173/docs/hr-service-agent/6-3',{waitUntil:'domcontentloaded',timeout:60000})
    await sleep(2600)
    const t=await p.evaluate(()=>document.body.innerText)
    const rows=await p.$$eval('.fml-table tbody tr:not(.grp)',e=>e.length)
    const grps=await p.$$eval('.fml-table tr.grp',e=>e.map(x=>x.textContent.trim()))
    const checks={
      'C-1 标题':t.includes('C-1 逐项清单：76 项现金项逐项定档'),
      'C-1.1 客户经理34项':t.includes('C-1.1 全职客户经理 · 现金 34 项'),
      'C-1.2 全职推拿师14项':t.includes('C-1.2 全职推拿师 · 现金 14 项'),
      'C-1.3 非全推拿师22项':t.includes('C-1.3 非全推拿师 · 现金 22 项'),
      '三条红线':t.includes('展开公式的三条红线'),
      '口径统计':t.includes('允许完整公式 16 项'),
      '不在场提示':t.includes('基础提成 24 V7'),
      '计件客次收入':t.includes('计件客次收入'),
      '一类门店时段激励':t.includes('一类门店时段激励'),
      '接待申诉扣回':t.includes('接待申诉扣回')
    }
    Object.entries(checks).forEach(([k,v])=>console.log(v?'✓':'✗',k))
    console.log('\n表格数据行:',rows,'| 分组行:',grps.length)
    console.log('分组:',grps.join(' / '))
    console.log('预期 70 项现金项（34+14+22）：', rows===70?'✓ 完全一致':'✗ 实际'+rows)

    // 截图
    await p.evaluate(()=>{const el=document.getElementById('ha-633c');if(el)el.scrollIntoView({block:'start'})})
    await sleep(800)
    await p.screenshot({path:path.join(__dirname,'../.workbuddy/shots-salary-agent/ha-c1-full.png')})
  } finally { await b.close() }
})()
