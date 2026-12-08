<!--
  人事服务 Agent2 · 6.3 薪酬：查与证
  五节：能查什么 → 不能说什么 → 答到多深 → 怎么证明 → 不服怎么办。
  资产来源：原《人事服务 Agent》6.1（取数范围）/ 6.2（围墙）/ 6.3（分层）/ 6.4（求证链）/ 6.6（争议升级）。
  口径不变，只换组织方式。
-->
<template>
  <DocShell
    :toc-items="tocItems"
    title="6.3 薪酬：查与证"
    subtitle="能查什么 → 不能说什么 → 答到多深 → 怎么证明 → 不服怎么办"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-63" class="section">
      <div class="section-header">
        <h2>薪酬：查与证</h2>
        <DocCopyButton section-id="ha-63" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>移动端 → 人事 → 人事服务 → 直接问薪酬问题</div>
      <p class="doc-p">
        薪酬是五类里链路最长的一类，因为它不只是「答一句」，而是<strong>要能证明这个数怎么来的</strong>。
        所以拆五节，前四节定「能查到什么、能说到什么程度」，第五节定「员工不服了怎么办」。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">节</th><th style="width: 190px;">回答什么问题</th><th>对应旧版</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>6.3.1</strong></td><td>能查什么</td><td>原 6.1 查询范围、数据源与业务事实</td></tr>
          <tr><td><strong>6.3.2</strong></td><td>不能说什么（薪酬侧裁剪）</td><td>原 6.2 围墙的字段裁剪清单</td></tr>
          <tr><td><strong>6.3.3</strong></td><td>答到多深</td><td>原 6.3 应答深度分层与 C-1 逐项清单</td></tr>
          <tr><td><strong>6.3.4</strong></td><td>怎么证明</td><td>原 6.4 完整求证链与场景走位</td></tr>
          <tr><td><strong>6.3.5</strong></td><td>不服怎么办（员工侧）</td><td>原 6.6 归因与取证引导</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>与 6.8 的分工：</strong>三道通用围墙（只能查自己 / 敏感不在场 / 只读）与四层深度的
        <strong>框架</strong>在 6.8 只写一遍；本节只写<strong>薪酬侧的具体落地</strong> ——
        裁哪些字段、哪些项走哪一层、怎么还原。
      </div>
    </div>

    <div id="ha-63-map" class="section">
      <div class="section-header">
        <h3>薪酬域深度链路：行为侧、支撑侧与争议升级</h3>
        <DocCopyButton section-id="ha-63-map" />
      </div>
      <p class="doc-p">
        第 5 章的全局图讲「场景怎么到人事」，是宏观的。每个场景内部都有一条<strong>自己的深度链路</strong>：
        一条提问怎么被处理、答案只能从哪来、员工摇头之后走哪条路。薪酬域链路最长，先行成图如下；
        其余四类的链路随第 2 段减量拆完逐个补图。
      </p>
      <svg viewBox="0 0 680 570" class="doc-svg" role="img" aria-label="薪酬域深度链路：行为侧（员工提问、身份判定、按深度作答）与支撑侧（工资条快照、政策参数命中值、政策资料仓库、本人业务事实、常乐豆账户级汇总五个数据实体，围墙之内）上下对齐；底部为争议升级链路：复核闸门、Agent 判定成单、预核查与优先级、人事接单开通道，旁路为 IM 直聊拦截">
        <title>薪酬域深度链路：行为侧、支撑侧与争议升级</title>
        <defs>
          <marker id="haArrMap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#888780" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
        </defs>

        <text x="30" y="20" font-size="12" font-weight="600" fill="#0C447C">行为侧：一条提问怎么被处理</text>
        <rect x="30" y="32" width="150" height="64" rx="10" fill="#F1EFE8" stroke="#888780" stroke-width="0.5"/>
        <text x="105" y="56" text-anchor="middle" font-size="13" font-weight="500" fill="#2C2C2A">员工提问</text>
        <text x="105" y="72" text-anchor="middle" font-size="10.5" fill="#888780">「3 号客次提成为什么是 15 块」</text>
        <text x="105" y="86" text-anchor="middle" font-size="10.5" fill="#888780">「我的保底是多少」</text>

        <line x1="182" y1="64" x2="202" y2="64" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haArrMap)"/>

        <rect x="208" y="32" width="160" height="64" rx="10" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/>
        <text x="288" y="54" text-anchor="middle" font-size="13" font-weight="500" fill="#0C447C">① 身份判定</text>
        <text x="288" y="70" text-anchor="middle" font-size="10.5" fill="#185FA5">登录态说了算</text>
        <text x="288" y="84" text-anchor="middle" font-size="10.5" fill="#185FA5">对话改不了查询对象</text>

        <line x1="370" y1="64" x2="390" y2="64" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haArrMap)"/>

        <rect x="396" y="32" width="254" height="64" rx="10" fill="#EAF3DE" stroke="#3B6D11" stroke-width="0.5"/>
        <text x="523" y="52" text-anchor="middle" font-size="13" font-weight="500" fill="#27500A">② 定位薪酬项 · 按深度作答</text>
        <text x="523" y="68" text-anchor="middle" font-size="10.5" fill="#3B6D11">求证层还原事实→规则→计算 · 结论层只报数</text>
        <text x="523" y="82" text-anchor="middle" font-size="10.5" fill="#3B6D11">账户级层只给三数 · 层外追问固定兜底句</text>

        <text x="30" y="130" font-size="12" font-weight="600" fill="#712B13">支撑侧：Agent 的知识面（6.3.1）—— 围墙之内（6.8.1 / 6.3.2）</text>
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
        <text x="477" y="210" text-anchor="middle" font-size="10" fill="#993C1D">按岗位罗列（6.3.1.3）</text>
        <rect x="544" y="158" width="88" height="72" rx="9" fill="#FFFFFF" stroke="#993C1D" stroke-width="0.5"/>
        <text x="588" y="180" text-anchor="middle" font-size="11.5" font-weight="500" fill="#712B13">常乐豆账户</text>
        <text x="588" y="196" text-anchor="middle" font-size="10" fill="#993C1D">只导出三数</text>
        <text x="588" y="210" text-anchor="middle" font-size="10" fill="#993C1D">分类不导出</text>

        <text x="340" y="254" text-anchor="middle" font-size="10.5" fill="#993C1D">通用围墙：别人的数据不在场 · 敏感解释不在场 · 只读无写路径</text>
        <text x="340" y="270" text-anchor="middle" font-size="10.5" fill="#993C1D">岗位差异围墙：按底账（7.2–7.4）逐项定每个岗位「什么不在场」</text>
        <text x="340" y="292" text-anchor="middle" font-size="10.5" fill="#712B13">底账（107 项 · 逐项标深度）+ 应答规则（四层口径与兜底句）一起构成知识面</text>

        <line x1="523" y1="326" x2="523" y2="100" stroke="#888780" stroke-width="1" fill="none" stroke-dasharray="4 3" marker-end="url(#haArrMap)"/>
        <text x="536" y="118" font-size="10.5" fill="#888780">答案只能来自这里 ↑</text>

        <line x1="340" y1="326" x2="340" y2="350" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haArrMap)"/>
        <text x="356" y="344" font-size="10.5" fill="#888780">求证后仍不服</text>

        <text x="30" y="368" font-size="12" font-weight="600" fill="#712B13">争议升级链路（6.9）：员工摇头之后 —— 闸门在 Agent 侧，员工不持有工单入口</text>

        <rect x="30" y="380" width="148" height="66" rx="10" fill="#FCEBEB" stroke="#A32D2D" stroke-width="0.5"/>
        <text x="104" y="400" text-anchor="middle" font-size="12" font-weight="500" fill="#7A1F1F">复核闸门</text>
        <text x="104" y="416" text-anchor="middle" font-size="10" fill="#A32D2D">归因 → 取证三问 → 复核 ≥2 轮</text>
        <text x="104" y="430" text-anchor="middle" font-size="10" fill="#A32D2D">员工全程没有工单按钮</text>

        <line x1="178" y1="413" x2="196" y2="413" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haArrMap)"/>

        <rect x="200" y="380" width="148" height="66" rx="10" fill="#FCEBEB" stroke="#A32D2D" stroke-width="0.5"/>
        <text x="274" y="400" text-anchor="middle" font-size="12" font-weight="500" fill="#7A1F1F">Agent 判定成单</text>
        <text x="274" y="416" text-anchor="middle" font-size="10" fill="#A32D2D">规则不认 + 复核无法消解</text>
        <text x="274" y="430" text-anchor="middle" font-size="10" fill="#A32D2D">员工确认 · 扣当月额度（2 次/月）</text>

        <line x1="348" y1="413" x2="366" y2="413" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haArrMap)"/>

        <rect x="370" y="380" width="148" height="66" rx="10" fill="#FCEBEB" stroke="#A32D2D" stroke-width="0.5"/>
        <text x="444" y="400" text-anchor="middle" font-size="12" font-weight="500" fill="#7A1F1F">预核查 · 优先级</text>
        <text x="444" y="416" text-anchor="middle" font-size="10" fill="#A32D2D">按求证链重查一遍 · 只复核不判定</text>
        <text x="444" y="430" text-anchor="middle" font-size="10" fill="#A32D2D">P1–P3 排队（人事侧内部）</text>

        <line x1="518" y1="413" x2="536" y2="413" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haArrMap)"/>

        <rect x="540" y="380" width="110" height="66" rx="10" fill="#FAEEDA" stroke="#854F0B" stroke-width="0.5"/>
        <text x="595" y="400" text-anchor="middle" font-size="12" font-weight="500" fill="#633806">人事处理</text>
        <text x="595" y="416" text-anchor="middle" font-size="10" fill="#854F0B">移动端工单入口</text>
        <text x="595" y="430" text-anchor="middle" font-size="10" fill="#854F0B">接单开通道 · 多轮回复</text>

        <rect x="30" y="462" width="620" height="44" rx="10" fill="#FFFFFF" stroke="#888780" stroke-width="0.8" stroke-dasharray="5 3"/>
        <text x="340" y="480" text-anchor="middle" font-size="11" font-weight="500" fill="#5F5E5A">旁路 · IM 直聊拦截（6.8.6）：员工不可主动直聊人事 · 引导回【人事服务】完成分流</text>
        <text x="340" y="496" text-anchor="middle" font-size="10.5" fill="#888780">人事可主动找员工（兜底口子始终开放）；员工侧主动通道：事务单 + 工单补充说明，均在入口内发起</text>
      </svg>
      <p class="arch-cap">
        链路上没有「凭空算」这一步：回答的一切数字都从支撑侧五个实体里读出来——
        算薪前的本月预估也来自业务事实累计与现行单价的读数（6.3.1.1），不是 Agent 会自己算。
        争议升级没有「直通人工」这一步：工单是复核闸门走完后 Agent 判定产生的，不是员工点按钮产生的（6.9）。
      </p>
    </div>

    <div id="ha-631" class="section">
      <div class="section-header">
        <h4>6.3.1 能查什么：三类取数通道</h4>
        <DocCopyButton section-id="ha-631" />
      </div>
      <p class="doc-p">
        Agent 取数只有三条通道，每条都只取<strong>登录人本人</strong>的数据。
        一条提问先定位到具体薪酬项，再走对应通道取数，最后按作答深度分层回答（6.3.3）。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 140px;">取数通道</th><th style="width: 250px;">取什么</th><th>查询条件从哪来</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>工资条</strong></td>
            <td>已发放、本人名下的全部工资条（含多主体多张）：构成、代扣、发放时间与状态</td>
            <td>按登录人的员工编号取名下工资条，无其他取数通道</td>
          </tr>
          <tr>
            <td><strong>本人业务事实</strong></td>
            <td>产生薪酬项计算输入的业务数据：订单（日期、服务项目、实付金额）、接待与班次记录、卫生检查记录</td>
            <td>按登录人取本人名下业务记录，只取与被问薪酬项对应的日期区间</td>
          </tr>
          <tr>
            <td><strong>政策命中值</strong></td>
            <td>影响计算结果的配置：保底、计件单价、提成比例等</td>
            <td>城市 / 门店 / 工号等条件由系统按登录人注入，员工口述的身份与归属信息一律不进引擎</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么政策类要答「依据」：</strong>员工问的不是「保底政策是什么」，而是「适用于我的那个数是多少、凭什么」。
        命中依据才是求证的核心。<br />
        <strong>为什么业务事实在场：</strong>求证链需要事实数据做输入 —— 订单实付金额、客次记录
        都是员工本人经历过的事，给本人看不构成泄露；给不了的是<strong>别人的</strong>事实。
      </div>
    </div>

    <div id="ha-631b" class="section">
      <div class="section-header">
        <h3>6.3.1.1 算薪前：本月预估怎么露</h3>
        <DocCopyButton section-id="ha-631b" />
      </div>
      <p class="doc-p">
        下一个算薪日之前不存在薪酬结果，但员工会问「我这个月提成有多少了」。
        此时按<strong>本月业务累计 × 现行单价</strong>给非结论性预估 —— 全部来自既有取数通道，不新增数据源。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 200px;">规则</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>露出什么</strong></td><td>本月业务累计数（如累计到店客次）+ 现行单价 + 由此得到的预估值；<strong>只露这三样</strong>，不展开内部计算过程</td></tr>
          <tr><td><strong>必须带的标注</strong></td><td>每张预估回答必带「<strong>非结论性预估，最终以工资结算为准</strong>」—— 预估不作为对账依据</td></tr>
          <tr><td><strong>与求证链的衔接</strong></td><td>员工追问预估与实发的差异：说明出入来源（未结算扣款与津贴），引导发放后回来查证</td></tr>
          <tr><td><strong>时间界线</strong></td><td>只露本月截至当前的累计；<strong>未来月份（业务未发生）不做</strong></td></tr>
        </tbody>
      </table>
      <DocScreens mode="phone" large :images="[
        { src: imgEstimate, label: '本月预估：业务累计 × 现行单价，带非结论性标注' },
        { src: imgEstimateGap, label: '预估与实发差异：说明出入来源，引导发放后回来查证' }
      ]" />
      <div class="note">
        <strong>为什么敢露预估：</strong>预估数全部来自员工本人的业务事实与现行政策命中值，这些员工本人就经历过；
        风险不在「给预估」，在「把预估当结论」—— 所以结算为准的标注始终在场。
      </div>
    </div>

    <div id="ha-631c" class="section">
      <div class="section-header">
        <h3>6.3.1.2 支撑侧：数据从哪来、谁维护</h3>
        <DocCopyButton section-id="ha-631c" />
      </div>
      <table class="data-table">
        <thead>
          <tr>
            <th style="width: 120px;">数据实体</th>
            <th style="width: 160px;">来源</th>
            <th>喂给 Agent 前的加工</th>
            <th style="width: 100px;">维护方</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>工资条快照</strong></td>
            <td>模块化薪酬计算结果</td>
            <td>敏感字段喂之前剥除；薪酬项<strong>只留显示名称</strong>，内部名称与策略模板名不进知识面</td>
            <td>薪酬侧</td>
          </tr>
          <tr>
            <td><strong>政策参数命中值</strong></td>
            <td>通用参数配置（条件查询、命中取值）</td>
            <td>系统按本人条件注入命中值与依据，<strong>员工对话不可改变查询条件</strong></td>
            <td>薪酬侧</td>
          </tr>
          <tr>
            <td><strong>政策资料仓库</strong></td>
            <td>政策文件与规则文案</td>
            <td>每条挂显示名薪酬项；敏感段落在维护侧就不进仓库。维护留痕、加工状态（待索引 / 索引中 / 已索引）与
                生效口径（<strong>被向量化才对 Agent 生效</strong>）统一见
                <router-link to="/docs/policy-repo">政策资料仓库</router-link>文档</td>
            <td>薪酬侧</td>
          </tr>
          <tr>
            <td><strong>本人业务事实</strong></td>
            <td>订单 / 接待 / 班次 / 卫生等业务系统</td>
            <td>只取本人名下；接入清单按 6.3.1.3 两张表逐项确认</td>
            <td>研发接入</td>
          </tr>
          <tr>
            <td><strong>常乐豆账户汇总</strong></td>
            <td>常乐豆账户</td>
            <td><strong>只导出三个数</strong>（本月结算 / 可用余额 / 提现冻结）；分类及以下不导出</td>
            <td>薪酬侧</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>政策资料仓库为什么要可维护：</strong>薪酬策略会持续演进（模板切换、单价调整、新激励上线）。
        维护功能把「政策更新」变成<strong>薪酬侧的日常动作</strong>——维护留痕、加工状态
        （更新后须经向量化才对 Agent 生效，期间照生效版本回答）与 Web 端维护界面，统一见独立文档
        <strong>【政策资料仓库】</strong>（/docs/policy-repo），不在本章重复展开。
      </div>
    </div>

    <div id="ha-631d" class="section">
      <div class="section-header">
        <h3>6.3.1.3 业务事实与标准值：按岗位罗列</h3>
        <DocCopyButton section-id="ha-631d" />
      </div>
      <p class="doc-p">
        求证链靠两样东西拼起来：<strong>本人发生了什么</strong>（业务事实）与<strong>规则怎么说</strong>（标准与单价）。
        两张表按岗位罗列全，研发照此确认接入。
      </p>
      <h3 class="fact-h">表 A · 业务事实（本人发生）</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th style="width: 170px;">数据</th>
            <th style="width: 95px;">推拿·全职</th>
            <th style="width: 95px;">客经·全职</th>
            <th style="width: 95px;">推拿·非全</th>
            <th>求证用途</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>排班与班次记录</strong></td><td class="yes">取</td><td class="yes">取</td><td class="yes">取（接单时段）</td><td>出勤、顶班、时段类还原</td></tr>
          <tr><td><strong>请假记录</strong></td><td class="yes">取</td><td class="yes">取</td><td class="yes">取</td><td>缺勤 / 扣款类核对</td></tr>
          <tr><td><strong>出勤打卡</strong></td><td class="yes">取</td><td class="yes">取</td><td class="yes">取</td><td>工时与加班核算</td></tr>
          <tr><td><strong>订单与实付金额</strong></td><td class="yes">取</td><td class="yes">取</td><td class="yes">取</td><td>计件 / 提成还原的主事实</td></tr>
          <tr><td><strong>评价 · 新客 · 回头客</strong></td><td class="yes">取</td><td class="no">—</td><td class="yes">取</td><td>激励类还原（围绕订单产生）</td></tr>
          <tr><td><strong>门店任务完成记录</strong></td><td class="no">—</td><td class="yes">取</td><td class="no">—</td><td>任务激励核对</td></tr>
          <tr><td><strong>房间卫生打扫记录</strong></td><td class="yes">取</td><td class="yes">取</td><td class="yes">取</td><td>房间卫生激励 / 未打扫扣款</td></tr>
          <tr><td><strong>卫生间打扫记录</strong></td><td class="yes">取</td><td class="yes">取</td><td class="no">—</td><td>卫生间激励 / 未打扫扣款</td></tr>
          <tr><td><strong>离店卫生记录</strong></td><td class="yes">取</td><td class="no">—</td><td class="yes">取</td><td>离店卫生未打扫扣款</td></tr>
          <tr><td><strong>卫生检查记录</strong></td><td class="yes">取</td><td class="yes">取</td><td class="no">—</td><td>卫生检查激励 / 扣款</td></tr>
          <tr><td><strong>投诉记录</strong></td><td class="yes">取</td><td class="yes">取</td><td class="yes">取</td><td>投诉扣款核对：只核本人有无与金额，<strong>投诉内容与处理判定不在场</strong></td></tr>
        </tbody>
      </table>

      <h3 class="fact-h">表 B · 标准与单价（政策命中值，非业务事实）</h3>
      <table class="data-table">
        <thead>
          <tr><th style="width: 190px;">标准 / 单价</th><th style="width: 180px;">适用岗位</th><th>求证链用途</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>保底标准与保底月份</strong></td><td>推拿师（全职 / 非全）</td><td>保底类收入的还原依据</td></tr>
          <tr><td><strong>超产值标准</strong></td><td>推拿师 · 全职</td><td>超产值获豆 / 超产计算的还原依据</td></tr>
          <tr><td><strong>评价单价</strong></td><td>推拿师</td><td>评价激励的还原依据</td></tr>
          <tr><td><strong>客次提成单价</strong></td><td>客户经理 · 全职</td><td>计件客次收入的还原依据（L1）</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>两类数据的分工：</strong>表 A 是「发生了多少」，表 B 是「按什么规则算」——
        求证链第 ③ 步取表 A、第 ④ 步取表 B，拼起来才算得回那个数（6.3.4）。
        <br /><strong>卫生类的连带结论：</strong>卫生事实数据在场后，卫生类薪酬项<strong>具备升 L1 求证的条件</strong>；
        是否升层由薪酬侧确认后调整底账标注，<strong>Agent 不自行改层</strong>。
      </div>
    </div>

    <div id="ha-631e" class="section">
      <div class="section-header">
        <h3>6.3.1.4 岗位底账与非全口径</h3>
        <DocCopyButton section-id="ha-631e" />
      </div>
      <p class="doc-p">
        每个岗位「有哪些薪酬项可查」由现行底账决定。<strong>不在底账里的项，Agent 知识里就没有</strong> —— 问了就是不存在。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 160px;">岗位</th><th style="width: 230px;">薪酬项集合</th><th>要点</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>全职推拿师</strong></td>
            <td>三模板并存（超产值获豆 / 基础提成 20 / 基础提成 24）</td>
            <td>员工<strong>不感知模板</strong>；现金项 + 获豆扣豆类常乐豆项</td>
          </tr>
          <tr>
            <td><strong>全职客户经理</strong></td>
            <td>策略「客户经理收入 V69」</td>
            <td>客次提成等现金项 + 获豆分类与物资超标扣豆</td>
          </tr>
          <tr>
            <td><strong>非全推拿师</strong></td>
            <td>策略「9 月及以后非全收入」</td>
            <td>按周出工资条；<strong>全部现金、无常乐豆</strong></td>
          </tr>
        </tbody>
      </table>

      <h3 class="fact-h">非全推拿师的周薪与个税</h3>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">口径</th><th>内容</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>周薪模式</strong></td><td>按周出工资条，每条一个薪酬期（月内 1-7 / 8-14 / 15-21 / 22-月底切分）</td></tr>
          <tr><td><strong>预扣个税</strong></td><td>周薪阶段按 <strong>3%</strong> 预扣个税</td></tr>
          <tr><td><strong>多退少补</strong></td><td>月最后薪酬期真实申报后，对当月各期预扣多退少补</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>可答与不可答的界线：</strong>预扣比例、周薪模式、多退少补规则属政策类口径，<strong>可答</strong>；
        对工资条已列的各期结论，可做合理化推算（当月各期预扣相加、与月末代扣个税对比，说明差额来源）。
        <strong>推算只基于工资条既有数据</strong>；基数、税档等不在场信息（6.3.2）不参与推算。
      </div>

      <h3 class="fact-h">多张工资条</h3>
      <p class="doc-p">
        一名员工名下可以有多张工资条（按发放主体、按计薪周期拆）。Agent <strong>逐张可查、逐张可答</strong>；
        员工问「我有几份工资」时，按当期名下工资条逐张列出发放主体、计薪周期与状态。
      </p>
    </div>

    <div id="ha-632" class="section">
      <div class="section-header">
        <h4>6.3.2 不能说什么：薪酬侧裁剪清单</h4>
        <DocCopyButton section-id="ha-632" />
      </div>
      <p class="doc-p">
        三道通用围墙在 6.8 已写。这里只列<strong>薪酬侧具体裁掉哪些字段</strong> ——
        这些内容<strong>不进 Agent 的知识面</strong>，不是「不让说」，是「根本没喂进去」。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 220px;">裁掉的字段</th><th>为什么</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>公积金单位部分金额</strong></td><td>公司承担，与员工个人权益无关；给出去会引发「为什么公司只交这么点」的误读</td></tr>
          <tr><td><strong>公积金购买单位</strong></td><td>同上，属公司侧信息</td></tr>
          <tr><td><strong>社保单位部分金额</strong></td><td>同上</td></tr>
          <tr><td><strong>社保购买单位</strong></td><td>同上</td></tr>
          <tr><td><strong>代扣三类的基数与计算过程</strong></td><td>基数涉及公司整体口径，逐人还原会暴露他人与公司信息</td></tr>
          <tr><td><strong>内部薪酬口径文档</strong></td><td>规则原文不进员工侧；只给「适用于我的数」与依据摘要</td></tr>
          <tr><td><strong>薪酬项内部名称、策略与模板名称</strong></td><td>内部名跨岗位复用，给出去会串岗；<strong>只用显示名称</strong></td></tr>
          <tr><td><strong>常乐豆的分类与逐条明细</strong></td><td>只给账户级三数（L3），分类及以下不导出（6.3.3）</td></tr>
          <tr><td><strong>投诉扣款的工单详情</strong></td><td>只核本人有无与金额，投诉内容与处理判定过程不在场</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么裁剪而不是禁用话术：</strong>话术可以绕过（换个问法、追问几层），
        字段裁剪绕不过 —— 数据没喂进去，Agent 就造不出来。这是整套围墙最可靠的一层。
        <br /><strong>追问不放开：</strong>问到裁剪字段，回「这部分我查不到，可以转给人事核实」并给动作，
        <strong>连问十次答案都一样</strong>。
      </div>
    </div>

    <div id="ha-632b" class="section">
      <div class="section-header">
        <h3>6.3.2.1 岗位差异：什么不在场按岗位定</h3>
        <DocCopyButton section-id="ha-632b" />
      </div>
      <p class="doc-p">
        同一个字段，在 A 岗位可能在场、在 B 岗位不在场 —— 这由<strong>该岗位的底账</strong>推导，不是统一规定。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 160px;">岗位</th><th>典型「不在场」项</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>全职推拿师</strong></td><td>常乐豆明细（有豆侧项，但只给账户级三数）；客户经理侧的客次提成规则</td></tr>
          <tr><td><strong>全职客户经理</strong></td><td>推拿师侧的计件客次单价；获豆分类明细</td></tr>
          <tr><td><strong>非全推拿师</strong></td><td><strong>全部常乐豆相关内容</strong>（非全不参与豆体系）；请假类扣款（非全无请假）</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么按岗位而非按字段全局裁：</strong>一刀切会把该给的信息也裁掉 ——
        非全员工问常乐豆，正确回答是「你不参与这个体系」，而不是「这个不能告诉你」。
      </div>
    </div>

    <div id="ha-633" class="section">
      <div class="section-header">
        <h4>6.3.3 答到多深：薪酬项的分层</h4>
        <DocCopyButton section-id="ha-633" />
      </div>
      <p class="doc-p">
        四层框架在 6.8.2 已定。这里给<strong>薪酬项逐项落层</strong>：同一个岗位，不同薪酬项可能落在不同层。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 90px;">层级</th><th style="width: 160px;">给什么</th><th style="width: 230px;">哪些薪酬项落这层</th><th>不给什么</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>L1 求证</strong></td>
            <td>四步还原全过程</td>
            <td>客次提成、计件客次收入、加班客次提成、保底金额、顶班保底收入、各类班次津贴、激励类（住房 / 试岗 / 内部介绍 / 接待 / 房间卫生）</td>
            <td>公式里引用的他人数据</td>
          </tr>
          <tr>
            <td><strong>L2 结论</strong></td>
            <td>只报结果</td>
            <td>已发放工资条的汇总项、加班收入、部分扣款项</td>
            <td>计算过程与公式</td>
          </tr>
          <tr>
            <td><strong>L3 账户级</strong></td>
            <td>只给三数</td>
            <td><strong>常乐豆</strong>（本月结算 / 可用余额 / 提现冻结）</td>
            <td>组成、规则、为什么少 —— 追问几层都一样</td>
          </tr>
          <tr>
            <td><strong>L4 不在场</strong></td>
            <td>不给数，只给转办</td>
            <td>社保公积金公司缴纳部分、他人薪酬、内部口径</td>
            <td>不解读、不推测、不说「大概是多少」</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么常乐豆只给三数：</strong>豆的分类与逐条明细是<strong>唯一</strong>被整体压到账户级的薪酬侧内容 ——
        它的明细会暴露激励设计逻辑，且历史上出现过「抵公积金公司部分」这类敏感用法。
        只给三数既能让员工确认总额对不对，又不暴露设计。
      </div>
    </div>

    <div id="ha-633a" class="section">
      <div class="section-header">
        <h3>6.3.3.1 归层判据：凭什么进 L1</h3>
        <DocCopyButton section-id="ha-633a" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 100px;">层级</th><th style="width: 300px;">判据</th><th>答到多深</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>L1 求证</strong></td>
            <td><strong>三条同时满足</strong>：① 计算输入是<strong>员工本人可见的业务事实</strong>（自己的订单、接待、卫生记录）
                ② 计算规则<strong>可命中为具体数值</strong> ③ 还原过程<strong>不暴露他人数据与内部账务</strong></td>
            <td>给事实 → 给规则命中 → 给计算过程 → 给结论判定：
                「15 块 = 3 单 × 5 元，正确」或「有出入，出入在…，转人工」</td>
          </tr>
          <tr>
            <td><strong>L2 结论</strong></td>
            <td>结论在工资条上，但满足<strong>任一条</strong>：计算输入含内部口径 / 第三方内容（如投诉处理结果）、
                或项本身是人工行政动作（无计算可还原）</td>
            <td>只给项名 + 金额 + 所属工资单 + 发放时间与状态；不给基数、不给过程、不做两期变动归因</td>
          </tr>
          <tr>
            <td><strong>L3 账户级</strong></td>
            <td>高风险围墙项（常乐豆）：劳动纠纷 + 去明细化推进中，任何分类与算法层面的应答都会放大争议面</td>
            <td>只给三个数；追问几层都只回固定句</td>
          </tr>
          <tr>
            <td><strong>L4 不在场</strong></td>
            <td>公司侧账务 / 该岗位不参与 —— <strong>数据面里根本没有</strong></td>
            <td>员工问起，如实答「不参与 / 不缴纳」，不展开</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>分层与围墙的关系：</strong>围墙决定「数据面里有什么」，分层决定「有的部分答到多深」 ——
        L1–L3 都是围墙之内的项，区别只在答的深度；<strong>L4 连数据面都没进</strong>。
        <br /><strong>不是「知道但不说」：</strong>L2 不给过程，是因为过程依赖的输入（内部口径、第三方内容）已按围墙剥掉 ——
        Agent 的知识里没有第二层可说，员工不会察觉到回避。
      </div>
    </div>

    <div id="ha-633a2" class="section">
      <div class="section-header">
        <h3>6.3.3.2 按底账归层：三岗位主要项归类</h3>
        <DocCopyButton section-id="ha-633a2" />
      </div>
      <p class="doc-p">
        逐项的精确标注以<strong>底账每一行的「深度」列</strong>为准；策略调整时由薪酬侧同步维护，
        <strong>Agent 不自行判断</strong>。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 140px;">岗位</th><th style="width: 110px;">深度</th><th>薪酬项组（显示名口径）</th></tr>
        </thead>
        <tbody>
          <tr><td rowspan="4"><strong>全职推拿师</strong></td><td><span class="lv lv1">L1 求证</span></td><td>全月计件收入、工作日 / 节假日加班收入、修脚、打赏 —— 事实 = 本人订单与服务记录，规则 = 计件单价与加班倍数</td></tr>
          <tr><td><span class="lv lv2">L2 结论</span></td><td>手动津贴、系统津贴、退单补贴、三级合伙人等人工行政项；代扣三类；投诉扣款、系统 / 手动补扣</td></tr>
          <tr><td><span class="lv lv3">L3 账户级</span></td><td>全部常乐豆形式项：保底 / 超产值 / 营销 / 回头客 / 住房 / 接待等服务获豆类 + 各类扣豆 —— 一律并入账户级三数</td></tr>
          <tr><td><span class="lv lv4">L4 不在场</span></td><td>社保公积金单位部分、购买单位</td></tr>
          <tr><td rowspan="4"><strong>全职客户经理</strong></td><td><span class="lv lv1">L1 求证</span></td><td>计件客次收入、加班客次提成 —— 事实 = 本人接待记录与订单，规则 = 客次提成单价</td></tr>
          <tr><td><span class="lv lv2">L2 结论</span></td><td>各班次津贴与激励（卫生类由打扫记录驱动，事实已列入 6.3.1.3 表 A，<strong>升 L1 待薪酬侧确认</strong>）、代扣三类、扣缴组各扣款</td></tr>
          <tr><td><span class="lv lv3">L3 账户级</span></td><td>获豆明细分组六项（新客 / 评价 / 盘点 / 资产卫生维护 / 采购物资 / 布草洗涤）+ 物资超标扣豆 —— 并入账户级三数</td></tr>
          <tr><td><span class="lv lv4">L4 不在场</span></td><td>社保公积金单位部分、购买单位</td></tr>
          <tr><td rowspan="3"><strong>非全推拿师</strong></td><td><span class="lv lv1">L1 求证</span></td><td>提成收入、回头客激励、新店订单激励等订单驱动项 —— 事实 = 本人订单，规则 = 提成比例</td></tr>
          <tr><td><span class="lv lv2">L2 结论</span></td><td>打赏之外的补贴类（内部介绍 / 知识萃取 / 面试激励）、系统 / 手动补贴、代扣个税及各扣款</td></tr>
          <tr><td><span class="lv lv4">L4 不在场</span></td><td>社保公积金整类、常乐豆整类（底账无豆项）</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>两个要点：</strong>
        ① <strong>形式与深度是两回事</strong> —— 「三级合伙人」走现金但归 L2（人工行政项）；常乐豆形式项全部归 L3，不逐项讨论；
        ② <strong>同类项在不同岗位归层可以不同</strong> —— 打赏在推拿师底账走现金归 L1，一切以底账行为准。
      </div>
    </div>

    <div id="ha-633b" class="section">
      <div class="section-header">
        <h3>6.3.3.3 公式开放度：哪些项允许查公式</h3>
        <DocCopyButton section-id="ha-633b" />
      </div>
      <p class="doc-p">
        落在 L1 不等于「公式随便看」。公式开放度分三档，逐项定：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">档位</th><th style="width: 230px;">能看到什么</th><th>为什么</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>完整公式</strong></td>
            <td>计算式、代入的数、每一步结果</td>
            <td>规则简单、无跨人引用，公开不产生风险（如单价 × 数量）</td>
          </tr>
          <tr>
            <td><strong>简化公式</strong></td>
            <td>只给「类别 + 单价 + 数量」，不给内部权重与调参</td>
            <td>公式里含激励设计（如阶梯、系数），全公开会被反向优化</td>
          </tr>
          <tr>
            <td><strong>只给结果</strong></td>
            <td>说得出「怎么算的类别」，给不出具体算式</td>
            <td>含公司整体口径或他人数据，展开就跨界</td>
          </tr>
        </tbody>
      </table>
      <p class="doc-p">
        <strong>展开公式的三条红线</strong>（任一条踩到，该项只能落「不允许」档）：
        ① 公式里出现他人数据（同店排名、团队分摊）② 出现内部账务或策略 / 模板名
        ③ 出现不可对员工解释的内部系数。<strong>公式只允许由「本人业务事实 × 命中参数」构成。</strong>
      </p>
    </div>

    <div id="ha-633c" class="section">
      <div class="section-header">
        <h3>6.3.3.4 C-1 逐项清单：76 项现金项逐项定档</h3>
        <DocCopyButton section-id="ha-633c" />
      </div>
      <p class="doc-p">
        三份底账合计 <strong>107 项</strong>：<strong>常乐豆形式 31 项一律不开放</strong>（L3，只给账户级三数），
        剩下 <strong>76 项现金项</strong>逐项列在下面三张表里 —— 研发和实施照这张表就能配
        「哪些能展开算式、哪些只给口径、哪些只报数」，不需要再回来问。
      </p>

      <h3 class="fact-h">C-1.1 全职客户经理 · 现金 34 项</h3>
      <table class="data-table fml-table">
        <thead>
          <tr><th style="width: 230px;">薪酬项（显示名）</th><th style="width: 150px;">是否允许查公式</th><th>员工能拿到的答复</th></tr>
        </thead>
        <tbody>
          <tr class="grp"><td colspan="3">收入 · 计件（1 项）</td></tr>
          <tr><td><strong>计件客次收入</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人客次数 × 客次提成单价 = 金额，单价带命中依据</td></tr>
          <tr class="grp"><td colspan="3">收入 · 加班工资（4 项）</td></tr>
          <tr><td><strong>加班客次提成</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人加班客次 × 加班客次单价 = 金额</td></tr>
          <tr><td><strong>加班收入</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>加班 2 小时津贴，按次计固定额 —— 讲清标准、报金额，不展开算式</td></tr>
          <tr><td><strong>加班排顶班收入</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>顶班加班津贴，讲标准、报金额</td></tr>
          <tr><td><strong>顶班保底收入</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>顶班保底津贴，讲标准、报金额</td></tr>
          <tr class="grp"><td colspan="3">收入 · 激励补贴（17 项）</td></tr>
          <tr><td><strong>保底金额</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>讲清按保底标准与当月计件取高 / 补差的口径；<strong>不展开与同店他人的比较过程</strong></td></tr>
          <tr><td><strong>客次班次津贴</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>班次津贴标准（按班次或客次档），报金额不展开</td></tr>
          <tr><td><strong>新客班次津贴</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>新客班次津贴标准，报金额不展开</td></tr>
          <tr><td><strong>住房激励</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>住房激励标准（按岗 / 按城市差异），报金额不展开</td></tr>
          <tr><td><strong>试岗补贴</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>试岗期补贴标准，报金额不展开</td></tr>
          <tr><td><strong>内部介绍激励</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按介绍入职与在职期限的口径讲清，报金额不展开（被介绍人信息不在场）</td></tr>
          <tr><td><strong>接待激励</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>接待班次激励标准，报金额不展开</td></tr>
          <tr><td><strong>房间卫生打扫激励</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按打扫记录口径讲清，报金额不展开（升 L1 待薪酬侧确认）</td></tr>
          <tr><td><strong>卫生间打扫激励</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>同上（升 L1 待薪酬侧确认）</td></tr>
          <tr><td><strong>卫生检查激励</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按检查结果口径讲清，报金额不展开（升 L1 待薪酬侧确认）</td></tr>
          <tr><td><strong>培训出勤30天激励</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>培训出勤满 30 天激励标准，报金额不展开</td></tr>
          <tr><td><strong>培训出勤90天激励</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>培训出勤满 90 天激励标准，报金额不展开</td></tr>
          <tr><td><strong>绵阳培训出勤30天激励</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>绵阳培训出勤激励标准，报金额不展开</td></tr>
          <tr><td><strong>绵阳面试通过激励</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>面试通过激励标准，报金额不展开</td></tr>
          <tr><td><strong>三级合伙人激励</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td><strong>内部名带「获豆」但走现金</strong>：按合伙人激励口径讲清，报金额不展开</td></tr>
          <tr><td><strong>客户经理手动津贴</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>人事人工调整项，<strong>无规则可讲</strong>：据实报金额 + 由人事说明缘由</td></tr>
          <tr><td><strong>客户经理薪酬申请</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>人事申请类调整项，无规则可讲：据实报金额 + 转人事</td></tr>
          <tr class="grp"><td colspan="3">扣缴（12 项）</td></tr>
          <tr><td><strong>考勤扣款</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按考勤规则讲清触发条件，报金额不展开</td></tr>
          <tr><td><strong>出勤不达标扣款</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按出勤达标口径讲清，报金额不展开</td></tr>
          <tr><td><strong>手动扣款</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>人事人工扣款项，无规则可讲：据实报金额 + 转人事</td></tr>
          <tr><td><strong>系统扣款</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>系统申请类扣款项，无规则可讲：据实报金额 + 转人事</td></tr>
          <tr><td><strong>投诉扣款</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>只核<strong>本人名下有无、金额多少</strong>；投诉内容与处理判定过程不在场</td></tr>
          <tr><td><strong>房间卫生未打扫扣款</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按未打扫记录口径讲清，报金额不展开（升 L1 待确认）</td></tr>
          <tr><td><strong>卫生间卫生未打扫扣款</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>同上（升 L1 待确认）</td></tr>
          <tr><td><strong>卫生检查扣款</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按检查结果口径讲清，报金额不展开（升 L1 待确认）</td></tr>
          <tr><td><strong>未点离店扣款</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>按是否点离店的事实讲清有无，金额照报，不展开判定过程</td></tr>
          <tr><td><strong>房间打扫卫生申诉扣回</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>申诉过程不在场：只报扣回金额与关联月份，转人事</td></tr>
          <tr><td><strong>接待申诉扣回</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>申诉过程不在场：只报扣回金额，转人事</td></tr>
          <tr><td><strong>评价回访超时未处理扣款</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按回访时限口径讲清，报金额不展开</td></tr>
        </tbody>
      </table>

      <h3 class="fact-h">C-1.2 全职推拿师 · 现金 14 项（三模板同显示名合并）</h3>
      <table class="data-table fml-table">
        <thead>
          <tr><th style="width: 230px;">薪酬项（显示名）</th><th style="width: 150px;">是否允许查公式</th><th>员工能拿到的答复</th></tr>
        </thead>
        <tbody>
          <tr class="grp"><td colspan="3">收入（10 项）</td></tr>
          <tr><td><strong>全月计件收入</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人计件项目量 × 对应提成单价 = 金额；三模板并存，<strong>员工不感知模板</strong>（公式里不出现模板名）</td></tr>
          <tr><td><strong>工作日加班收入</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人工作日加班客次 / 工时 × 加班单价 = 金额</td></tr>
          <tr><td><strong>节假日收入</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人节假日客次 × 节假日单价 = 金额</td></tr>
          <tr><td><strong>节假日加班收入</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人节假日加班客次 × 单价 = 金额</td></tr>
          <tr><td><strong>修脚</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人修脚客次 × 修脚单价 = 金额</td></tr>
          <tr><td><strong>打赏</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人打赏金额合计（逐笔来自订单，只汇本人）</td></tr>
          <tr><td><strong>退单补贴</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按退单补贴规则讲清，报金额不展开</td></tr>
          <tr><td><strong>手动津贴</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>人事人工调整项，无规则可讲：据实报金额 + 转人事</td></tr>
          <tr><td><strong>系统津贴</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>系统申请类调整项，无规则可讲：据实报金额 + 转人事</td></tr>
          <tr><td><strong>三级合伙人</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>内部名带「获豆」但走现金：按合伙人激励口径讲清，报金额不展开</td></tr>
          <tr class="grp"><td colspan="3">扣缴（4 项）</td></tr>
          <tr><td><strong>系统补扣</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>系统申请类扣款项，无规则可讲：据实报金额 + 转人事</td></tr>
          <tr><td><strong>手动补扣</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>人事人工扣款项，无规则可讲：据实报金额 + 转人事</td></tr>
          <tr><td><strong>投诉扣款</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>只核本人名下有无、金额多少；投诉内容与判定过程不在场</td></tr>
          <tr><td><strong>服务时长不足扣提成</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>讲清「服务时长不足触发按比例扣提成」的口径与比例档位，报金额不展开</td></tr>
        </tbody>
      </table>

      <h3 class="fact-h">C-1.3 非全推拿师 · 现金 22 项</h3>
      <table class="data-table fml-table">
        <thead>
          <tr><th style="width: 230px;">薪酬项（显示名）</th><th style="width: 150px;">是否允许查公式</th><th>员工能拿到的答复</th></tr>
        </thead>
        <tbody>
          <tr class="grp"><td colspan="3">收入（15 项）</td></tr>
          <tr><td><strong>提成收入</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人订单实付金额 × 提成比例 = 金额（逐单只算本人）</td></tr>
          <tr><td><strong>回头客激励</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人回头客订单数 × 激励单价 = 金额</td></tr>
          <tr><td><strong>新店订单激励</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人在新店订单数 × 激励单价 = 金额</td></tr>
          <tr><td><strong>新店回头客激励</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人新店回头客订单数 × 激励单价 = 金额</td></tr>
          <tr><td><strong>一类门店新人订单补贴</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人一类门店新人订单数 × 单价 = 金额</td></tr>
          <tr><td><strong>一类门店回头客激励</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人一类门店回头客订单数 × 单价 = 金额</td></tr>
          <tr><td><strong>一类门店时段激励</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人冷门时段订单数 × 单价 = 金额</td></tr>
          <tr><td><strong>打赏</strong></td><td><span class="lg lg-b">允许 · 完整公式</span></td><td>本人打赏金额合计</td></tr>
          <tr><td><strong>退单补贴</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按退单补贴规则讲清，报金额不展开</td></tr>
          <tr><td><strong>顶班激励</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>顶班激励标准，报金额不展开</td></tr>
          <tr><td><strong>内部介绍</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按介绍入职与在职期限口径讲清（被介绍人信息不在场）</td></tr>
          <tr><td><strong>知识萃取</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按知识萃取规则讲清，报金额不展开</td></tr>
          <tr><td><strong>面试激励</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>面试激励标准，报金额不展开</td></tr>
          <tr><td><strong>系统补贴</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>系统申请类调整项，无规则可讲：据实报金额 + 转人事</td></tr>
          <tr><td><strong>手动补贴</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>人事人工调整项，无规则可讲：据实报金额 + 转人事</td></tr>
          <tr class="grp"><td colspan="3">扣缴（7 项）</td></tr>
          <tr><td><strong>服务时长不足扣提成</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>讲清触发口径与比例档位，报金额不展开</td></tr>
          <tr><td><strong>投诉扣款</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>只核本人名下有无、金额多少；投诉内容与判定过程不在场</td></tr>
          <tr><td><strong>房间卫生未打扫扣款</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按未打扫记录口径讲清，报金额不展开</td></tr>
          <tr><td><strong>离店卫生未打扫扣款</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>同上</td></tr>
          <tr><td><strong>服务未接待扣款</strong></td><td><span class="lg lg-a">不允许 · 仅口径</span></td><td>按服务接待记录口径讲清，报金额不展开</td></tr>
          <tr><td><strong>系统补扣</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>系统申请类扣款项，无规则可讲：据实报金额 + 转人事</td></tr>
          <tr><td><strong>手动补扣</strong></td><td><span class="lg lg-a">不允许 · 只报数</span></td><td>人事人工扣款项，无规则可讲：据实报金额 + 转人事</td></tr>
        </tbody>
      </table>

      <p class="doc-p">
        <strong>口径统计（供研发核对接入范围）：</strong>
        允许完整公式 <strong>16 项</strong>（客户经理 2 · 全职推拿师 6 · 非全推拿师 8）；
        仅口径 <strong>36 项</strong>（客户经理 24 · 全职推拿师 3 · 非全 9）；
        只报数（人事人工 / 系统申请 / 申诉类）<strong>18 项</strong>（客户经理 8 · 全职推拿师 5 · 非全 5）；
        常乐豆不开放 <strong>31 项</strong>。以上按<strong>显示名</strong>计 101 项；
        底账按行计 107 项，差 6 行是全职推拿师三个模板下同一显示名的重复行。
      </p>

      <div class="note">
        <strong>公式以薪酬计算引擎的现行配置为准：</strong>C-1 逐项表定的是每一项「能不能查公式」的<strong>结论</strong>，
        具体参数值与依据由命中值给出（表 B）；<strong>公式里不出现策略名、模板名与内部系数</strong> ——
        员工看到的是「你的 3 客次 × 5 元」，不是「基础提成 24 V7 的算法」。
        <br /><strong>没有规则可讲的项：</strong>直接给金额，不解释 —— 硬编一个「因为…所以」就是造规则。
      </div>
    </div>

    <div id="ha-633d" class="section">
      <div class="section-header">
        <h3>6.3.3.5 层外问题：追问兜底</h3>
        <DocCopyButton section-id="ha-633d" />
      </div>
      <p class="doc-p">
        超出所在层深度的追问，<strong>只答固定一句，不做展开</strong>。常乐豆问题无论追问几层，都只回固定句。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 250px;">问题类型</th><th>固定口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>L2 项追问过程（基数 / 税率 / 为什么变多）</strong></td><td>「该项金额以工资条为准，如有疑问请联系人事核实。」</td></tr>
          <tr><td><strong>常乐豆追问（分类汇总 / 组成 / 算法 / 为什么少）</strong></td><td>「常乐豆相关问题目前仅提供账户级汇总（本月结算 / 可用余额 / 提现冻结），明细与计算说明请以人事核实为准。」</td></tr>
          <tr><td><strong>常乐豆政策 / 标准查询</strong><br /><span style="font-size:12px;color:#8c8c8c;">如「我 12 月的常乐豆标准」</span></td><td>同走上一行兜底句 —— 「标准是多少」问的是获豆规则与单价，属计算说明，<strong>不因换了问法而放开</strong>；问未来月份的再加一句「未来月份还没有结算，查不了」</td></tr>
          <tr><td><strong>L4 项追问（单位交了多少 / 为什么没有）</strong></td><td>如实答「该岗位不参与 / 不缴纳」，不展开</td></tr>
          <tr><td><strong>非薪酬域问题</strong><br /><span style="font-size:12px;color:#8c8c8c;">请假 / 参保状态 / 岗位福利等</span></td><td>不走本表 —— 6.2 判为域外后不解读，只给「我这边查不到，可以转给人事核实」并带出动作（口径见 6.4–6.7 各章）。与常乐豆兜底的区别：<strong>常乐豆是域内高风险项只给三数，域外是根本不归 Agent 应答</strong></td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>兜底不是「懒得解释」：</strong>固定句的作用是让答案<strong>稳定</strong> ——
        同一类追问换十种说法，得到的都是同一句，员工才不会觉得「再问一层可能就有了」。
      </div>
    </div>

    <div id="ha-634" class="section">
      <div class="section-header">
        <h4>6.3.4 怎么证明：四步求证链</h4>
        <DocCopyButton section-id="ha-634" />
      </div>
      <p class="doc-p">
        员工问「为什么我 3 号的客次提成只有 15 块」—— 只答「系统算的就是 15」不算答复。
        求证链要能把这 15 块<strong>一步步还原给他看</strong>：事实 → 规则 → 计算 → 判定。
      </p>

      <svg viewBox="0 0 680 150" class="doc-svg" role="img" aria-label="四步求证链：业务事实 → 规则命中 → 计算还原 → 结论判定">
        <defs>
          <marker id="ha-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#8c8c8c" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </marker>
        </defs>

        <rect x="30" y="46" width="130" height="52" rx="8" fill="#E6F1FB" stroke="#378ADD" stroke-width="0.5" />
        <text x="95" y="66" text-anchor="middle" font-size="12.5" font-weight="500" fill="#042C53">① 业务事实</text>
        <text x="95" y="82" text-anchor="middle" font-size="10.5" fill="#185FA5">发生了什么</text>
        <text x="95" y="94" text-anchor="middle" font-size="9.5" fill="#185FA5">表 A</text>

        <line x1="164" y1="72" x2="186" y2="72" stroke="#8c8c8c" stroke-width="1" marker-end="url(#ha-arr2)" />

        <rect x="190" y="46" width="130" height="52" rx="8" fill="#EAF3DE" stroke="#639922" stroke-width="0.5" />
        <text x="255" y="66" text-anchor="middle" font-size="12.5" font-weight="500" fill="#173404">② 规则命中</text>
        <text x="255" y="82" text-anchor="middle" font-size="10.5" fill="#3B6D11">按什么算</text>
        <text x="255" y="94" text-anchor="middle" font-size="9.5" fill="#3B6D11">表 B</text>

        <line x1="324" y1="72" x2="346" y2="72" stroke="#8c8c8c" stroke-width="1" marker-end="url(#ha-arr2)" />

        <rect x="350" y="46" width="130" height="52" rx="8" fill="#FAEEDA" stroke="#BA7517" stroke-width="0.5" />
        <text x="415" y="66" text-anchor="middle" font-size="12.5" font-weight="500" fill="#412402">③ 计算还原</text>
        <text x="415" y="82" text-anchor="middle" font-size="10.5" fill="#854F0B">逐步算一遍</text>
        <text x="415" y="94" text-anchor="middle" font-size="9.5" fill="#854F0B">代入求值</text>

        <line x1="484" y1="72" x2="506" y2="72" stroke="#8c8c8c" stroke-width="1" marker-end="url(#ha-arr2)" />

        <rect x="510" y="46" width="140" height="52" rx="8" fill="#FBEAF0" stroke="#D4537E" stroke-width="0.5" />
        <text x="580" y="66" text-anchor="middle" font-size="12.5" font-weight="500" fill="#4B1528">④ 结论判定</text>
        <text x="580" y="82" text-anchor="middle" font-size="10.5" fill="#993556">和工资条对得上吗</text>
        <text x="580" y="94" text-anchor="middle" font-size="9.5" fill="#993556">一致 / 发现偏差</text>
      </svg>
      <p class="arch-cap">图注：四步依次取数，前三步是还原，第四步是判定。任何一步取不到数据，就不进链路（转人工）。</p>

      <h3 class="fact-h">一个场景走到底：客次提成 15 块</h3>
      <table class="data-table">
        <thead>
          <tr><th style="width: 60px;">步</th><th style="width: 170px;">做什么</th><th>这一单的实际内容</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>①</strong></td>
            <td>取业务事实</td>
            <td>3 号这天本人到店服务 <strong>1 次</strong>（订单实付已确认），无取消</td>
          </tr>
          <tr>
            <td><strong>②</strong></td>
            <td>取规则命中</td>
            <td>客次提成单价 <strong>15 元/次</strong>（按本人城市门店命中）；规则为「实付订单计客次」</td>
          </tr>
          <tr>
            <td><strong>③</strong></td>
            <td>计算还原</td>
            <td>1 次 × 15 元 = <strong>15 元</strong></td>
          </tr>
          <tr>
            <td><strong>④</strong></td>
            <td>结论判定</td>
            <td>工资条上这笔就是 15 元，<strong>一致</strong> → 答复「算得对，依据是…」</td>
          </tr>
        </tbody>
      </table>
      <DocScreens mode="phone" large :images="[
        { src: imgVerify, label: '求证答复：四步还原 + 与工资条比对，一步一句' }
      ]" />
    </div>

    <div id="ha-634b" class="section">
      <div class="section-header">
        <h3>6.3.4.1 求证链的边界</h3>
        <DocCopyButton section-id="ha-634b" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 200px;">边界</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>只还原已发放的结论</strong></td><td>工资条已列的数才能还原；未结算的走预估（6.3.1.1），不进求证链</td></tr>
          <tr><td><strong>不在 L1 的项不进链路</strong></td><td>L2 只报结论、L3 只给三数 —— 对它们做「还原」等于越层</td></tr>
          <tr><td><strong>公式展开范围</strong></td><td>按 6.3.3.1 的开放度档位；简化公式档不展开内部权重</td></tr>
          <tr><td><strong>算不平就转人工</strong></td><td>四步走完对不上工资条 → 说明可能有问题，转争议升级（6.3.5 / 6.9）</td></tr>
          <tr><td><strong>全程只读</strong></td><td>求证不改任何数据；发现偏差也不自动修正，只出结论</td></tr>
          <tr><td><strong>域外不进链路</strong></td><td>非薪酬问题在 6.2 已被分流，不进求证链</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>求证链是一次性的还是可追的：</strong>每次答复都留痕（问了什么项、取了哪些数、算得什么结论），
        员工之后提交工单时，这段痕迹随单带过去（6.9）—— 不让员工到人事那边重新讲一遍。
      </div>
    </div>

    <div id="ha-635" class="section">
      <div class="section-header">
        <h4>6.3.5 不服怎么办：员工侧走位</h4>
        <DocCopyButton section-id="ha-635" />
      </div>
      <p class="doc-p">
        求证完仍然不服，进入争议流程。<strong>员工侧只有三步</strong>：先说清不服什么、再给出依据、然后等结果。
        闸门判定与成单在 6.9（那是规则章），这里只讲员工看到什么。
      </p>

      <h3 class="fact-h">第一步：不服归因（三型）</h3>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">型</th><th style="width: 190px;">员工在说什么</th><th>怎么接</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>误解型</strong></td>
            <td>「原来是这样，我以为…」</td>
            <td>已经解释清楚 → 就地结束，不产生工单</td>
          </tr>
          <tr>
            <td><strong>数据疑问型</strong></td>
            <td>「这个数不对，我明明做了更多」</td>
            <td>进入下一步取证（问位置、问数字、问依据）</td>
          </tr>
          <tr>
            <td><strong>规则不认型</strong></td>
            <td>「这个规则本身不合理」</td>
            <td>不辩论规则 → 说明规则是什么、由谁定 → 转人事（不是争议复核，是意见反馈）</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么要先归因：</strong>三型的处理路径完全不同。
        拿「规则不认」去走求证复核，会白跑一遍；拿「数据疑问」当意见反馈，就没有人真正去查那个数。
      </div>

      <h3 class="fact-h">第二步：取证三问</h3>
      <p class="doc-p">
        不接受「反正就是不对」。三问把模糊的不满落成可核查的东西 —— <strong>问位置、问数字、问依据</strong>。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgQ1, label: '① 问位置：质疑哪一项、哪个时间段' },
        { src: imgQ2, label: '② 问数字：你认为应该是多少' }
      ]" />
      <DocScreens mode="phone" large :images="[
        { src: imgQ3, label: '③ 问依据：为什么这么认为，有记录传截图' },
        { src: imgShot, label: '上传截图：作为带图标的用户消息发出' }
      ]" />

      <h3 class="fact-h">第三步：拿结果</h3>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">复核结果</th><th>员工看到什么</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>维持原结论</strong></td><td>说明复核过程与「偏差：无」→ 员工可接受，或走次月新工单；也可转人事</td></tr>
          <tr><td><strong>发现偏差</strong></td><td>说明偏差金额与原因 → Agent 提议生成工单 → 员工确认后提交（扣 1 次额度）</td></tr>
        </tbody>
      </table>
      <DocScreens mode="phone" large :images="[
        { src: imgRecheck, label: '复核发现偏差：客次提成应为 587.5 元（少算 12.5 元）' },
        { src: imgOffer, label: '判定成单：建议生成工单，说明本月剩余次数' }
      ]" />
      <DocScreens mode="phone" large :images="[
        { src: imgConfirm, label: '成单确认：争议项 / 主张 / 复核情况 / 随单提交 / 本月可提交' },
        { src: imgDone, label: '提交完成：工单进入人事队列，可查进展' }
      ]" />
      <div class="note">
        <strong>注意：员工全程没有「提交工单」按钮。</strong>工单是 Agent 复核后发现偏差、判定成立才产生的 ——
        员工只做「确认」或「暂不提交」。没有这个顺序，工单就退化成「不满意就投诉」。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'
import DocScreens from '../../../docs/components/DocScreens.vue'
import imgEstimate from '../../../docs/assets/pages/sa-25-estimate.png'
import imgEstimateGap from '../../../docs/assets/pages/sa-26-estimate-gap.png'
import imgVerify from '../../../docs/assets/pages/sa-10-piecework-verify.png'
import imgQ1 from '../../../docs/assets/pages/sa-12-evidence-q1.png'
import imgQ2 from '../../../docs/assets/pages/sa-13-evidence-q2.png'
import imgQ3 from '../../../docs/assets/pages/sa-14-evidence-q3.png'
import imgShot from '../../../docs/assets/pages/sa-15-evidence-shot.png'
import imgRecheck from '../../../docs/assets/pages/sa-16-recheck-deviate.png'
import imgOffer from '../../../docs/assets/pages/sa-17-ticket-offer.png'
import imgConfirm from '../../../docs/assets/pages/sa-18-ticket-confirm.png'
import imgDone from '../../../docs/assets/pages/sa-19-ticket-done.png'

const tocItems = [
  { id: 'ha-63', label: '6.3 薪酬：查与证' },
  { id: 'ha-63-map', label: '薪酬域深度链路图', indent: true },
  { id: 'ha-631', label: '6.3.1 能查什么' },
  { id: 'ha-631b', label: '算薪前预估', indent: true },
  { id: 'ha-631c', label: '支撑侧数据源', indent: true },
  { id: 'ha-631d', label: '业务事实与标准值', indent: true },
  { id: 'ha-631e', label: '岗位底账与非全口径', indent: true },
  { id: 'ha-632', label: '6.3.2 不能说什么' },
  { id: 'ha-632b', label: '岗位差异裁剪', indent: true },
  { id: 'ha-633', label: '6.3.3 答到多深' },
  { id: 'ha-633a', label: '6.3.3.1 归层判据', indent: true },
  { id: 'ha-633a2', label: '6.3.3.2 三岗位归类', indent: true },
  { id: 'ha-633b', label: '6.3.3.3 公式开放度', indent: true },
  { id: 'ha-633c', label: '6.3.3.4 C-1 逐项 76 项', indent: true },
  { id: 'ha-633d', label: '6.3.3.5 层外追问兜底', indent: true },
  { id: 'ha-634', label: '6.3.4 怎么证明' },
  { id: 'ha-634b', label: '求证链边界', indent: true },
  { id: 'ha-635', label: '6.3.5 不服怎么办' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '六、功能详细说明' },
  { label: '6.3 薪酬：查与证' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
</style>

<style scoped>
.doc-svg { width: 100%; height: auto; display: block; margin: 8px 0 4px; }
.arch-cap { font-size: 12px; color: #6a6a75; margin: 4px 0 8px; line-height: 1.6; }
.fact-h { font-size: 14px; font-weight: 600; color: #2c2c2a; margin: 22px 0 8px; }

/* 层级徽标 */
.lv { display: inline-block; font-size: 11px; font-weight: 600; border-radius: 999px; padding: 1px 8px; white-space: nowrap; }
.lv1 { color: #3b6d11; background: hsl(90 45% 90%); }
.lv2 { color: #185fa5; background: hsl(210 65% 92%); }
.lv3 { color: #854f0b; background: hsl(38 70% 90%); }
.lv4 { color: #993c1d; background: hsl(18 60% 91%); }

/* 层级徽标 */
.lv { display: inline-block; font-size: 11px; font-weight: 600; border-radius: 999px; padding: 1px 8px; white-space: nowrap; }
.lv1 { color: #3b6d11; background: hsl(90 45% 90%); }
.lv2 { color: #185fa5; background: hsl(210 65% 92%); }
.lv3 { color: #854f0b; background: hsl(38 70% 90%); }
.lv4 { color: #993c1d; background: hsl(18 60% 91%); }

/* C-1 逐项公式开放度清单 */
.lg { display: inline-block; font-size: 11px; font-weight: 600; border-radius: 999px; padding: 1px 9px; }
.lg-a { color: #185fa5; background: hsl(210 65% 92%); }
.lg-b { color: #3b6d11; background: hsl(90 45% 90%); }
.fml-table { font-size: 12.5px; }
.fml-table th { font-size: 12px; }
.fml-table td { padding: 6px 10px; line-height: 1.5; }
.fml-table tr.grp td {
  background: #f4f2ec; font-size: 11.5px; font-weight: 700; color: #5f5e5a;
  letter-spacing: 0.02em; padding: 5px 10px;
}
</style>
