<template>
  <DocShell
    :toc-items="tocItems"
    title="6.5 移动端功能地图与入口"
    subtitle="入口规则 → 五个功能模块（对话页 / 我的事项 / 历史 / 人事处理 / 沟通）→ 事务单与 IM 通道规则"
    version="v2.12"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="sa-65-entry" class="section">
      <div class="section-header">
        <h2>产品入口</h2>
        <DocCopyButton section-id="sa-65-entry" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">项</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>入口形态</strong></td>
            <td>统一入口，只留一个 —— 员工日常找人事的所有事（薪酬 / 请假 / 调班顶班 / 离职 / 特殊联系，五类，见 5.2）都从这一个对话入口进，不按事务拆多个入口</td>
          </tr>
          <tr>
            <td><strong>名称</strong></td>
            <td>暂定「人事服务」，对外名称上线前以渠道规划为准（挂 7.1 待决）</td>
          </tr>
          <tr>
            <td><strong>进入即锁定本人</strong></td>
            <td>围墙①在入口处就生效：登录态带入员工身份，查询对象不可选择、不可更改（6.2）</td>
          </tr>
          <tr>
            <td><strong>载体</strong></td>
            <td>不进本文档：挂在企业微信 / 员工端小程序 / App 取决于渠道规划与登录态打通方式（7.1 待决）</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么统一入口：</strong>断开员工直连人事后，必须给员工一个正式的日常出口 —— 否则拦掉了 IM 直聊，
        员工请假、开证明、问参保就成了无门可找。统一入口 + Agent 一线接待的意义在于：员工不需要自己判断问题归谁管，
        能自助的当场解决，解决不了的才产生人工事务；若按事务拆成多个入口，员工选错入口的成本比 Agent 分流判错高得多。
      </div>
    </div>

    <div id="sa-65-map" class="section">
      <div class="section-header">
        <h2>6.5.1 移动端功能地图：五个页面各管什么</h2>
        <DocCopyButton section-id="sa-65-map" />
      </div>
      <p class="doc-p">
        移动端不是一个页面干所有事，而是<strong>五个各司其职的页面</strong>。员工侧三个（对话页 / 我的事项 / 历史），
        人事侧两个（事务处理 / 工单沟通）。下面先给地图，再逐模块展开 —— 每个模块一个小节，配原型截图。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">模块</th><th style="width: 190px;">路由</th><th>职责</th><th style="width: 90px;">详见</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>人事服务</strong>（对话页）</td>
            <td><code>/mobile-salary-agent</code></td>
            <td>员工唯一入口。Agent 一线接待：薪酬域内查证，域外按五类场景分流；所有到人事的路都从这里发起</td>
            <td>6.5.2</td>
          </tr>
          <tr>
            <td><strong>我的事项与工单</strong></td>
            <td><code>/mobile-salary-agent/tickets</code></td>
            <td>员工查自己提交的全部事项与工单：双额度、场景标签、处理状态、沟通记录</td>
            <td>6.5.3</td>
          </tr>
          <tr>
            <td><strong>历史对话</strong></td>
            <td><code>/mobile-salary-agent/history</code></td>
            <td>只列已结束的咨询，点开只读查看当时的解答；要续聊走「继续对话」</td>
            <td>6.5.4</td>
          </tr>
          <tr>
            <td><strong>人事事务处理</strong></td>
            <td><code>/mobile-salary-agent/hr</code></td>
            <td>人事侧办单：五类场景统一队列、指标看板、搜索与筛选、工单详情</td>
            <td>6.6.1–6.6.3</td>
          </tr>
          <tr>
            <td><strong>工单沟通</strong>（IM）</td>
            <td><code>/mobile-salary-agent/hr-chat</code></td>
            <td>从工单详情进入的独立聊天页，通道 scoped 只聊本单事由</td>
            <td>6.6.4</td>
          </tr>
        </tbody>
      </table>

      <h3 id="sa-65-1" style="margin-top:24px;">使用链路：一条提问怎么被处理</h3>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">环节</th><th>发生什么</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>① 进入</strong></td><td>员工打开【人事服务】，登录态带入身份，查询对象锁定为本人</td></tr>
          <tr><td><strong>② 提问</strong></td><td>自然语言提问，不需要先选类别</td></tr>
          <tr>
            <td><strong>③ 前置分流（Agent 域判定）</strong></td>
            <td>Agent 先判定问题是否属薪酬域（按岗位底账 7.2 – 7.4）：属 → 走④；不属（请假、离职、参保状态、岗位福利等）→ <strong>不做解答</strong>，给固定引导句并带出事务单（见 6.5.5）。分流是硬规则不是模型猜 —— 底账之内是薪酬域，底账之外一律引导，与围墙同一可靠性</td>
          </tr>
          <tr><td><strong>④ 定位与取数</strong></td><td>定位到具体薪酬项，走对应取数通道：工资条 / 本人业务事实 / 政策命中值（6.1）</td></tr>
          <tr><td><strong>⑤ 按深度作答</strong></td><td>按 6.3 分层作答：L1 走完整求证链（6.4）；L2 只报结论；L3 只给账户级三数；层外追问走兜底句。围墙外不在场的问题（如社保公司缴纳部分）：在场部分按层答，不在场部分不做解答、引导事务单</td></tr>
          <tr><td><strong>⑥ 争议处理</strong></td><td>核实后仍不服（含求证后真有出入），进入争议复核流程；是否形成薪酬工单由 Agent 判定（6.6），携带下方条目</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>研发 / 业务对链路的共识：</strong>③④的取数通道、分层与应答口径全部由本文档 6.1 – 6.4 决定，
        Agent 不在链路里自由发挥 —— 口径之外的问题一律走兜底句或人工出口。
      </div>
    </div>

    <div id="sa-65-chat" class="section">
      <div class="section-header">
        <h2>6.5.2 模块一：人事服务（对话页）</h2>
        <DocCopyButton section-id="sa-65-chat" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>移动端 → 人事 → <strong>人事服务</strong></div>
      <p class="doc-p">
        对话页是员工侧唯一的入口形态，界面遵循「像对话产品、不像表单」的原则：
        打开先看到助手的一条消息，而不是一屏功能块；员工不选类别，直接说话。
      </p>
      <DocScreens mode="phone" large :images="[{ src: imgWelcome, label: '首屏：只有助手的一条欢迎消息，不预置任何功能块' }]" />

      <h3 id="sa-65-2" style="margin-top:24px;">6.5.2.1 首屏只放一条消息，不摆功能块</h3>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">元素</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>首屏内容</strong></td>
            <td>助手发来一条消息，说明能接哪几类事（薪酬 / 请假 / 调班顶班·离职 / 特殊联系）、只查本人、30 分钟自动结束、本月薪酬工单剩余次数。<strong>不预置任何功能按钮或问题列表</strong> —— 避免员工误以为「必须点选才能用」</td>
          </tr>
          <tr>
            <td><strong>不显示的内容</strong></td>
            <td>内部机制词（围墙 / 证据包 / 归因类型 / 优先级 P 值 / 预核查）、Agent 思考链、演示辅具（时间推进、身份切换）—— 一律不进员工可见面（6.2）</td>
          </tr>
        </tbody>
      </table>

      <h3 id="sa-65-3" style="margin-top:24px;">6.5.2.2 输入框是主体，候选问题点了才出现</h3>
      <p class="doc-p">
        候选问题<strong>不常驻页面</strong>——常驻会把对话页做成表单，业务和员工都会误判产品形态。
        点击输入框才从上方弹出选项层，点一句<b>直接发起对话</b>，不用再按发送。
      </p>
      <DocScreens mode="phone" large :images="[{ src: imgQuickOptions, label: '点击输入框：弹出候选问题，点一句直接发起对话' }]" />
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">交互</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>输入框</strong></td><td>主体、默认空、可直接打字。点击才弹出选项层；开始打字时选项层自动收起</td></tr>
          <tr><td><strong>候选问题</strong></td><td>欢迎态给「你可能会问」的候选（五类场景各一条）；对话中给当前节点的候选回复。点选<strong>即发送</strong>，不填进输入框等第二次操作</td></tr>
          <tr><td><strong>发送后</strong></td><td>先出现「正在查询…」短暂思考态，再出答复 —— 对齐真实 Agent 的响应节奏</td></tr>
          <tr><td><strong>图片上传</strong></td><td>「+」号层内提供入口；选中后作为带图标的用户消息发出。卡在取证第三问时上传截图即视为完成取证</td></tr>
          <tr><td><strong>「+」号功能区</strong></td><td>上传截图 / 历史对话 / 我的事项与工单 / 新建对话 —— 不占输入行、不与输入框并列成按钮区</td></tr>
        </tbody>
      </table>
      <DocScreens mode="phone" large :images="[
        { src: imgTools, label: '「+」号功能区：上传截图 / 历史对话 / 我的事项与工单 / 新建对话' },
        { src: imgUpload, label: '上传截图：从预设图里选一张，带脱敏提醒' }
      ]" />

      <h3 id="sa-65-4" style="margin-top:24px;">6.5.2.3 五类场景：同一对话页，五种走位</h3>
      <p class="doc-p">
        对话页只有一套界面，五类场景的差异在<strong>走位</strong>：服务深度不同、到人事的条件不同、承载的通道不同。
        下面按场景逐个走一遍，每步配原型截图。
      </p>

      <h4 class="h4-title">① 薪酬：从求证到成单，一步一步走到底</h4>
      <p class="doc-p">
        薪酬是五类场景里链路最长的一条：<strong>求证（四步还原）→ 不服归因 → 取证三问 → 复核 → 判定成单</strong>。
        员工全程没有「提交工单」按钮，工单是 Agent 复核发现偏差、判定成立后才产生的。
        每一步的判定口径见 6.6，这里只给界面走位。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgPwVerify, label: '① 求证：事实 → 规则 → 计算 → 判定，四步还原并比对工资条' },
        { src: imgPwAttr, label: '② 不服归因：先对齐「钱算错了」还是「规则不认可」' }
      ]" />
      <DocScreens mode="phone" large :images="[
        { src: imgPwQ1, label: '③ 取证第一问：质疑哪一项、哪个时间段' },
        { src: imgPwQ2, label: '④ 取证第二问：你认为应该是多少' }
      ]" />
      <DocScreens mode="phone" large :images="[
        { src: imgPwQ3, label: '⑤ 取证第三问：为什么这么认为，有记录传截图' },
        { src: imgPwShot, label: '⑥ 员工上传截图：作为带图标的用户消息发出' }
      ]" />
      <DocScreens mode="phone" large :images="[
        { src: imgPwRecheck, label: '⑦ 复核：发现偏差，客次提成应为 587.5 元（少算 12.5 元）' },
        { src: imgPwOffer, label: '⑧ 判定成单：建议生成工单，说明本月剩余次数' }
      ]" />
      <DocScreens mode="phone" large :images="[
        { src: imgPwConfirm, label: '⑨ 成单确认：争议项 / 主张 / 复核情况 / 随单提交 / 本月可提交' },
        { src: imgPwDone, label: '⑩ 提交完成：工单进入人事队列，可查进展' }
      ]" />
      <DocScreens mode="phone" large :images="[{ src: imgTicketJump, label: '⑪ 点「查看我的工单」：跳到事项列表，额度已扣、工单待人事处理' }]" />

      <h4 class="h4-title">② 常乐豆：只给账户级三个数</h4>
      <p class="doc-p">
        常乐豆是<strong>高风险围墙项</strong>：只答账户级汇总（本月结算 / 可用余额 / 提现冻结），
        组成、规则、为什么少，一律不展开（6.3 的 L3 层）。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgBean, label: '常乐豆：只给账户级三个数，不解释组成' },
        { src: imgBeanFollow, label: '追问也是同一句：层级不因追问而放开' }
      ]" />

      <h4 class="h4-title">③ 本月预估：算薪日前给参考，必带「非结论性」</h4>
      <p class="doc-p">
        算薪日之前没有薪酬结论，但员工会问「这个月能拿多少」。此时按<strong>本月业务累计 × 现行单价</strong>
        给非结论性预估，必带「以工资结算为准」标注；未来月份业务未发生，不做（6.1）。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgEstimate, label: '本月预估：业务累计 × 现行单价，带非结论性标注' },
        { src: imgEstimateGap, label: '预估与实发差异：引导发放后回来查证' }
      ]" />

      <h4 class="h4-title">④ 请假：先看余额，标准内直接过</h4>
      <p class="doc-p">
        请假是五类场景里唯一「能自动就不找人事」的一类：进入分支<strong>先展示本人剩余各类假期</strong>，
        让员工自己判断这次要不要人审。当天有名额、且在月标准内 → 自动通过；没有名额或超出标准 → 转人事审核。
        审核动作在假勤体系完成，本产品只以「请假」事由建沟通通道（5.2 / 5.3）。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgLeaveQuota, label: '① 进入请假：展示班次假 / 临时假 / 特殊情况请假与审核界线' },
        { src: imgLeaveReview, label: '② 当天无名额：说明属审核情况，转归属人事经理' }
      ]" />
      <DocScreens mode="phone" large :images="[{ src: imgLeaveTicket, label: '③ 转给人事：带上事由与名额情况，接单后开沟通' }]" />

      <h4 class="h4-title">⑤ 调班顶班：人事协调，通道只聊本单</h4>
      <p class="doc-p">
        调班顶班需要人事协调排班。员工说明想调的时间和原因，Agent 整理成事项转人事；
        人事接受咨询后开沟通通道，通道只聊本次调班（5.3）。非全推拿师的主要诉求就落在这一类。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgShift, label: '① 说明调班需求：Agent 整理成事项' },
        { src: imgShiftTicket, label: '② 转给人事：接单后开通道，只聊本次调班' }
      ]" />

      <h4 class="h4-title">⑥ 特殊联系：月限 1 次，唯一可自由描述的通道</h4>
      <p class="doc-p">
        特殊联系（原「其他」）用来接住前四类都不覆盖的事。它是<strong>唯一允许员工自由描述（含图片）</strong>的通道，
        因此单独限次：<strong>每月 1 次</strong>，进入场景即把剩余次数告诉员工。用掉即建通道，
        人事基于这一次权益开一段新聊天（不是自由聊）。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgSpecial, label: '① 进入特殊联系：提示本月剩余次数与可发内容（含图片）' },
        { src: imgSpecialTicket, label: '② 提交后：本次权益已用掉，接单后开新通道' }
      ]" />

      <h4 class="h4-title">⑦ 离职：事实与日期告知，需办理的转通道</h4>
      <p class="doc-p">
        离职相关的入离职事实、实际离职日期以人事记录为准（既有交付口径）；需要人事办理的部分
        （手续、结算安排）转人事，接单后开沟通通道，只聊本次离职。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgResign, label: '① 说明可自助了解的部分，需办理的转人事' },
        { src: imgResignTicket, label: '② 转给人事：事由已带过去，接单后对接' }
      ]" />

      <h3 id="sa-65-5" style="margin-top:28px;">6.5.2.4 会话与退出：三个选择，不强迫结束</h3>
      <p class="doc-p">
        咨询以会话为单位组织。会话不是永久挂着的长聊 —— 有明确的保留时长与结束标准，
        对员工表达为预期管理文案（「咨询超过 30 分钟无新对话会自动结束」），不是内部机制。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 190px;">规则</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>自动结束基准</strong></td>
            <td>无工单的会话：最后一次咨询起 30 分钟内无新对话即结束；有工单的会话：工单结案起 30 分钟后结束</td>
          </tr>
          <tr>
            <td><strong>未结案不掐断</strong></td>
            <td>工单还在处理中的会话不自动结束 —— 争议处理中的沟通不能被时间打断</td>
          </tr>
          <tr>
            <td><strong>继续对话重新计时</strong></td>
            <td>从历史对话继续聊的，保留期从继续的时刻重新起算 30 分钟</td>
          </tr>
          <tr>
            <td><strong>打开行为</strong></td>
            <td>进入助手时：有进行中的会话恢复最近一条；没有则进入新对话</td>
          </tr>
          <tr>
            <td><strong>退出时的三个选择</strong></td>
            <td>有未结束的对话时点返回，弹确认框给三条路：<strong>继续对话</strong>（留在原会话）/ <strong>直接退出</strong>（不结束，下次进来接着聊）/ <strong>结束并退出</strong>（标记结束并进历史，下次进来是全新对话）。没有未结束的对话时不弹确认、直接退出 —— 不允许「想退出必须先结束」</td>
          </tr>
        </tbody>
      </table>
      <DocScreens mode="phone" large :images="[{ src: imgExit, label: '退出确认：继续对话 / 直接退出 / 结束并退出' }]" />
    </div>

    <div id="sa-65-nonsalary" class="section">
      <div class="section-header">
        <h2>6.5.2.5 非薪酬四类：Agent 到底怎么答</h2>
        <DocCopyButton section-id="sa-65-nonsalary" />
      </div>
      <p class="doc-p">
        6.1 – 6.4 全部只覆盖<strong>薪酬域</strong>；请假、调班顶班、离职、特殊联系这四类不进取数通道、不走求证链，
        但它们不是「一律不答、直接转走」——<strong>每类都有明确的「能答什么 / 不能答什么 / 什么时候转人事」</strong>。
        本节补的就是这块：四类各自的应答边界与转人事条件。
      </p>

      <div class="note">
        <strong>先说共同的三条底线（四类都适用）：</strong><br />
        ① <strong>不解读制度、不承诺结果</strong> —— 假勤规则、离职结算标准、排班规则的解释权不在 Agent，只做「事实告知 + 状态说明」；<br />
        ② <strong>能自助给结论的就地给结论</strong>（如假期余额、本人入离职日期），给不出结论的才转人事；<br />
        ③ <strong>转人事时必带结构化条目</strong> —— 不让员工到人事那边重新复述一遍（表单字段见 6.5.5）。
      </div>

      <h3 id="sa-65-ns-leave" style="margin-top:24px;">① 请假：给余额与审核界线，不给审批结论</h3>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">维度</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>能答</strong></td>
            <td>本人各类假期的<strong>余额与已用情况</strong>（班次假 4 天/月 · 本月已休 N 天 · 剩 N 天；临时假按小时；特殊情况请假按需提交）；<strong>本次属不属需要审核的情况</strong>（当天有名额且月标准内 = 标准内；否则 = 转审核）；要走哪条路（假勤体系自助 / 转归属人事经理）</td>
          </tr>
          <tr>
            <td><strong>不能答</strong></td>
            <td>不判断「这次能不能批」、不承诺审批时长与结果、不解释假勤制度的制定依据（如「为什么班次假只有 4 天」）—— 只说规则是什么，不说规则为什么这样</td>
          </tr>
          <tr>
            <td><strong>转人事条件</strong></td>
            <td>当天无名额、或本次申请超出月标准 → 转审核。Agent 带出：<strong>假期类型 / 申请日期 / 事由 / 名额与余额快照</strong></td>
          </tr>
          <tr>
            <td><strong>与假勤系统的关系</strong></td>
            <td>审核动作在<strong>假勤体系</strong>完成，本产品只以「请假」事由建一条沟通通道（5.2 / 5.3）；不新建第二套请假审批流</td>
          </tr>
        </tbody>
      </table>
      <div class="answer-tpl">
        <span class="at-label">话术骨架</span>
        「你的班次假本月剩 <b>N</b> 天。12-03 这天本门店休假名额已满，属需要审核的情况 —— 我帮你把事由转给管你的人事经理，接单后会在这条通道里跟你确认。」
      </div>

      <h3 id="sa-65-ns-shift" style="margin-top:24px;">② 调班顶班：收齐要素转人事，不判断可行性</h3>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">维度</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>能答</strong></td>
            <td>把员工的口语需求<strong>整理成可办理的事项</strong>（哪天和哪天对调、调哪一段、原因）；告知「这类要人事协调排班」；告知通道只聊本次调班</td>
          </tr>
          <tr>
            <td><strong>不能答</strong></td>
            <td><strong>不判断能不能调成</strong>（涉及门店排班与名额冲突，Agent 不碰排班结论）；不承诺协调结果；不代替员工跟对方班次的人沟通</td>
          </tr>
          <tr>
            <td><strong>转人事条件</strong></td>
            <td>要素收齐即转（不需要员工再确认一遍）。Agent 带出：<strong>原班次日期时段 / 目标班次日期时段 / 原因 / 是否已与对方协商</strong></td>
          </tr>
          <tr>
            <td><strong>非全推拿师</strong></td>
            <td>无请假概念，排班取消 / 报备主要走这一类 —— 措辞用「调班 / 取消班次」，不用「请假」</td>
          </tr>
        </tbody>
      </table>
      <div class="answer-tpl">
        <span class="at-label">话术骨架</span>
        「调班 / 顶班需要人事协调排班。你想把 <b>11-28 下午</b> 和 <b>周日</b> 对调 —— 我把这个整理成事项转给人事，接单后会开一条通道跟你对接，通道只聊这次调班。」
      </div>

      <h3 id="sa-65-ns-resign" style="margin-top:24px;">③ 离职：只交付事实与日期，不解释结算</h3>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">维度</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>能答</strong></td>
            <td>本人<strong>入离职事实</strong>（在职状态、入职日期、实际离职日期，以人事记录为准）；告知办理路径（哪些能自助了解、哪些需人事办理）</td>
          </tr>
          <tr>
            <td><strong>不能答</strong></td>
            <td><strong>不推算离职结算金额</strong>（补偿金、未休年假折算、最后一个月工资怎么算）—— 这些属离职流程模块的交付口径，不在 Agent 应答面；不解释离职制度、不给「多久能办完」的承诺</td>
          </tr>
          <tr>
            <td><strong>转人事条件</strong></td>
            <td>涉及<strong>手续办理、结算安排</strong>的 → 转人事。Agent 带出：<strong>离职意向 / 期望离职日期 / 需办理的具体事项</strong></td>
          </tr>
          <tr>
            <td><strong>既有交付口径</strong></td>
            <td>离职只交付「事实 + 实际离职日期」，结算由离职流程模块承接 —— Agent 不重复造一套</td>
          </tr>
        </tbody>
      </table>
      <div class="answer-tpl">
        <span class="at-label">话术骨架</span>
        「你的入离职事实、实际离职日期以人事记录为准。需要人事办理的部分（手续、结算安排）我帮你转给人事，接单后会在这条通道里跟你对接，通道只聊本次离职。」
      </div>

      <h3 id="sa-65-ns-special" style="margin-top:24px;">④ 特殊联系：只做收件与转交，不做任何解答</h3>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">维度</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>能答</strong></td>
            <td>只说明三件事：<strong>本月还剩几次</strong>（进入即提示）、<strong>可以发什么</strong>（文字描述 + 图片）、<strong>提交后会发生什么</strong>（人事接受后开新通道）</td>
          </tr>
          <tr>
            <td><strong>不能答</strong></td>
            <td><strong>不做任何实质解答</strong> —— 这是唯一允许自由描述的通道，问题内容不可枚举，Agent 一律不猜、不解读、不建议；连「你这个可能属于 XX 类」都不说（猜类别会把员工带去错的通道）</td>
          </tr>
          <tr>
            <td><strong>转人事条件</strong></td>
            <td>员工点提交即转，无前置判定。Agent 带出：<strong>员工原文描述 + 图片 + 提交时间</strong>（原文照转，不做归纳改写）</td>
          </tr>
          <tr>
            <td><strong>限次</strong></td>
            <td>每月 1 次，进入场景即提示；用掉后本月不可再提。之所以限次：它是唯一无闸门的自由描述通道，不限次就成了「换个说法的 IM 直聊」（5.2）</td>
          </tr>
        </tbody>
      </table>
      <div class="answer-tpl">
        <span class="at-label">话术骨架</span>
        「特殊联系每月可以提交 <b>1</b> 次（本月还剩 <b>1</b> 次），用来处理前面几类都不覆盖的事。提交后人事会接受咨询，并开一条沟通通道跟你聊。把你遇到的问题说清楚，有截图可以直接发。」
      </div>

      <div class="note">
        <strong>为什么这四类不像薪酬那样有求证链：</strong>薪酬域的答复可以被验证（事实 → 规则 → 计算 → 判定），
        所以有求证链与复核闸门；非薪酬四类<strong>没有可计算的结论</strong> —— 请假能不能批是名额与标准问题、调班能不能成是排班协调问题、
        离职怎么结算属另一模块、特殊联系根本不归 Agent。对没有结论的事强造一套「查证」，只会让员工误以为 Agent 有判定权。
        <br /><br />
        <strong>所以这四类的定位是「分流器 + 信息搬运」</strong>：能给事实的就地给（余额、日期、规则是什么），
        给不了的结构化转走（带齐要素，不让员工复述）。这也是前置分流（6.5.1 使用链路③）的落地细节。
      </div>
    </div>

    <div id="sa-65-mine" class="section">
      <div class="section-header">
        <h2>6.5.3 模块二：我的事项与工单（员工侧）</h2>
        <DocCopyButton section-id="sa-65-mine" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>移动端 → 人事 → 人事服务 → 「+」→ <strong>我的事项与工单</strong></div>
      <p class="doc-p">
        员工查自己提交的全部事项与工单。顶部是<strong>双额度</strong>（本月薪酬工单 x/2、特殊联系 x/1），
        列表按场景标签区分；薪酬单显示主张 / 核算，事务单显示事项标题；有沟通时显示消息条数。
      </p>
      <DocScreens mode="phone" large :images="[{ src: imgMyTickets, label: '我的事项与工单：双额度 + 场景标签 + 事项列表' }]" />
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">区域</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>双额度</strong></td><td>薪酬工单成单才扣次（2 次/月）；请假 / 调班顶班 / 离职不占额度；特殊联系每月限 1 次</td></tr>
          <tr><td><strong>列表项</strong></td><td>场景标签 + 标题 + 状态；薪酬单显「主张 X · 系统 Y」，事务单显事项摘要；有沟通时显「N 条沟通」</td></tr>
          <tr><td><strong>详情</strong></td><td>薪酬单走三件套（你的主张 / 证据 / 助手复核 / 人事答复）；事务单走事项说明 + 沟通记录，处理中可补充说明</td></tr>
        </tbody>
      </table>
      <DocScreens mode="phone" large :images="[
        { src: imgMyTicketSalary, label: '薪酬单详情：你的主张 / 证据 / 助手复核 / 人事答复' },
        { src: imgMyTicketDetail, label: '事务单详情：说明 / 沟通记录 / 处理结果' }
      ]" />
    </div>

    <div id="sa-65-history" class="section">
      <div class="section-header">
        <h2>6.5.4 模块三：历史对话（只读）</h2>
        <DocCopyButton section-id="sa-65-history" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>移动端 → 人事 → 人事服务 → 「+」→ <strong>历史对话</strong></div>
      <p class="doc-p">
        历史只列<strong>已结束</strong>的会话；点开是只读查看当时的解答，要在此基础上继续得点「继续对话」
        —— 已结束的记录不能原地续聊，否则「30 分钟自动结束」形同虚设。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgHistory, label: '① 历史列表：只列已结束的咨询，点「查看记录」进入只读记录' },
        { src: imgHistoryDetail, label: '② 只读记录：顶部提示「已结束」，底部「继续对话」显式续聊' }
      ]" />
    </div>

    <div id="sa-65-service" class="section">
      <div class="section-header">
        <h2>6.5.5 规则：事务单与人工出口</h2>
        <DocCopyButton section-id="sa-65-service" />
      </div>
      <p class="doc-p">
        前置分流判定为薪酬域之外、或薪酬域内围墙外不在场的事项，Agent 不做解答，引导员工在当前会话内提交
        <strong>事务单</strong> —— 这是断开直连后员工日常找人事的正式出口。事务单是结构化单据，不是聊天。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">条目</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>类型清单</strong></td>
            <td>薪酬 / 请假 / 调班&amp;顶班 / 离职 / 特殊联系 —— 五类固定枚举（见 5.2，已移除「合作用工」，原「其他」改「特殊联系」）。类型由 Agent 按会话内容预判，员工可改；特殊联系月限 1 次、进入即提示</td>
          </tr>
          <tr>
            <td><strong>单据形态</strong></td>
            <td>选类型 + 填描述，提交后进入人事队列 —— 不是聊天，没有「聊了几句」的灰色地带，每单留痕可追踪</td>
          </tr>
          <tr>
            <td><strong>基于会话</strong></td>
            <td>事务单从当前会话带出：类型预判、描述预填本次未解决的事项，员工确认或补充后提交 —— 员工不需要重新复述一遍</td>
          </tr>
          <tr>
            <td><strong>流转</strong></td><td>人事队列 → 人事接受咨询后基于该申请开一段新聊天通道、可多轮回复，取代原「一次答复结案」；关闭方式：人事手动关闭或标记处理完成后 24h 自动关闭（见 5.3）。请假类在事务单里只做指引，跳现行假勤体系，不新建请假流程</td>
          </tr>
          <tr>
            <td><strong>次数</strong></td>
            <td>不限次，一单一事。防滥用不靠给员工设墙：事务单是单据不是对话，没有磨轮次的通道；请假受假勤规则天然约束；高频提交由人事侧按留痕管理（可回复不予受理）</td>
          </tr>
          <tr>
            <td><strong>与薪酬工单的边界</strong></td>
            <td>已发放工资的争议不走事务单 —— 仍走 6.6 取证复核闸门由 Agent 判定成单；事务单不占薪酬工单月度额度。类型里的「薪酬」承接的是围墙外 / 自助外需人工核实的事项（如公司缴纳部分、参保状态），不是工资争议</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么是单据不是对话：</strong>把「找人事」改造成制度行为后，员工侧需要两个出口：
        薪酬争议走工单（有闸门、有额度、有预核查），日常事务走事务单（无闸门、不限次、一单一事）。
        两者的闸门力度不同是因为风险不同 —— 争议直接碰钱、要防绕过闸门；日常事务碰不到钱、拦的成本高于放行。
      </div>

      <h3 id="sa-65-6" style="margin-top:24px;">6.5.5.1 人工出口（即薪酬工单）</h3>
      <p class="doc-p">
        事务单（上节）承接薪酬域外与围墙外事项；本小节是<strong>薪酬域争议</strong>的人工出口。
        员工核实后仍不服时（含求证链还原后确有出入的情形），<strong>不存在员工侧的转人工按钮</strong> ——
        转人工即薪酬工单，由 Agent 在复核闸门走完后判定产生（闸门规则见 6.6），员工确认成单后携带以下条目：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">条目</th><th>内容</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>员工</strong></td><td>登录人（系统带入，不需要员工自报）</td></tr>
          <tr><td><strong>工资单编号</strong></td><td>被质疑的那张工资条</td></tr>
          <tr><td><strong>质疑项</strong></td><td>具体的收入项或扣缴项名称 + 期望值 vs 系统核算值</td></tr>
          <tr><td><strong>已查内容</strong></td><td>Agent 已给出的金额、依据与求证还原结果，供人事接手时对账</td></tr>
          <tr><td><strong>员工证据</strong></td><td>取证引导（6.6）收到的描述性说明与截图，与已查内容并列</td></tr>
          <tr><td><strong>预核查报告</strong></td><td>Agent 按求证链重查一遍的复核结果（只复核不判定，判定权在人事）</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>边界：</strong>人工出口是查证的终点、人事排查的起点 —— 不把冲突原样挡回给员工，
        也不在 Agent 里承诺处理结果与时限。求证链「有出入」的情形（6.4）天然携带差异明细，
        是所有转人工里信息最全的一类。
      </div>
    </div>

    <div id="sa-65-im" class="section">
      <div class="section-header">
        <h2>6.5.6 规则：IM 通道控制（员工与人事的单向触达）</h2>
        <DocCopyButton section-id="sa-65-im" />
      </div>
      <p class="doc-p">
        现状是 IM 聊天里员工可以随时主动找人事聊 —— 这条通道与本产品的闸门设计冲突：
        员工绕开复核直接找人事，闸门、额度与预核查全部失效。因此把「找人事」从社交行为改造成制度行为。
        <strong>注意适用范围：本节的拦截只针对一线服务岗位（推拿师、客户经理）</strong> ——
        这两类岗位的薪酬争议走闸门、日常事务走事务单，怕的是绕开制度；总部等其他岗位不涉及这套闸门，
        找人事没有这个限制，仍按现行 IM 直接沟通。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 190px;">方向 / 范围</th><th>规则</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>适用范围</strong></td>
            <td><strong>仅推拿师、客户经理</strong>（含全职与非全）受本节的拦截约束 —— 这两类是接待创收岗，薪酬争议与日常事务都在本产品里收口。
                <strong>总部及其他职能岗位不受限制</strong>：既有 IM 直聊人事的路径照旧，不做拦截、不要求走事务单 ——
                它们不在模块化薪酬的闸门体系内，强加拦截只会把本来没问题的沟通堵死</td>
          </tr>
          <tr>
            <td><strong>人事 → 员工：可主动</strong></td>
            <td>工单处理中需要核实的、群体性疑问需要兜底告知的，人事主动触达不受限 —— 这是整个体系里保留的兜底口子（对所有岗位一致）</td>
          </tr>
          <tr>
            <td><strong>员工 → 人事直聊：推拿师 / 客户经理不可主动</strong></td>
            <td>IM 侧拦截这两类岗位员工对人事的主动发起；拦截提示引导回【人事服务】完成分流 —— 能自助的当场解决，不能自助的走事务单或薪酬工单闸门 —— 与入口侧口径一致，避免 IM 成为后门。总部等其他岗位不受此限</td>
          </tr>
          <tr>
            <td><strong>员工侧主动通道（两条，均经入口）</strong></td>
            <td>① 事务单：域外事项在【人事服务】内提交，一单一事、人事接受咨询后开聊天通道多轮回复（特殊联系月限 1 次，其余不限次）；② 薪酬工单的补充说明：经事件通道建立、受工单处理状态限制，工单在途可补充，结案即收口（6.6）。两条都在入口里发起，没有「找人事聊」的第三条。这两条是推拿师 / 客户经理的通道；其他岗位无需经此</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么只限一线岗位：</strong>拦截的目的是防止绕开闸门 —— 而闸门只为薪酬争议（推拿师、客户经理）设计。
        总部岗位没有「工单额度 / 复核闸门」这套机制，也没有对应的薪酬底账，硬套拦截等于无端增加沟通成本。
        <br /><br />
        <strong>实现归属单列：</strong>本节定的是产品规则；拦截由 IM 平台侧配置实现还是事件编排侧实现，挂 7.1 待决，
        由研发确认后迁入对应技术方案。<strong>按岗位区分拦截</strong>这一点需在实现时明确：拦截规则要带岗位条件，不能一刀切对全员生效。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'
import DocScreens from '../../../docs/components/DocScreens.vue'
import imgWelcome from '../../../docs/assets/pages/sa-01-welcome.png'
import imgQuickOptions from '../../../docs/assets/pages/sa-02-quick-options.png'
import imgTools from '../../../docs/assets/pages/sa-03-tools.png'
import imgUpload from '../../../docs/assets/pages/sa-04-upload.png'
import imgPwVerify from '../../../docs/assets/pages/sa-10-piecework-verify.png'
import imgPwAttr from '../../../docs/assets/pages/sa-11-attribution.png'
import imgPwQ1 from '../../../docs/assets/pages/sa-12-evidence-q1.png'
import imgPwQ2 from '../../../docs/assets/pages/sa-13-evidence-q2.png'
import imgPwQ3 from '../../../docs/assets/pages/sa-14-evidence-q3.png'
import imgPwShot from '../../../docs/assets/pages/sa-15-evidence-shot.png'
import imgPwRecheck from '../../../docs/assets/pages/sa-16-recheck-deviate.png'
import imgPwOffer from '../../../docs/assets/pages/sa-17-ticket-offer.png'
import imgPwConfirm from '../../../docs/assets/pages/sa-18-ticket-confirm.png'
import imgPwDone from '../../../docs/assets/pages/sa-19-ticket-done.png'
import imgBean from '../../../docs/assets/pages/sa-20-bean.png'
import imgBeanFollow from '../../../docs/assets/pages/sa-21-bean-followup.png'
import imgEstimate from '../../../docs/assets/pages/sa-25-estimate.png'
import imgEstimateGap from '../../../docs/assets/pages/sa-26-estimate-gap.png'
import imgLeaveQuota from '../../../docs/assets/pages/sa-40-leave-quota.png'
import imgLeaveReview from '../../../docs/assets/pages/sa-41-leave-review.png'
import imgLeaveTicket from '../../../docs/assets/pages/sa-42-leave-ticket.png'
import imgShift from '../../../docs/assets/pages/sa-50-shift.png'
import imgShiftTicket from '../../../docs/assets/pages/sa-51-shift-ticket.png'
import imgSpecial from '../../../docs/assets/pages/sa-60-special.png'
import imgSpecialTicket from '../../../docs/assets/pages/sa-61-special-ticket.png'
import imgResign from '../../../docs/assets/pages/sa-70-resign.png'
import imgResignTicket from '../../../docs/assets/pages/sa-71-resign-ticket.png'
import imgExit from '../../../docs/assets/pages/sa-80-exit-confirm.png'
import imgHistory from '../../../docs/assets/pages/sa-85-history.png'
import imgHistoryDetail from '../../../docs/assets/pages/sa-85b-history-detail.png'
import imgMyTickets from '../../../docs/assets/pages/sa-86-my-tickets.png'
import imgMyTicketDetail from '../../../docs/assets/pages/sa-87-my-ticket-detail.png'
import imgMyTicketSalary from '../../../docs/assets/pages/sa-88-my-ticket-salary.png'
import imgTicketJump from '../../../docs/assets/pages/sa-89-ticket-jump.png'

const tocItems = [
  { id: 'sa-65-entry', label: '产品入口' },
  { id: 'sa-65-map', label: '6.5.1 功能地图' },
  { id: 'sa-65-1', label: '　使用链路', indent: true },
  { id: 'sa-65-chat', label: '6.5.2 人事服务（对话页）' },
  { id: 'sa-65-2', label: '　6.5.2.1 首屏', indent: true },
  { id: 'sa-65-3', label: '　6.5.2.2 输入框与候选', indent: true },
  { id: 'sa-65-4', label: '　6.5.2.3 五类场景', indent: true },
  { id: 'sa-65-5', label: '　6.5.2.4 会话与退出', indent: true },
  { id: 'sa-65-nonsalary', label: '　6.5.2.5 非薪酬四类怎么答', indent: true },
  { id: 'sa-65-ns-leave', label: '　　请假', indent: true },
  { id: 'sa-65-ns-shift', label: '　　调班顶班', indent: true },
  { id: 'sa-65-ns-resign', label: '　　离职', indent: true },
  { id: 'sa-65-ns-special', label: '　　特殊联系', indent: true },
  { id: 'sa-65-nonsalary', label: '　6.5.2.5 非薪酬四类怎么答', indent: true },
  { id: 'sa-65-ns-leave', label: '　　请假', indent: true },
  { id: 'sa-65-ns-shift', label: '　　调班顶班', indent: true },
  { id: 'sa-65-ns-resign', label: '　　离职', indent: true },
  { id: 'sa-65-ns-special', label: '　　特殊联系', indent: true },
  { id: 'sa-65-mine', label: '6.5.3 我的事项与工单' },
  { id: 'sa-65-history', label: '6.5.4 历史对话' },
  { id: 'sa-65-service', label: '6.5.5 事务单与人工出口' },
  { id: 'sa-65-6', label: '　6.5.5.1 人工出口', indent: true },
  { id: 'sa-65-im', label: '6.5.6 IM 通道控制' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/salary-agent' },
  { label: '六、功能详细说明' },
  { label: '6.5 移动端功能地图与入口' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
.doc-svg { width: 100%; height: auto; display: block; margin: 4px 0 8px; }
.arch-cap { font-size: 12px; color: #6a6a75; margin: 8px 0 0; line-height: 1.6; }
.subsection { margin-top: 20px; }
.subsection h3 { font-size: 15px; font-weight: 600; color: #2c2c2a; margin: 0 0 8px; }
.h4-title { font-size: 14px; font-weight: 600; color: #2c2c2a; margin: 22px 0 8px; padding-left: 10px; border-left: 3px solid #a40035; }
.answer-tpl { margin: 10px 0 4px; padding: 10px 12px; background: #fdf7f9; border-left: 3px solid #f0d5dc; border-radius: 4px; font-size: 12.5px; line-height: 1.7; color: #5f5e5a; }
.at-label { display: inline-block; font-size: 11px; font-weight: 600; color: #a40035; margin-right: 6px; }
.answer-tpl b { color: #a40035; font-weight: 500; }
.answer-tpl { margin: 10px 0 4px; padding: 10px 12px; background: #fdf7f9; border-left: 3px solid #f0d5dc; border-radius: 4px; font-size: 12.5px; line-height: 1.7; color: #5f5e5a; }
.at-label { display: inline-block; font-size: 11px; font-weight: 600; color: #a40035; margin-right: 6px; }
.answer-tpl b { color: #a40035; font-weight: 500; }

</style>
