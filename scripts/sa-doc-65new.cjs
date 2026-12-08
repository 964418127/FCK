/* 验证 6.5 按模块拆分后的结构与截图 */
const puppeteer=require('puppeteer-core')
const path=require('path')
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
;(async()=>{
  const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']})
  try{
    const p=await b.newPage();await p.setViewport({width:1600,height:1200})
    await p.goto('http://127.0.0.1:5173/docs/salary-agent/6-5',{waitUntil:'domcontentloaded',timeout:60000})
    await sleep(2800)
    const t=await p.evaluate(()=>document.body.innerText)
    const imgs=await p.$$eval('.doc-screens img',e=>e.map(i=>({w:i.naturalWidth})))
    const need=['6.5.1 移动端功能地图','6.5.2 模块一：人事服务','6.5.3 模块二：我的事项与工单','6.5.4 模块三：历史对话','6.5.5 规则：事务单与人工出口','6.5.6 规则：IM 通道控制']
    console.log('模块小节:', need.filter(n=>!t.includes(n)).length?'缺'+need.filter(n=>!t.includes(n)).join(','):'全部就位')
    console.log('五类场景子标题:', ['① 薪酬','② 常乐豆','③ 本月预估','④ 请假','⑤ 调班顶班','⑥ 特殊联系','⑦ 离职'].filter(n=>!t.includes(n)).length?'缺':'全部就位')
    console.log('功能地图表:', t.includes('移动端不是一个页面干所有事') && t.includes('/mobile-salary-agent/hr-chat'))
    console.log('截图:', imgs.length, '张 | 破图:', imgs.filter(i=>i.w===0).length)

    // 展开目录
    await p.evaluate(()=>{const btn=document.querySelector('.toc-toggle-btn');if(btn)btn.click()})
    await sleep(800)
    const toc=await p.evaluate(()=>[...document.querySelectorAll('.toc-list li')].map(li=>({t:li.textContent.trim(),sub:li.classList.contains('sub')})))
    console.log('\n目录项:',toc.length)
    toc.forEach(i=>console.log(i.sub?'  ├ ':'  ','',i.t))
    await p.screenshot({path:path.join(__dirname,'../.workbuddy/shots-salary-agent/doc-65-modules.png')})
  } finally { await b.close() }
})()
