/* 验证：搜索框白底有边框、页头按钮为文字"筛选" */
const puppeteer=require('puppeteer-core')
const path=require('path')
const OUT=path.join(__dirname,'../.workbuddy/shots-salary-agent')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
;(async()=>{
const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--no-sandbox']})
const p=await b.newPage();await p.setViewport({width:430,height:930,deviceScaleFactor:2})
const errs=[];p.on('pageerror',e=>errs.push(String(e)))
await p.goto('http://127.0.0.1:5173/mobile-salary-agent/hr',{waitUntil:'domcontentloaded'})
await sleep(1600)

const st=await p.evaluate(()=>{
  const s=document.querySelector('.search-row')
  const cs=getComputedStyle(s)
  const btn=document.querySelector('.hdr-filter')
  return {
    searchBg: cs.backgroundColor,
    searchBorder: cs.borderColor,
    pageBg: getComputedStyle(document.querySelector('.m-page')).backgroundColor,
    btnText: btn.textContent.replace(/\d/g,'').trim(),
    hasIcon: !!btn.querySelector('.el-icon')
  }
})
console.log('搜索框背景:', st.searchBg, '| 有边框:', st.searchBorder)
console.log('页面底色:', st.pageBg)
console.log('背景不同于页面:', st.searchBg !== st.pageBg)
console.log('筛选按钮为文字:', st.btnText === '筛选', '| 无图标:', !st.hasIcon)
await p.screenshot({path:path.join(OUT,'v225-search-fixed.png')})
console.log('\n报错:',errs.length?errs.slice(0,2):'无')
await b.close()})()
