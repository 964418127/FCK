<template>
  <DocShell
    :toc-items="tocItems"
    title="五、需求范围"
    subtitle="两段式：第 1 段打通场景到人事的通路，第 2 段用 Agent 把接触人事的机会压到最小"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-scope-lead" class="section">
      <div class="section-header">
        <h2>五、需求范围</h2>
        <DocCopyButton section-id="ha-scope-lead" />
      </div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>员工从统一入口【人事服务】进来，Agent 在一线接待 ——
        薪酬域内做自查自证（查与证，6.3 / 6.9），薪酬域外按事务类型引导（6.4–6.7）。
        整个产品的范围分<strong>两段</strong>：第 1 段解决「场景怎么连到人事」，第 2 段解决「怎么尽量不用连到人事」。
        两段都指向同一个收口：员工手里没有「找人事聊」的按钮，所有到人事的路都收成一条基于事由的沟通申请。
        <br /><br />
        本章只讲<strong>宏观设计</strong>：两段式的全局结构、五类场景的通路、通道的主题边界与队列规则、
        以及第 2 段要逐场景拆的减量方法论。明细不在这里堆 —— 薪酬域的取数、围墙、深度与求证在 <strong>6.3</strong>，
        入口与共用规则在 <strong>6.8</strong>，争议升级与工单在 <strong>6.9</strong>。
      </div>
    </div>

    <div id="ha-scope-map" class="section">
      <div class="section-header">
        <h2>5.1 一张图看全局：两段式设计</h2>
        <DocCopyButton section-id="ha-scope-map" />
      </div>
      <p class="doc-p">
        上排是<strong>五类场景</strong>，Agent 在一线的服务深度各不同 —— 但殊途同归：需要人事时都收成一条
        <strong>基于通道的沟通申请</strong>。中段是<strong>第 1 段·通路</strong>：人事接单后基于该申请开一段新聊天。
        下段是<strong>第 2 段·减量</strong>：逐场景追问「为什么要人事、人事到底审什么」，把 Agent 能做的就地做掉，
        只剩非人不可的才走到通路。旁路是 IM 直聊拦截。
      </p>
      <svg viewBox="0 0 680 430" class="doc-svg" role="img" aria-label="两段式全局图：五类场景薪酬、请假、调班顶班、离职、特殊联系，Agent 一线服务深度不同，殊途同归到基于通道的沟通申请；第1段通路人事接单开新聊天；第2段减量逐场景拆人事介入点；旁路 IM 直聊拦截">
        <title>两段式全局：五类场景、通路、减量与旁路</title>
        <defs>
          <marker id="haScopeArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#8c8c8c" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </marker>
        </defs>

        <text x="40" y="22" font-size="11" font-weight="600" fill="#a40035">五类场景 · Agent 一线服务深度不同</text>

        <rect x="40" y="34" width="116" height="46" rx="7" fill="#FBEAF0" stroke="#D4537E" stroke-width="0.5" />
        <text x="98" y="53" text-anchor="middle" font-size="12" font-weight="600" fill="#72243E">薪酬</text>
        <text x="98" y="70" text-anchor="middle" font-size="10" fill="#993556">查 + 证 + 争议</text>

        <rect x="166" y="34" width="116" height="46" rx="7" fill="#E1F5EE" stroke="#1D9E75" stroke-width="0.5" />
        <text x="224" y="53" text-anchor="middle" font-size="12" font-weight="600" fill="#085041">请假</text>
        <text x="224" y="70" text-anchor="middle" font-size="10" fill="#0F6E56">余额 + 标准判定</text>

        <rect x="292" y="34" width="116" height="46" rx="7" fill="#E1F5EE" stroke="#1D9E75" stroke-width="0.5" />
        <text x="350" y="53" text-anchor="middle" font-size="12" font-weight="600" fill="#085041">调班顶班</text>
        <text x="350" y="70" text-anchor="middle" font-size="10" fill="#0F6E56">要素整理 + 转</text>

        <rect x="418" y="34" width="116" height="46" rx="7" fill="#E1F5EE" stroke="#1D9E75" stroke-width="0.5" />
        <text x="476" y="53" text-anchor="middle" font-size="12" font-weight="600" fill="#085041">离职</text>
        <text x="476" y="70" text-anchor="middle" font-size="10" fill="#0F6E56">事实 + 日期</text>

        <rect x="544" y="34" width="96" height="46" rx="7" fill="#EEEDFE" stroke="#7F77DD" stroke-width="0.5" />
        <text x="592" y="53" text-anchor="middle" font-size="12" font-weight="600" fill="#26215C">特殊联系</text>
        <text x="592" y="70" text-anchor="middle" font-size="10" fill="#534AB7">限次收件</text>

        <line x1="340" y1="82" x2="340" y2="102" stroke="#8c8c8c" stroke-width="1" marker-end="url(#haScopeArr)" />
        <text x="352" y="96" font-size="10" fill="#8c8c8c">殊途同归</text>

        <rect x="176" y="106" width="328" height="42" rx="7" fill="#CECBF6" stroke="#534AB7" stroke-width="0.5" />
        <text x="340" y="124" text-anchor="middle" font-size="12.5" font-weight="600" fill="#26215C">基于事由的沟通申请（事务单 / 薪酬工单）</text>
        <text x="340" y="140" text-anchor="middle" font-size="10" fill="#534AB7">员工没有「找人事聊」的按钮，到人事的路只有这一条</text>

        <line x1="340" y1="150" x2="340" y2="168" stroke="#8c8c8c" stroke-width="1" marker-end="url(#haScopeArr)" />

        <rect x="176" y="172" width="328" height="52" rx="7" fill="#E6F1FB" stroke="#378ADD" stroke-width="0.5" />
        <text x="340" y="192" text-anchor="middle" font-size="12" font-weight="600" fill="#042C53">第 1 段 · 通路</text>
        <text x="340" y="209" text-anchor="middle" font-size="10.5" fill="#185FA5">人事接受咨询后，基于该申请开一段新聊天 · 通道只聊本场景</text>

        <line x1="340" y1="226" x2="340" y2="244" stroke="#8c8c8c" stroke-width="1" marker-end="url(#haScopeArr)" />

        <rect x="176" y="248" width="328" height="58" rx="7" fill="#FAEEDA" stroke="#BA7517" stroke-width="0.5" />
        <text x="340" y="268" text-anchor="middle" font-size="12" font-weight="600" fill="#412402">第 2 段 · 减量</text>
        <text x="340" y="284" text-anchor="middle" font-size="10.5" fill="#854F0B">逐场景追问「为什么要人事、人事到底审什么」</text>
        <text x="340" y="299" text-anchor="middle" font-size="10.5" fill="#854F0B">Agent 能做的就地做掉，只剩非人不可的才走到通路</text>

        <rect x="40" y="322" width="600" height="38" rx="7" fill="#F1EFE8" stroke="#B4B2A9" stroke-width="0.5" stroke-dasharray="4 3" />
        <text x="56" y="340" font-size="11" font-weight="600" fill="#5F5E5A">旁路 · IM 直聊拦截</text>
        <text x="56" y="353" font-size="10" fill="#888780">一线岗位（推拿师 / 客户经理）不可主动直聊人事，拦截后引导回【人事服务】；总部等其他岗位不受限</text>

        <text x="40" y="382" font-size="10.5" fill="#888780">两个段位的分工：第 1 段保证「有路可走」——拦掉 IM 直聊后，员工请假、开证明、问参保必须有正式出口；</text>
        <text x="40" y="398" font-size="10.5" fill="#888780">第 2 段保证「路不必走」——能自助的当场解决，人事只处理机器判不了的部分。</text>
      </svg>
      <p class="arch-cap">图注：五类场景在上、两个段位在中、旁路在下。任何一类到人事，都必须经过「沟通申请」这一个收口。</p>
    </div>

    <div id="ha-scope-scenes" class="section">
      <div class="section-header">
        <h2>5.2 第 1 段·通路：五类场景与殊途同归</h2>
        <DocCopyButton section-id="ha-scope-scenes" />
      </div>
      <p class="doc-p">
        入口统一为【人事服务】，场景清单是五类固定枚举：薪酬、请假、调班&amp;顶班、离职、特殊联系。
        各场景在 Agent 一线的服务深度不同，但凡是需要人事的，最终都收成同一条基于事由的沟通申请 ——
        人事接受咨询后基于该申请开一段新聊天，通道只聊本场景的事。
      </p>
      <table class="data-table">
        <thead>
          <tr>
            <th style="width: 100px;">场景</th>
            <th style="width: 230px;">Agent 一线服务什么</th>
            <th style="width: 190px;">什么情况到人事</th>
            <th>人事承接</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>薪酬</strong></td>
            <td>完整求证链：事实 → 规则 → 计算 → 判定（6.3.4）</td>
            <td>核实后仍不服，经复核闸门由 Agent 判定成单（6.9）</td>
            <td>薪酬工单：预核查报告先行，接单后开聊天通道、多轮回复</td>
          </tr>
          <tr>
            <td><strong>请假</strong></td>
            <td>进入即展示本人剩余假期；当天有名额且在月标准内 → 告知可直接提交</td>
            <td>超出月标准 / 当天无休假名额 → 归属人事经理审核（假勤系统）</td>
            <td>事务单：带假期类型 / 日期 / 事由 / 名额与余额快照</td>
          </tr>
          <tr>
            <td><strong>调班&amp;顶班</strong></td>
            <td>把口语需求整理成可办事项（原班次 / 目标班次 / 原因 / 是否已协商）</td>
            <td>Agent 不判断可行性 —— 排班协调一律转人事</td>
            <td>事务单：要素收齐即转，接受咨询后开通道对接</td>
          </tr>
          <tr>
            <td><strong>离职</strong></td>
            <td>交付事实：在职状态、入职日期、实际离职日期（以人事记录为准）</td>
            <td>涉及手续办理、结算安排 → 转人事</td>
            <td>事务单：离职意向 / 期望离职日期 / 需办事项</td>
          </tr>
          <tr>
            <td><strong>特殊联系</strong></td>
            <td>只说明：本月剩几次、可发什么（文字 + 图片）、提交后会发生什么</td>
            <td>员工点提交即转，<strong>无前置判定</strong></td>
            <td>事务单：原文照转（不做归纳改写），每月限 1 次</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>殊途同归的含义：</strong>五类场景的服务深度差得很远 —— 薪酬要走完整求证链，特殊联系只做收件转交；
        但<strong>出口只有一个形状</strong>：基于事由的沟通申请。员工不需要理解哪类走哪条路，
        他只需要得到答复或知道「已经转给谁了、什么时候有人接」。
      </div>
    </div>

    <div id="ha-scope-channel" class="section">
      <div class="section-header">
        <h2>5.3 通道主题边界、队列与关闭</h2>
        <DocCopyButton section-id="ha-scope-channel" />
      </div>
      <p class="doc-p">
        通道是 scoped 的：绑在事由上，只聊本场景的事。这是「开通道」与「开自由聊天口」的分界线 ——
        只有特殊联系是例外，它本身是受限权益，允许员工自由发内容（含图片）。
        <strong>同一个边界对 Agent 对话阶段同样生效</strong>：一条对话进入某场景后，中途问别的场景的事一样要拦 ——
        不是只有人事通道才管边界，员工在 Agent 里换话题也要拦。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">规则</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>主题边界 · 对话阶段</strong></td>
            <td>一条对话进入某场景后，中途问别的场景的事 → <strong>不回答</strong>，并告知员工
                <strong>「这个消息没有发给人事」</strong></td>
          </tr>
          <tr>
            <td><strong>主题边界 · 通道阶段</strong></td>
            <td>五类各自的通道只聊本场景；发与该场景无关的消息 → 拦截，提示「与场景无关，消息未送达」</td>
          </tr>
          <tr>
            <td><strong>唯一的例外</strong></td>
            <td><strong>薪酬场景里问「别的场景导致薪酬受影响」的不拦</strong>（如「请假扣了钱对不对」「调班之后这部分工资怎么算」）——
                看着像别的场景，实质是薪酬问题。做法：<strong>不拦、不转场，就地引导提供证据</strong>（描述 + 截图）。
                <strong>反过来的方向不成立</strong>：请假场景里问薪酬，照拦 —— 例外只朝薪酬这一个方向开</td>
          </tr>
          <tr>
            <td><strong>队列排序 · 第一层</strong></td>
            <td>跨事务类型按主题优先级：<strong>调班顶班 &gt; 请假 &gt; 离职 &gt; 薪酬</strong>；
                同一主题内按提出时间先后（先提先处理）</td>
          </tr>
          <tr>
            <td><strong>队列排序 · 第二层</strong></td>
            <td>薪酬工单内部的智能优先级 <strong>P1 / P2 / P3</strong> 只在大类「薪酬」内部排序，
                不参与上面那层 —— 两层各管一段，不互相影响</td>
          </tr>
          <tr>
            <td><strong>关闭方式</strong></td>
            <td>人事<strong>手动关闭</strong>；或工单标记处理完成后 <strong>24 小时自动关闭</strong>。
                聊天通道取代原「一次答复即结案」，可多轮回复</td>
          </tr>
          <tr>
            <td><strong>关闭后</strong></td>
            <td>通道转<strong>只读</strong>；员工仍不服的走次月新工单（受额度约束）。月度 2 次按「成单」计，
                不按通道内回复轮次计</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么告诉员工「没有发给人事」：</strong>员工说了一句话，得让他知道这句话去了哪 ——
        没说清楚，他会以为已经提交了、在等回复，结果谁都没收到。
        <br /><strong>例外为什么只朝薪酬开：</strong>请假扣款、调班影响收入、离职结钱，这些事本质都是薪酬，
        只是触发原因在别处 —— 所以薪酬场景里问这类不拦，就地引导取证。反过来的方向不成立。
      </div>
    </div>

    <div id="ha-scope-reduce" class="section">
      <div class="section-header">
        <h2>5.4 第 2 段·减量：逐场景拆人事介入点</h2>
        <DocCopyButton section-id="ha-scope-reduce" />
      </div>
      <p class="doc-p">
        第 1 段回答「怎么连到人事」，第 2 段回答「怎么尽量不连」。方法是逐场景追问两个问题：
        <strong>现在为什么需要人事？人事审核 / 处理的到底是什么？</strong>
        把答案拆成「Agent 能自动完成的部分」与「人事非做不可的部分」—— 前者就地做掉、不建通道，后者才建申请。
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
          <tr>
            <td><strong>请假</strong></td>
            <td>为什么需要人事审核？人事审核的到底是什么？
                （标准内已自动，人工只兜超出部分 —— 超出部分的审核动作能否进一步由系统判据承担）</td>
          </tr>
          <tr>
            <td><strong>调班顶班</strong></td>
            <td>哪些协调可由系统规则直接判定，哪些必须人事介入？
                （当前结论：Agent <strong>不判断可行性</strong>，排班冲突与名额一律交人事）</td>
          </tr>
          <tr>
            <td><strong>离职</strong></td>
            <td>哪些事情 Agent 就可以完成？哪些需要人事一定介入？
                （当前已拆：事实与日期 Agent 给，手续与结算人事办）</td>
          </tr>
          <tr>
            <td><strong>薪酬</strong></td>
            <td>已在 <strong>6.3 / 6.9</strong> 拆完：能查的当场查证，不服才经闸门升级</td>
          </tr>
          <tr>
            <td><strong>特殊联系</strong></td>
            <td>作为受限兜底权益，<strong>本身不参与减量</strong> ——
                它存在的意义就是接住前四类都接不住的事</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>本节只搭结构、不写结论：</strong>请假审什么、离职哪些人事必做，正是第 2 段要拆的问题本身 ——
        规则已明确的直接写死（如薪酬域、标准内假期自动审核、调班可行性不判断），
        尚未明确的由业务逐场景确认后补入，<strong>不预先编造</strong>。
      </div>
    </div>

    <div id="ha-scope-do" class="section">
      <div class="section-header">
        <h2>5.5 做与不做</h2>
        <DocCopyButton section-id="ha-scope-do" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 200px;">做</th><th style="width: 330px;">口径详见</th><th style="width: 90px;">章节</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>按岗位底账确定查询范围</strong></td><td>四个一线岗位（全职推拿师 / 全职客户经理 / 非全推拿师 / 非全客户经理）各按现行薪酬项集合确定能查什么</td><td>6.3.1.4</td></tr>
          <tr><td><strong>两层围墙裁出数据面</strong></td><td>通用围墙三道对所有岗位一致；岗位差异围墙按底账定各岗位「什么不在场」</td><td>6.8.1 / 6.3.2.1</td></tr>
          <tr><td><strong>按应答深度分层作答</strong></td><td>每个薪酬项归入四层之一：完整求证 / 只答结论 / 账户级汇总 / 不在场；求证层的还原链路见 6.3.4</td><td>6.3.3</td></tr>
          <tr><td><strong>支撑侧五实体建设与维护</strong></td><td>工资条快照、政策参数命中值、政策资料仓库（含维护更新功能）、本人业务事实接入、常乐豆账户级汇总</td><td>6.3.1.2</td></tr>
          <tr><td><strong>前置分流（域判定）</strong></td><td>Agent 一线接待，按岗位底账判定是否薪酬域：域内作答，域外走事务单 —— 硬规则，不靠模型猜</td><td>6.2</td></tr>
          <tr><td><strong>五类场景的沟通申请</strong></td><td>以事由建通道、多轮回复；队列按主题 + 时间排序，薪酬内部 P1–P3 保留</td><td>5.2 / 5.3</td></tr>
          <tr><td><strong>争议升级与薪酬工单</strong></td><td>归因 → 取证三问 → 复核闸门 → Agent 判定成单（员工确认扣额度）→ 预核查与优先级 → 人事接单开通道</td><td>6.9</td></tr>
          <tr><td><strong>移动端五个模块</strong></td><td>员工侧三个（对话页 / 我的事项 / 历史）+ 人事侧两个（事务处理 / 工单沟通）</td><td>6.10</td></tr>
        </tbody>
      </table>
      <table class="data-table" style="margin-top: 16px;">
        <thead>
          <tr><th style="width: 200px;">不做</th><th>原因</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>查任何他人信息</strong></td><td>围墙第一道：按姓名、按岗位、按门店查别人一律不可达，且对话内容不能改变查询对象（6.8.1）</td></tr>
          <tr><td><strong>修改 / 代发操作</strong></td><td>围墙第三道只读：薪酬数据不进写路径（6.8.1）</td></tr>
          <tr><td><strong>新建请假审批流</strong></td><td>审核动作在<strong>假勤体系</strong>完成，本产品只以「请假」事由建沟通通道（6.4）</td></tr>
          <tr><td><strong>重建排班 / 换班逻辑</strong></td><td>排班在排班模块，本产品只做入口与转交，<strong>不判断可行性</strong>（6.5）</td></tr>
          <tr><td><strong>离职结算金额计算</strong></td><td>属离职流程模块口径，Agent 一个字不算 —— 算错就是制造一起新争议（6.6）</td></tr>
          <tr><td><strong>总部及其他职能岗位接入</strong></td><td>不在闸门体系内，IM 直聊人事照旧，不做拦截（6.8.6）</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>「不做」的共同理由：</strong>这六项都不缺规则，而是<strong>规则已经在别处存在</strong> ——
        假勤有审批流、排班有协调逻辑、离职有结算口径。本产品再建一套就是两本账，
        员工问起来两个答案，人事处理起来两套流程。
      </div>
    </div>

    <div id="ha-scope-people" class="section">
      <div class="section-header">
        <h2>5.6 岗位覆盖：四个一线岗位可查，圈外待纳入</h2>
        <DocCopyButton section-id="ha-scope-people" />
      </div>
      <p class="doc-p">
        模块化薪酬明确支持的一线岗位进第一版：全职推拿师、全职客户经理、非全推拿师、非全客户经理 ——
        各有现行薪酬项底账，围墙与应答深度按底账逐项落地。
      </p>
      <p class="doc-p">
        <strong>底账差异就是围墙差异</strong>：全职有常乐豆、社保公积金齐；非全纯现金、不缴社保公积金、个税按周预扣。
        本章的场景通路对四个岗位一视同仁；<strong>岗位差异只影响薪酬域「能查什么、答到多深」，不影响事务通路</strong>。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 190px;">岗位</th><th>第一版说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>推拿师 · 全职</strong></td><td>可查。三模板并存，员工不感知模板；底账 7.3</td></tr>
          <tr><td><strong>客户经理 · 全职</strong></td><td>可查。策略「客户经理收入 V69」；底账 7.2</td></tr>
          <tr><td><strong>推拿师 · 非全</strong></td><td>可查。周薪模式，不缴社保公积金、无常乐豆；底账 7.4</td></tr>
          <tr><td><strong>客户经理 · 非全</strong></td><td>可查。<strong>规则同非全推拿师</strong>；纳入前提是先补该岗位现行薪酬项底账</td></tr>
          <tr><td><strong>总部及其他职能岗位</strong></td><td><strong>第一版不开放</strong>。不在闸门体系内，待模块化薪酬覆盖后再纳入</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>纳入规则一句话：先底账、后开放。</strong>没有现行薪酬项清单的岗位不进第一版 ——
        覆盖不是拍脑袋，是底账撑的。能查什么、答到多深，每一项都有出处。
        <br /><strong>为什么总部岗位不进：</strong>它们没有工单额度与复核闸门这套机制，也没有对应的薪酬底账。
        硬套拦截等于无端增加沟通成本（6.8.6）。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'ha-scope-lead', label: '五、需求范围' },
  { id: 'ha-scope-map', label: '5.1 一张图看全局' },
  { id: 'ha-scope-scenes', label: '5.2 五类场景通路' },
  { id: 'ha-scope-channel', label: '5.3 通道边界与队列' },
  { id: 'ha-scope-reduce', label: '5.4 减量方法论' },
  { id: 'ha-scope-do', label: '5.5 做与不做' },
  { id: 'ha-scope-people', label: '5.6 岗位覆盖' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '五、需求范围' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
.doc-svg { width: 100%; height: auto; display: block; margin: 4px 0 8px; }
.arch-cap { font-size: 12px; color: #6a6a75; margin: 4px 0 8px; line-height: 1.6; }
</style>
