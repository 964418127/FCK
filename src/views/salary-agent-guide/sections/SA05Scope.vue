<template>
  <DocShell
    :toc-items="tocItems"
    title="五、需求范围"
    subtitle="宏观设计：两段式——第 1 段打通场景到人事的通路，第 2 段用 Agent 把接触人事的机会压到最小"
    version="v2.11"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="sa-scope-lead" class="section">
      <div class="section-header">
        <h2>五、需求范围</h2>
        <DocCopyButton section-id="sa-scope-lead" />
      </div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>员工从统一入口【人事服务】进来，Agent 在一线接待——
        薪酬域内做自查自证（查与证，6.1–6.4），薪酬域外按事务类型引导。
        整个产品的范围分<strong>两段</strong>：第 1 段解决「场景怎么连到人事」，第 2 段解决「怎么尽量不用连到人事」。
        两段都指向同一个收口：员工手里没有「找人事聊」的按钮，所有到人事的路都收成一条基于事由的沟通申请。
        <br /><br />
        本章只讲<strong>宏观设计</strong>：两段式的全局结构、五类场景的通路、通道的主题边界与队列规则、
        以及第 2 段要逐场景拆的减量方法论。明细不在这里堆——薪酬域的支撑侧与求证在 <strong>6.1–6.4</strong>，
        入口、事务单与会话在 <strong>6.5</strong>，争议升级与薪酬工单在 <strong>6.6</strong>。
      </div>
    </div>

    <div id="sa-scope-map" class="section">
      <div class="section-header">
        <h2>5.1 一张图看全局：两段式设计</h2>
        <DocCopyButton section-id="sa-scope-map" />
      </div>
      <p class="doc-p">
        上排是<strong>五类场景</strong>，Agent 在一线的服务深度各不同——但殊途同归：需要人事时都收成一条
        <strong>基于通道的沟通申请</strong>。中段是<strong>第 1 段·通路</strong>：人事接单后基于该申请开一段新聊天。
        下段是<strong>第 2 段·减量</strong>：逐场景追问「为什么要人事、人事到底审什么」，把 Agent 能做的就地做掉，
        只剩非人不可的才走到通路。旁路是 IM 直聊拦截。
      </p>
      <svg viewBox="0 0 680 452" class="doc-svg" role="img" aria-label="两段式全局图：五类场景薪酬、请假、调班顶班、离职、特殊联系，Agent 一线服务深度不同，殊途同归到基于通道的沟通申请；第1段通路人事接单开新聊天；第2段减量逐场景拆人事介入点；旁路 IM 直聊拦截">
        <title>两段式全局：五类场景、通路、减量与旁路</title>
        <defs>
          <marker id="saArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#888780" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
        </defs>

        <!-- 五类场景 -->
        <text x="30" y="18" font-size="12" font-weight="600" fill="#0C447C">行为侧：五类场景，Agent 一线服务深度不同</text>
        <rect x="30" y="28" width="114" height="58" rx="10" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/>
        <text x="87" y="50" text-anchor="middle" font-size="12" font-weight="500" fill="#085041">薪酬</text>
        <text x="87" y="68" text-anchor="middle" font-size="9.5" fill="#0F6E56">完整求证链</text>
        <text x="87" y="80" text-anchor="middle" font-size="9.5" fill="#0F6E56">6.1–6.4</text>
        <rect x="156" y="28" width="114" height="58" rx="10" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/>
        <text x="213" y="50" text-anchor="middle" font-size="12" font-weight="500" fill="#0C447C">请假</text>
        <text x="213" y="68" text-anchor="middle" font-size="9.5" fill="#185FA5">展示假期</text>
        <text x="213" y="80" text-anchor="middle" font-size="9.5" fill="#185FA5">标准内自动审核</text>
        <rect x="282" y="28" width="114" height="58" rx="10" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/>
        <text x="339" y="50" text-anchor="middle" font-size="12" font-weight="500" fill="#0C447C">调班&amp;顶班</text>
        <text x="339" y="68" text-anchor="middle" font-size="9.5" fill="#185FA5">受理转协调</text>
        <text x="339" y="80" text-anchor="middle" font-size="9.5" fill="#185FA5">非全主诉求</text>
        <rect x="408" y="28" width="114" height="58" rx="10" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/>
        <text x="465" y="50" text-anchor="middle" font-size="12" font-weight="500" fill="#0C447C">离职</text>
        <text x="465" y="68" text-anchor="middle" font-size="9.5" fill="#185FA5">事实与日期告知</text>
        <text x="465" y="80" text-anchor="middle" font-size="9.5" fill="#185FA5">按 7.1 交付口径</text>
        <rect x="534" y="28" width="114" height="58" rx="10" fill="#FAEEDA" stroke="#854F0B" stroke-width="0.5"/>
        <text x="591" y="50" text-anchor="middle" font-size="12" font-weight="500" fill="#633806">特殊联系</text>
        <text x="591" y="68" text-anchor="middle" font-size="9.5" fill="#854F0B">月限 1 次</text>
        <text x="591" y="80" text-anchor="middle" font-size="9.5" fill="#854F0B">引导发内容含图</text>

        <!-- 汇聚 -->
        <path d="M87 86 L87 100 L340 100 L340 112" fill="none" stroke="#888780" stroke-width="1" marker-end="url(#saArr)"/>
        <path d="M591 86 L591 100 L340 100" fill="none" stroke="#888780" stroke-width="1"/>
        <text x="340" y="132" text-anchor="middle" font-size="11" fill="#5F5E5A">五类场景殊途同归：都是一条「基于通道的沟通申请」，员工侧没有「找人事聊」的按钮</text>

        <!-- 第 1 段通路 -->
        <text x="30" y="162" font-size="12" font-weight="600" fill="#0C447C">第 1 段 · 通路（已基本成型）：场景 → 人事</text>
        <rect x="30" y="174" width="184" height="62" rx="10" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/>
        <text x="122" y="196" text-anchor="middle" font-size="12" font-weight="500" fill="#085041">沟通申请</text>
        <text x="122" y="214" text-anchor="middle" font-size="9.5" fill="#0F6E56">以事由建立 · 队列排序</text>
        <text x="122" y="227" text-anchor="middle" font-size="9.5" fill="#0F6E56">主题 + 时间（5.3）</text>
        <line x1="216" y1="205" x2="248" y2="205" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#saArr)"/>
        <rect x="250" y="174" width="184" height="62" rx="10" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/>
        <text x="342" y="196" text-anchor="middle" font-size="12" font-weight="500" fill="#085041">人事接单</text>
        <text x="342" y="214" text-anchor="middle" font-size="9.5" fill="#0F6E56">薪酬内部 P0–P2 保留</text>
        <text x="342" y="227" text-anchor="middle" font-size="9.5" fill="#0F6E56">大类排序见 5.3</text>
        <line x1="436" y1="205" x2="468" y2="205" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#saArr)"/>
        <rect x="470" y="174" width="178" height="62" rx="10" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/>
        <text x="559" y="196" text-anchor="middle" font-size="12" font-weight="500" fill="#085041">基于申请开新聊天</text>
        <text x="559" y="214" text-anchor="middle" font-size="9.5" fill="#0F6E56">scoped：只聊本场景</text>
        <text x="559" y="227" text-anchor="middle" font-size="9.5" fill="#0F6E56">多轮回复 · 见 5.3</text>

        <!-- 第 2 段减量 -->
        <text x="30" y="272" font-size="12" font-weight="600" fill="#633806">第 2 段 · 减量（逐场景拆，规则待补）：把接触人事的机会压到最小</text>
        <rect x="30" y="284" width="228" height="62" rx="10" fill="#FAEEDA" stroke="#854F0B" stroke-width="0.5"/>
        <text x="144" y="306" text-anchor="middle" font-size="12" font-weight="500" fill="#633806">逐场景追问</text>
        <text x="144" y="324" text-anchor="middle" font-size="9.5" fill="#854F0B">为什么要人事？人事审 / 做什么？</text>
        <text x="144" y="337" text-anchor="middle" font-size="9.5" fill="#854F0B">如：请假审的到底是什么</text>
        <line x1="260" y1="315" x2="292" y2="315" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#saArr)"/>
        <rect x="294" y="284" width="176" height="62" rx="10" fill="#EAF3DE" stroke="#3B6D11" stroke-width="0.5"/>
        <text x="382" y="306" text-anchor="middle" font-size="12" font-weight="500" fill="#27500A">Agent 能做的</text>
        <text x="382" y="324" text-anchor="middle" font-size="9.5" fill="#3B6D11">就地做掉 · 不建通道</text>
        <text x="382" y="337" text-anchor="middle" font-size="9.5" fill="#3B6D11">如：标准内假期自动审</text>
        <line x1="472" y1="315" x2="500" y2="315" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#saArr)"/>
        <rect x="502" y="284" width="146" height="62" rx="10" fill="#FCEBEB" stroke="#A32D2D" stroke-width="0.5"/>
        <text x="575" y="306" text-anchor="middle" font-size="12" font-weight="500" fill="#791F1F">人事非做不可</text>
        <text x="575" y="324" text-anchor="middle" font-size="9.5" fill="#A32D2D">才建沟通申请</text>
        <text x="575" y="337" text-anchor="middle" font-size="9.5" fill="#A32D2D">越收越小</text>

        <!-- IM 旁路 -->
        <rect x="30" y="368" width="618" height="42" rx="10" fill="#FFFFFF" stroke="#888780" stroke-width="0.8" stroke-dasharray="5 3"/>
        <text x="339" y="385" text-anchor="middle" font-size="11" font-weight="500" fill="#5F5E5A">旁路 · IM 直聊拦截（6.5）：仅推拿师 / 客户经理不可主动直聊人事 · 引导回【人事服务】</text>
        <text x="339" y="401" text-anchor="middle" font-size="10" fill="#888780">人事可主动找员工（兜底口子始终开放）；总部等其他岗位不受此限，照旧 IM 直聊</text>

        <text x="30" y="434" font-size="10" fill="#888780">注：第 2 段的具体规则需逐场景确认后补入，本图只表达方法论与收口方向；未确认前不写死结论。</text>
      </svg>
      <p class="arch-cap">
        两段不是两期，是同一个入口里的两层设计：第 1 段保证「要找人事时找得到」，第 2 段保证「能不找就不找」。
        所有通道都绑在事由上——开通道不等于开自由聊天口；唯一例外是特殊联系，它本身就是一个受限的权益。
      </p>
    </div>

    <div id="sa-scope-deep" class="section">
      <div class="section-header">
        <h3>薪酬域深度链路：行为侧、支撑侧与争议升级</h3>
        <DocCopyButton section-id="sa-scope-deep" />
      </div>
      <p class="doc-p">
        宏观图讲「场景怎么到人事」，但每个场景内部都有一条<strong>自己的深度链路</strong>——
        一条提问怎么被处理、答案只能从哪来、员工摇头之后走哪条路。薪酬域链路最长，先行成图如下；
        其余四类的链路在第 2 段拆完后按同款画法逐个补图，第 5 章不留全宏观的章。
      </p>
      <svg viewBox="0 0 680 570" class="doc-svg" role="img" aria-label="薪酬域深度链路：行为侧（员工提问、身份判定、按深度作答）与支撑侧（工资条快照、政策参数命中值、政策资料仓库、本人业务事实、常乐豆账户级汇总五个数据实体，围墙之内）上下对齐；底部为争议升级链路：复核闸门、Agent 判定成单、预核查与优先级、人事接单开通道，旁路为 IM 直聊拦截">
        <title>薪酬域深度链路：行为侧、支撑侧与争议升级</title>
        <defs>
          <marker id="saArrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#888780" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
        </defs>

        <text x="30" y="20" font-size="12" font-weight="600" fill="#0C447C">行为侧：一条提问怎么被处理</text>
        <rect x="30" y="32" width="150" height="64" rx="10" fill="#F1EFE8" stroke="#888780" stroke-width="0.5"/>
        <text x="105" y="56" text-anchor="middle" font-size="13" font-weight="500" fill="#2C2C2A">员工提问</text>
        <text x="105" y="72" text-anchor="middle" font-size="10.5" fill="#888780">「3 号客次提成为什么是 15 块」</text>
        <text x="105" y="86" text-anchor="middle" font-size="10.5" fill="#888780">「我的保底是多少」</text>

        <line x1="182" y1="64" x2="202" y2="64" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#saArrB)"/>

        <rect x="208" y="32" width="160" height="64" rx="10" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/>
        <text x="288" y="54" text-anchor="middle" font-size="13" font-weight="500" fill="#0C447C">① 身份判定</text>
        <text x="288" y="70" text-anchor="middle" font-size="10.5" fill="#185FA5">登录态说了算</text>
        <text x="288" y="84" text-anchor="middle" font-size="10.5" fill="#185FA5">对话改不了查询对象</text>

        <line x1="370" y1="64" x2="390" y2="64" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#saArrB)"/>

        <rect x="396" y="32" width="254" height="64" rx="10" fill="#EAF3DE" stroke="#3B6D11" stroke-width="0.5"/>
        <text x="523" y="52" text-anchor="middle" font-size="13" font-weight="500" fill="#27500A">② 定位薪酬项 · 按深度作答</text>
        <text x="523" y="68" text-anchor="middle" font-size="10.5" fill="#3B6D11">求证层还原事实→规则→计算 · 结论层只报数</text>
        <text x="523" y="82" text-anchor="middle" font-size="10.5" fill="#3B6D11">账户级层只给三数 · 层外追问固定兜底句</text>

        <text x="30" y="130" font-size="12" font-weight="600" fill="#712B13">支撑侧：Agent 的知识面（6.1）—— 两层围墙之内（6.2）</text>
        <rect x="30" y="140" width="620" height="186" rx="14" fill="#FAECE7" stroke="#993C1D" stroke-width="1" stroke-dasharray="7 4"/>
        <rect x="48" y="158" width="114" height="72" rx="9" fill="#FFFFFF" stroke="#993C1D" stroke-width="0.5"/>
        <text x="105" y="180" text-anchor="middle" font-size="11.5" font-weight="500" fill="#712B13">工资条快照</text>
        <text x="105" y="196" text-anchor="middle" font-size="10" fill="#993C1D">已发放 · 本人名下</text>
        <text x="105" y="210" text-anchor="middle" font-size="10" fill="#993C1D">敏感字段喂前剥除</text>
        <rect x="172" y="158" width="114" height="72" rx="9" fill="#FFFFFF" stroke="#993C1D" stroke-width="0.5"/>
        <text x="229" y="180" text-anchor="middle" font-size="11.5" font-weight="500" fill="#712B13">政策参数命中值</text>
        <text x="229" y="196" text-anchor="middle" font-size="10" fill="#993C1D">保底 · 单价 · 档位</text>
        <text x="229" y="210" text-anchor="middle" font-size="10" fill="#993C1D">系统注入 · 不可改</text>
        <rect x="296" y="158" width="114" height="72" rx="9" fill="#FFFFFF" stroke="#993C1D" stroke-width="0.8"/>
        <text x="353" y="180" text-anchor="middle" font-size="11.5" font-weight="500" fill="#712B13">政策资料仓库</text>
        <text x="353" y="196" text-anchor="middle" font-size="10" fill="#993C1D">政策文案 · 规则说明</text>
        <text x="353" y="210" text-anchor="middle" font-size="10" fill="#A32D2D">支持维护更新</text>
        <rect x="420" y="158" width="114" height="72" rx="9" fill="#FFFFFF" stroke="#993C1D" stroke-width="0.5"/>
        <text x="477" y="180" text-anchor="middle" font-size="11.5" font-weight="500" fill="#712B13">本人业务事实</text>
        <text x="477" y="196" text-anchor="middle" font-size="10" fill="#993C1D">排班 · 出勤 · 订单 · 卫生</text>
        <text x="477" y="210" text-anchor="middle" font-size="10" fill="#993C1D">按岗位罗列（6.1）</text>
        <rect x="544" y="158" width="88" height="72" rx="9" fill="#FFFFFF" stroke="#993C1D" stroke-width="0.5"/>
        <text x="588" y="180" text-anchor="middle" font-size="11.5" font-weight="500" fill="#712B13">常乐豆账户</text>
        <text x="588" y="196" text-anchor="middle" font-size="10" fill="#993C1D">只导出三数</text>
        <text x="588" y="210" text-anchor="middle" font-size="10" fill="#993C1D">分类不导出</text>

        <text x="340" y="254" text-anchor="middle" font-size="10.5" fill="#993C1D">通用围墙：别人的数据不在场 · 敏感解释不在场 · 只读无写路径</text>
        <text x="340" y="270" text-anchor="middle" font-size="10.5" fill="#993C1D">岗位差异围墙：按底账（7.2–7.4）逐项定每个岗位「什么不在场」</text>
        <text x="340" y="292" text-anchor="middle" font-size="10.5" fill="#712B13">底账（107 项 · 逐项标深度）+ 应答规则（四层口径与兜底句）一起构成知识面</text>

        <line x1="523" y1="326" x2="523" y2="100" stroke="#888780" stroke-width="1" fill="none" stroke-dasharray="4 3" marker-end="url(#saArrB)"/>
        <text x="536" y="118" font-size="10.5" fill="#888780">答案只能来自这里 ↑</text>

        <line x1="340" y1="326" x2="340" y2="350" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#saArrB)"/>
        <text x="356" y="344" font-size="10.5" fill="#888780">求证后仍不服</text>

        <text x="30" y="368" font-size="12" font-weight="600" fill="#712B13">争议升级链路（6.6）：员工摇头之后 —— 闸门在 Agent 侧，员工不持有工单入口</text>

        <rect x="30" y="380" width="148" height="66" rx="10" fill="#FCEBEB" stroke="#A32D2D" stroke-width="0.5"/>
        <text x="104" y="400" text-anchor="middle" font-size="12" font-weight="500" fill="#7A1F1F">复核闸门</text>
        <text x="104" y="416" text-anchor="middle" font-size="10" fill="#A32D2D">归因 → 取证三问 → 复核 ≥2 轮</text>
        <text x="104" y="430" text-anchor="middle" font-size="10" fill="#A32D2D">员工全程没有工单按钮</text>

        <line x1="178" y1="413" x2="196" y2="413" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#saArrB)"/>

        <rect x="200" y="380" width="148" height="66" rx="10" fill="#FCEBEB" stroke="#A32D2D" stroke-width="0.5"/>
        <text x="274" y="400" text-anchor="middle" font-size="12" font-weight="500" fill="#7A1F1F">Agent 判定成单</text>
        <text x="274" y="416" text-anchor="middle" font-size="10" fill="#A32D2D">规则不认 + 复核无法消解</text>
        <text x="274" y="430" text-anchor="middle" font-size="10" fill="#A32D2D">员工确认 · 扣当月额度（2 次/月）</text>

        <line x1="348" y1="413" x2="366" y2="413" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#saArrB)"/>

        <rect x="370" y="380" width="148" height="66" rx="10" fill="#FCEBEB" stroke="#A32D2D" stroke-width="0.5"/>
        <text x="444" y="400" text-anchor="middle" font-size="12" font-weight="500" fill="#7A1F1F">预核查 · 优先级</text>
        <text x="444" y="416" text-anchor="middle" font-size="10" fill="#A32D2D">按求证链重查一遍 · 只复核不判定</text>
        <text x="444" y="430" text-anchor="middle" font-size="10" fill="#A32D2D">P1–P3 排队（人事侧内部）</text>

        <line x1="518" y1="413" x2="536" y2="413" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#saArrB)"/>

        <rect x="540" y="380" width="110" height="66" rx="10" fill="#FAEEDA" stroke="#854F0B" stroke-width="0.5"/>
        <text x="595" y="400" text-anchor="middle" font-size="12" font-weight="500" fill="#633806">人事处理</text>
        <text x="595" y="416" text-anchor="middle" font-size="10" fill="#854F0B">移动端工单入口</text>
        <text x="595" y="430" text-anchor="middle" font-size="10" fill="#854F0B">接单开通道 · 多轮回复</text>

        <rect x="30" y="462" width="620" height="44" rx="10" fill="#FFFFFF" stroke="#888780" stroke-width="0.8" stroke-dasharray="5 3"/>
        <text x="340" y="480" text-anchor="middle" font-size="11" font-weight="500" fill="#5F5E5A">旁路 · IM 直聊拦截（6.5）：员工不可主动直聊人事 · 引导回【人事服务】完成分流</text>
        <text x="340" y="496" text-anchor="middle" font-size="10.5" fill="#888780">人事可主动找员工（兜底口子始终开放）；员工侧主动通道：事务单 + 工单补充说明，均在入口内发起</text>
      </svg>
      <p class="arch-cap">
        链路上没有「凭空算」这一步：Agent 不做凭空试算，回答的一切数字都从支撑侧五个实体里读出来——
        算薪前的本月预估也来自业务事实累计与现行单价的读数（6.1），不是 Agent 会自己算。
        争议升级同样没有「直通人工」这一步：工单是复核闸门走完后 Agent 判定产生的，不是员工点按钮产生的（6.6）。
      </p>
    </div>

    <div id="sa-scope-deep-leave" class="section">
      <div class="section-header">
        <h3>请假域深度链路：行为侧、支撑侧与人事出口</h3>
        <DocCopyButton section-id="sa-scope-deep-leave" />
      </div>
      <p class="doc-p">
        与薪酬域同款画法：行为侧讲一条请假诉求怎么被处理，支撑侧讲四个数据来源，右侧一条人事出口。
        与薪酬域的关键差别：请假<strong>没有争议升级链路</strong> ——
        超出标准的审核由假勤系统独立完成，事务单只负责把事由递到归属人事经理手里，
        Agent 不代审、不判断结果，所以没有闸门段。
      </p>
      <svg viewBox="0 0 680 430" class="doc-svg" role="img" aria-label="请假域深度链路：行为侧（员工诉求、余额与名额判定、标准内自助或需审核转事务单）与支撑侧（假期余额=额度方案与扣减流水、当天名额=排班排假系统查询结论、月标准=假勤政策规则枚举、归属关系=员工与人事经理的归属数据）上下对齐；右侧人事出口：事务单带事由与快照递归属人事经理，审核在假勤系统">
        <title>请假域深度链路：行为侧、支撑侧与人事出口</title>
        <defs>
          <marker id="saLvArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#888780" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
        </defs>

        <text x="30" y="20" font-size="12" font-weight="600" fill="#0C447C">行为侧：一条请假诉求怎么被处理</text>
        <rect x="30" y="32" width="130" height="64" rx="10" fill="#F1EFE8" stroke="#888780" stroke-width="0.5"/>
        <text x="95" y="56" text-anchor="middle" font-size="13" font-weight="500" fill="#2C2C2A">员工诉求</text>
        <text x="95" y="72" text-anchor="middle" font-size="10.5" fill="#888780">「12 月 3 日想请一天班次假」</text>
        <text x="95" y="86" text-anchor="middle" font-size="10.5" fill="#888780">「我想请假」</text>

        <line x1="162" y1="64" x2="180" y2="64" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#saLvArr)"/>

        <rect x="186" y="32" width="196" height="64" rx="10" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/>
        <text x="284" y="52" text-anchor="middle" font-size="13" font-weight="500" fill="#0C447C">① 展示余额 · 查当天名额</text>
        <text x="284" y="68" text-anchor="middle" font-size="10.5" fill="#185FA5">三类假期余额 + 当天名额余量</text>
        <text x="284" y="82" text-anchor="middle" font-size="10.5" fill="#185FA5">员工自己判断要不要人审</text>

        <line x1="384" y1="64" x2="402" y2="64" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#saLvArr)"/>

        <rect x="408" y="32" width="242" height="64" rx="10" fill="#EAF3DE" stroke="#3B6D11" stroke-width="0.5"/>
        <text x="529" y="52" text-anchor="middle" font-size="13" font-weight="500" fill="#27500A">② 判定：标准内 / 需审核</text>
        <text x="529" y="68" text-anchor="middle" font-size="10.5" fill="#3B6D11">有名额且在月标准内 → 假勤入口自助提交</text>
        <text x="529" y="82" text-anchor="middle" font-size="10.5" fill="#3B6D11">无名额或超出标准 → 事务单转人事</text>

        <text x="30" y="130" font-size="12" font-weight="600" fill="#712B13">支撑侧：四个数据来源 —— 每个数都有出处，不凭空算</text>
        <rect x="30" y="140" width="620" height="120" rx="14" fill="#FAECE7" stroke="#993C1D" stroke-width="1" stroke-dasharray="7 4"/>
        <rect x="48" y="158" width="138" height="84" rx="9" fill="#FFFFFF" stroke="#993C1D" stroke-width="0.5"/>
        <text x="117" y="180" text-anchor="middle" font-size="11.5" font-weight="500" fill="#712B13">假期余额</text>
        <text x="117" y="196" text-anchor="middle" font-size="10" fill="#993C1D">假勤：额度方案 + 扣减流水</text>
        <text x="117" y="210" text-anchor="middle" font-size="10" fill="#993C1D">名义额度 − 已用 = 余额</text>
        <text x="117" y="226" text-anchor="middle" font-size="10" fill="#A32D2D">本人名下</text>
        <rect x="198" y="158" width="138" height="84" rx="9" fill="#FFFFFF" stroke="#993C1D" stroke-width="0.5"/>
        <text x="267" y="180" text-anchor="middle" font-size="11.5" font-weight="500" fill="#712B13">当天休假名额</text>
        <text x="267" y="196" text-anchor="middle" font-size="10" fill="#993C1D">排班排假系统的结论</text>
        <text x="267" y="210" text-anchor="middle" font-size="10" fill="#993C1D">提供查询功能供 Agent 读</text>
        <text x="267" y="226" text-anchor="middle" font-size="10" fill="#A32D2D">按日期 × 门店</text>
        <rect x="348" y="158" width="138" height="84" rx="9" fill="#FFFFFF" stroke="#993C1D" stroke-width="0.5"/>
        <text x="417" y="180" text-anchor="middle" font-size="11.5" font-weight="500" fill="#712B13">月标准</text>
        <text x="417" y="196" text-anchor="middle" font-size="10" fill="#993C1D">业务定义的系统结论</text>
        <text x="417" y="210" text-anchor="middle" font-size="10" fill="#993C1D">枚举的规则值（如班次假 4 天/月）</text>
        <text x="417" y="226" text-anchor="middle" font-size="10" fill="#A32D2D">来源：假勤政策</text>
        <rect x="498" y="158" width="134" height="84" rx="9" fill="#FFFFFF" stroke="#993C1D" stroke-width="0.5"/>
        <text x="565" y="180" text-anchor="middle" font-size="11.5" font-weight="500" fill="#712B13">归属关系</text>
        <text x="565" y="196" text-anchor="middle" font-size="10" fill="#993C1D">哪个员工归哪个人事经理</text>
        <text x="565" y="210" text-anchor="middle" font-size="10" fill="#993C1D">业务数据结果</text>
        <text x="565" y="226" text-anchor="middle" font-size="10" fill="#A32D2D">转人事时按此找对人</text>

        <line x1="529" y1="260" x2="529" y2="100" stroke="#888780" stroke-width="1" fill="none" stroke-dasharray="4 3" marker-end="url(#saLvArr)"/>
        <text x="542" y="118" font-size="10.5" fill="#888780">判定与作答只能来自这里 ↑</text>

        <line x1="340" y1="260" x2="340" y2="286" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#saLvArr)"/>
        <text x="356" y="278" font-size="10.5" fill="#888780">需审核（无名额 / 超出标准）</text>

        <rect x="150" y="292" width="380" height="76" rx="10" fill="#FAEEDA" stroke="#854F0B" stroke-width="0.5"/>
        <text x="340" y="316" text-anchor="middle" font-size="13" font-weight="500" fill="#633806">事务单：以「请假」事由找到归属人事经理</text>
        <text x="340" y="334" text-anchor="middle" font-size="10.5" fill="#854F0B">带假期类型 / 日期 / 事由 / 余额与名额快照 —— 帮员工快速递到人</text>
        <text x="340" y="350" text-anchor="middle" font-size="10.5" fill="#854F0B">审核由假勤系统独立完成 · Agent 不代审、不承诺时长与结果</text>

        <rect x="150" y="384" width="380" height="30" rx="8" fill="#FFFFFF" stroke="#888780" stroke-width="0.8" stroke-dasharray="5 3"/>
        <text x="340" y="403" text-anchor="middle" font-size="10.5" fill="#888780">标准内的自助提交也在假勤系统完成 —— 本产品只做入口与判定告知</text>
      </svg>
      <p class="arch-cap">
        与薪酬域的分工差异：薪酬的「人事出口」前有一段争议升级链路（归因 → 复核闸门 → 判定成单，6.6），
        因为钱算错了要查证；请假没有这段 —— 审核本来就是假勤系统的正常流程，Agent 的价值是
        让员工不用自己找人和排队，事由与快照一次递到位。
      </p>
    </div>

    <div id="sa-scope-scenes" class="section">
      <div class="section-header">
        <h2>5.2 第 1 段·通路：五类场景与殊途同归</h2>
        <DocCopyButton section-id="sa-scope-scenes" />
      </div>
      <p class="doc-p">
        入口统一为【人事服务】，场景清单是<strong>五类固定枚举</strong>：薪酬、请假、调班&amp;顶班、离职、特殊联系。
        各场景在 Agent 一线的服务深度不同，但凡是需要人事的，最终都收成同一条基于事由的沟通申请——
        人事接单后基于该申请开一段新聊天，通道只聊本场景的事。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 116px;">场景</th><th style="width: 190px;">Agent 一线服务</th><th style="width: 180px;">什么情况到人事</th><th>人事承接</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>薪酬</strong></td>
            <td>完整求证链：事实 → 规则 → 计算 → 判定（6.4）</td>
            <td>核实后仍不服，经复核闸门由 Agent 判定成单（6.6）</td>
            <td>薪酬工单：内部 P0–P2 保留，接单后开聊天通道、多轮回复</td>
          </tr>
          <tr>
            <td><strong>请假</strong></td>
            <td>进入即展示本人剩余假期；标准以内自动审核</td>
            <td>超出月标准 / 当天无休假名额 → 归属人事经理审核（假勤系统）</td>
            <td>以「请假」事由建通道；审核在假勤体系，人事接单后按员工要求处理</td>
          </tr>
          <tr>
            <td><strong>调班&amp;顶班</strong></td>
            <td>受理登记</td>
            <td>需人事协调的</td>
            <td>接单后开聊天通道，只聊本场景</td>
          </tr>
          <tr>
            <td><strong>离职</strong></td>
            <td>告知事实与实际离职日期（既有交付口径）</td>
            <td>需人事办理的</td>
            <td>接单后开聊天通道，只聊本场景</td>
          </tr>
          <tr>
            <td><strong>特殊联系</strong></td>
            <td>引导员工描述问题、可发图片；不判智能优先级</td>
            <td>每月限 1 次，进入即提示；用掉即建通道</td>
            <td>基于这一次权益开一段新聊天（不是自由聊）</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>请假按岗位分（各岗位规则不同，人工只兜超出部分）：</strong>
        全职推拿师——班次假 4 天/月、临时假（按小时）、特殊情况请假；当天没有休假名额时需要审核（超出月标准的部分 + 临时假）。
        全职客户经理——月标准 4 天，超出标准才审核。
        非全推拿师——没有「请假」这个说法，一般报备后直接取消排班；目前主要走调班&amp;顶班。
        非全客户经理——未上线，规则同非全推拿师；本质上除薪酬与调班顶班外，找人事的事很少。
      </div>
    </div>

    <div id="sa-scope-channel" class="section">
      <div class="section-header">
        <h2>5.3 通道主题边界、队列与关闭</h2>
        <DocCopyButton section-id="sa-scope-channel" />
      </div>
      <p class="doc-p">
        通道是 <strong>scoped</strong> 的：绑在事由上，只聊本场景的事。这是「开通道」与「开自由聊天口」的分界线——
        只有特殊联系是例外，它本身是受限权益，允许员工自由发内容（含图片）。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">规则</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>主题边界</strong></td>
            <td>请假 / 调班顶班 / 离职 / 薪酬 / 特殊联系各自的通道只聊本场景；发与该场景无关的消息 → Agent 拦截，提示「与场景无关，消息未送达」。薪酬通道里若问题是「别的场景导致薪酬受影响」（如请假扣款、调班薪资变化），不拦、不转场，就地引导提供证据（描述 + 截图）</td>
          </tr>
          <tr>
            <td><strong>队列排序 · 第一层</strong></td>
            <td>跨事务类型按主题优先级：<strong>调班顶班 &gt; 请假 &gt; 离职 &gt; 薪酬</strong>；同一主题内按提出时间先后（先提先处理）</td>
          </tr>
          <tr>
            <td><strong>队列排序 · 第二层</strong></td>
            <td>薪酬工单内部的<strong>智能优先级 P0 / P1 / P2 保持不变</strong>，只在大类「薪酬」内部排序，不参与上面那层</td>
          </tr>
          <tr>
            <td><strong>关闭方式</strong></td>
            <td>人事经理手动关闭；或工单标记处理完成后 <strong>24 小时自动关闭</strong>。聊天通道取代原「一次答复即结案」，可多轮回复</td>
          </tr>
          <tr>
            <td><strong>请假审核的位置</strong></td>
            <td>请假的人工审核在假勤体系完成，本产品只以「请假」事由建一条沟通通道；人事接单后按员工要求处理</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>两层排序不矛盾：</strong>第一层决定「人事打开队列先看哪一类」，第二层决定「同一批薪酬单里先处理哪张」。
        第 2 段的减量作用于每一类场景：能自动的就地做掉，人工口子越收越小，只剩非人不可的才排队到人事。
      </div>
    </div>

    <div id="sa-scope-reduce" class="section">
      <div class="section-header">
        <h2>5.4 第 2 段·减量：逐场景拆人事介入点</h2>
        <DocCopyButton section-id="sa-scope-reduce" />
      </div>
      <p class="doc-p">
        第 1 段回答「怎么连到人事」，第 2 段回答「怎么尽量不连」。方法是逐场景追问两个问题：
        <strong>现在为什么需要人事？人事审核 / 处理的到底是什么？</strong>
        把答案拆成「Agent 能自动完成的部分」与「人事非做不可的部分」——前者就地做掉、不建通道，后者才建申请。
      </p>
      <div class="chain">
        <div class="chain-node on">
          <div class="cn-t">① 为什么要人事</div>
          <div class="cn-d">这个场景现在转人事，真正卡在哪一步</div>
        </div>
        <div class="chain-arrow">→</div>
        <div class="chain-node on">
          <div class="cn-t">② 人事到底审 / 做什么</div>
          <div class="cn-d">把「转人事」拆成具体的动作与判据</div>
        </div>
        <div class="chain-arrow">→</div>
        <div class="chain-node on">
          <div class="cn-t">③ 拆两半</div>
          <div class="cn-d">Agent 能做的 vs 人事非做不可的</div>
        </div>
        <div class="chain-arrow">→</div>
        <div class="chain-node">
          <div class="cn-t">④ 收口</div>
          <div class="cn-d">能自动的不建通道；非人不可的才建申请</div>
        </div>
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 116px;">场景</th><th>待拆的问题（第 2 段要逐条回答）</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>请假</strong></td><td>为什么需要人事审核？人事审核的到底是什么？（标准内已自动，人工只兜超出部分——超出部分的审核动作能否进一步由系统判据承担）</td></tr>
          <tr><td><strong>离职</strong></td><td>哪些事情 Agent 就可以完成？哪些需要人事一定介入？</td></tr>
          <tr><td><strong>调班&amp;顶班</strong></td><td>哪些协调可由系统规则直接判定，哪些必须人事介入</td></tr>
          <tr><td><strong>薪酬</strong></td><td>已在 6.1–6.6 拆完：能查的当场查证，不服才经闸门升级</td></tr>
          <tr><td><strong>特殊联系</strong></td><td>作为受限兜底权益，本身不参与减量——它存在的意义就是接住前四类都接不住的事</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>本节只搭结构、不写结论：</strong>请假审什么、离职哪些人事必做，正是第 2 段要拆的问题本身——
        规则已明确的直接写死（如薪酬域、标准内假期自动审核），尚未明确的由业务逐场景确认后补入，不预先编造。
      </div>
    </div>

    <div id="sa-scope-do" class="section">
      <div class="section-header">
        <h2>5.5 做与不做</h2>
        <DocCopyButton section-id="sa-scope-do" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 220px;">做</th><th>口径</th><th style="width: 110px;">详见</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>按岗位底账确定薪酬查询范围</strong></td><td>三个岗位（全职推拿师 / 全职客户经理 / 非全推拿师）各按现行薪酬项集合确定能查什么，底账见 7.2–7.4</td><td>6.1</td></tr>
          <tr><td><strong>两层围墙裁出数据面</strong></td><td>通用围墙三道对所有岗位一致；岗位差异围墙按底账定各岗位「什么不在场」</td><td>6.2</td></tr>
          <tr><td><strong>按应答深度分层作答</strong></td><td>每个薪酬项归入四层之一：完整求证 / 只答结论 / 账户级汇总 / 不在场；求证层的还原链路见 6.4</td><td>6.3</td></tr>
          <tr><td><strong>支撑侧五实体建设与维护</strong></td><td>工资条快照、政策参数命中值、政策资料仓库（含维护更新功能）、本人业务事实接入、常乐豆账户级汇总——见 6.1 数据源清单</td><td>6.1</td></tr>
          <tr><td><strong>前置分流（域判定）</strong></td><td>Agent 一线接待，按岗位底账判定是否薪酬域：域内作答，域外走事务单 —— 硬规则，不靠模型猜</td><td>6.5</td></tr>
          <tr><td><strong>五类场景的沟通申请</strong></td><td>薪酬 / 请假 / 调班顶班 / 离职 / 特殊联系，以事由建通道、多轮回复；队列按主题 + 时间排序，薪酬内部 P0–P2 保留</td><td>5.2 / 5.3</td></tr>
          <tr><td><strong>争议升级与薪酬工单</strong></td><td>归因 → 取证三问 → 复核闸门 → Agent 判定成单（员工确认扣额度）→ 预核查与优先级 → 人事接单开通道</td><td>6.6</td></tr>
        </tbody>
      </table>
      <table class="data-table" style="margin-top: 18px;">
        <thead>
          <tr><th style="width: 220px;">不做</th><th>原因</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>查任何他人信息</strong></td><td>围墙第一道：按姓名、按岗位、按门店查别人一律不可达，且对话内容不能改变查询对象（6.2）</td></tr>
          <tr><td><strong>修改 / 代发操作</strong></td><td>围墙第三道只读：薪酬数据不进写路径</td></tr>
          <tr><td><strong>试算与预估</strong></td><td>算薪前的<strong>本月</strong>业务累计按预估口径露出（非结论性、必带「以工资结算为准」标注，6.1）；未来月份业务未发生，试算不做；对<strong>已发放</strong>薪酬项还原计算过程是求证（6.4），照做</td></tr>
          <tr><td><strong>在途工资单</strong></td><td>只答已发放的；生成中、未发放的工资单一律不在数据面</td></tr>
          <tr><td><strong>受理申诉</strong></td><td>Agent 只查证不裁规则；不服走争议升级闸门（6.6），常乐豆类疑问不开放工单升级</td></tr>
          <tr><td><strong>员工直通人工 / 场景外闲聊</strong></td><td><strong>推拿师、客户经理</strong>没有「找人事聊」的按钮、IM 不可直聊人事；所有到人事的路都收成基于事由的沟通申请。通道只聊本场景，发无关消息被拦截（5.3）。总部等其他岗位不在闸门体系内，IM 直聊人事照旧</td></tr>
        </tbody>
      </table>
    </div>

    <div id="sa-scope-people" class="section">
      <div class="section-header">
        <h2>5.6 岗位覆盖：三个岗位可查，圈外待纳入</h2>
        <DocCopyButton section-id="sa-scope-people" />
      </div>
      <p class="doc-p">
        模块化薪酬明确支持的三个岗位进第一版：<strong>全职推拿师、全职客户经理、非全推拿师</strong>——
        各有现行薪酬项底账（7.2–7.4），围墙与应答深度按底账逐项落地。
        底账差异就是围墙差异：全职有常乐豆、社保公积金齐；非全纯现金、不缴社保公积金、个税按周预扣。
        本章的场景通路对四个岗位一视同仁；岗位差异只影响薪酬域「能查什么、答到多深」，不影响事务通路。
      </p>
      <svg viewBox="0 0 680 240" class="doc-svg" role="img" aria-label="岗位覆盖：全职推拿师、全职客户经理、非全推拿师三个岗位可查；非全客户经理与总部岗位暂不开放">
        <title>岗位覆盖</title>
        <rect x="24" y="26" width="208" height="104" rx="10" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/>
        <text x="128" y="52" text-anchor="middle" font-size="13" font-weight="500" fill="#0C447C">推拿师 · 全职</text>
        <text x="128" y="72" text-anchor="middle" font-size="11" fill="#185FA5">三模板并存 · 有常乐豆</text>
        <text x="128" y="88" text-anchor="middle" font-size="11" fill="#185FA5">社保 · 公积金 · 个税均有代扣</text>
        <text x="128" y="110" text-anchor="middle" font-size="11" fill="#3B6D11">底账 7.3（含深度标注）</text>
        <rect x="236" y="26" width="208" height="104" rx="10" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/>
        <text x="340" y="52" text-anchor="middle" font-size="13" font-weight="500" fill="#0C447C">客户经理 · 全职</text>
        <text x="340" y="72" text-anchor="middle" font-size="11" fill="#185FA5">单一策略 · 获豆分细 + 扣豆一项</text>
        <text x="340" y="88" text-anchor="middle" font-size="11" fill="#185FA5">社保 · 公积金 · 个税均有代扣</text>
        <text x="340" y="110" text-anchor="middle" font-size="11" fill="#3B6D11">底账 7.2（含深度标注）</text>
        <rect x="448" y="26" width="208" height="104" rx="10" fill="#EAF3DE" stroke="#3B6D11" stroke-width="0.5"/>
        <text x="552" y="52" text-anchor="middle" font-size="13" font-weight="500" fill="#27500A">推拿师 · 非全</text>
        <text x="552" y="72" text-anchor="middle" font-size="11" fill="#3B6D11">周薪模式 · 预扣个税 3% · 月末多退少补</text>
        <text x="552" y="88" text-anchor="middle" font-size="11" fill="#3B6D11">薪酬项全部现金 · 无社保公积金</text>
        <text x="552" y="110" text-anchor="middle" font-size="11" fill="#3B6D11">底账 7.4（含深度标注）</text>
        <rect x="24" y="142" width="312" height="42" rx="10" fill="#F4F4F0" stroke="#888780" stroke-width="0.8" stroke-dasharray="5 3"/>
        <text x="180" y="160" text-anchor="middle" font-size="12" font-weight="500" fill="#5F5E5A">客户经理 · 非全 —— 暂不开放</text>
        <text x="180" y="176" text-anchor="middle" font-size="11" fill="#888780">规则同非全推拿；纳入时补底账再开口径</text>
        <rect x="352" y="142" width="304" height="42" rx="10" fill="#F4F4F0" stroke="#888780" stroke-width="0.8" stroke-dasharray="5 3"/>
        <text x="504" y="160" text-anchor="middle" font-size="12" font-weight="500" fill="#5F5E5A">总部岗位 —— 第一版不开放</text>
        <text x="504" y="176" text-anchor="middle" font-size="11" fill="#888780">待模块化薪酬覆盖后再纳入</text>
        <text x="340" y="212" text-anchor="middle" font-size="11" fill="#888780">纳入新岗位的前提：先有该岗位现行薪酬项底账，围墙与应答深度逐项对照后再开放</text>
      </svg>
      <table class="data-table">
        <thead>
          <tr><th style="width: 220px;">岗位</th><th style="width: 130px;">第一版</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>推拿师 · 全职</strong></td><td>可查</td><td>三模板并存，员工不感知模板；底账 7.3</td></tr>
          <tr><td><strong>客户经理 · 全职</strong></td><td>可查</td><td>策略「客户经理收入 V69」；底账 7.2</td></tr>
          <tr><td><strong>推拿师 · 非全</strong></td><td>可查</td><td>周薪模式，不缴社保公积金、无常乐豆；底账 7.4</td></tr>
          <tr><td><strong>客户经理 · 非全</strong></td><td>暂不开放</td><td>规则同非全推拿师；纳入前提是先补该岗位现行薪酬项底账</td></tr>
          <tr><td><strong>总部岗位</strong></td><td>暂不支持</td><td>薪酬查询第一版不开放，待模块化薪酬覆盖后再纳入</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>覆盖不是拍脑袋，是底账撑的：</strong>三份底账合计 <strong>107 项</strong>现行薪酬项
        （全职客户经理 41 / 全职推拿师 44 / 非全推拿师 22，推拿师含三模板并存项），
        逐项标注现金或常乐豆形式与应答深度（L1–L4）——能查什么、答到多深，每一项都有出处。
        <br /><strong>纳入规则一句话：</strong>先底账、后开放——没有现行薪酬项清单的岗位不进第一版。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'sa-scope-lead', label: '五、需求范围' },
  { id: 'sa-scope-map', label: '5.1 两段式全局图' },
  { id: 'sa-scope-deep', label: '薪酬域深度链路', indent: true },
  { id: 'sa-scope-deep-leave', label: '请假域深度链路', indent: true },
  { id: 'sa-scope-scenes', label: '5.2 五类场景通路' },
  { id: 'sa-scope-channel', label: '5.3 通道、队列与关闭' },
  { id: 'sa-scope-reduce', label: '5.4 第 2 段·减量' },
  { id: 'sa-scope-do', label: '5.5 做与不做' },
  { id: 'sa-scope-people', label: '5.6 岗位覆盖' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/salary-agent' },
  { label: '五、需求范围' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
.doc-svg { width: 100%; height: auto; display: block; margin: 4px 0 8px; }
.arch-cap { font-size: 12px; color: #6a6a75; margin: 8px 0 0; line-height: 1.6; }
.subsection { margin-top: 20px; }
.subsection h3 { font-size: 15px; font-weight: 600; color: #2c2c2a; margin: 0 0 8px; }

</style>
