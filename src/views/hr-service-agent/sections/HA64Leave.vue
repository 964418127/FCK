<!-- 人事服务 Agent2 · 6.4 请假 -->
<template>
  <DocShell
    :toc-items="tocItems"
    title="6.4 请假"
    subtitle="唯一能自动就不找人事的一类：先看余额，标准内直接过，超出转审核"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-64" class="section">
      <div class="section-header">
        <h2>请假</h2>
        <DocCopyButton section-id="ha-64" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>移动端 → 人事 → 人事服务 → 说「我想请假」</div>
      <p class="doc-p">
        请假是五类里唯一<strong>「能自动就不找人事」</strong>的一类。进入分支先展示本人剩余假期，
        让员工自己判断这次要不要人审 —— <strong>当天有名额、且在月标准内 → 直接过；没有名额或超出标准 → 转人事审核</strong>。
        拆三节，链路总图先行，后两节定「能答什么、假期类型与标准」与「一次请假的完整走位」。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">节</th><th>回答什么问题</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>深度链路总图</strong></td><td>一条请假诉求怎么被处理、四个数据来源、人事出口在哪</td></tr>
          <tr><td><strong>6.4.1</strong></td><td>能答什么、不能答什么，判定依据从哪来</td></tr>
          <tr><td><strong>6.4.2</strong></td><td>假期类型与年标准，非全为什么没有请假</td></tr>
          <tr><td><strong>6.4.3</strong></td><td>一次请假的完整走位（四步）</td></tr>
          <tr><td><strong>6.4.4</strong></td><td>超出标准时对无法履约（生病 / 受伤 / 不可抗力）的识别与证据引导，自动通过审核的开关功能</td></tr>
        </tbody>
      </table>
      <DocScreens mode="phone" large :images="[
        { src: imgQuota, label: '进入请假：展示班次假 / 临时假 / 特殊情况请假与审核界线' }
      ]" />
      <div class="note">
        <strong>先看图再看规则：</strong>下面的深度链路总图与 6.3 薪酬域同款画法 —— 行为侧讲诉求怎么被处理，
        支撑侧讲数据来源，末尾一条人事出口。看完全章再回看这张图，每一步都能对上正文的小节。
      </div>
      <svg viewBox="0 0 680 520" class="doc-svg" role="img" aria-label="请假域深度链路：行为侧（员工诉求、余额与名额判定、需审核时无法履约识别层：命中则引导证据核验通过自动通过、识别不了走原途径）与支撑侧（假期余额=额度方案与扣减流水、当天名额=排班排假系统查询结论、月标准=假勤政策规则枚举、归属关系=员工与人事经理的归属数据）上下对齐；末尾人事出口：事务单带事由与快照递归属人事经理，审核在假勤系统">
        <title>请假域深度链路：行为侧、支撑侧与人事出口</title>
        <defs>
          <marker id="haLvArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#888780" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
        </defs>

        <text x="30" y="20" font-size="12" font-weight="600" fill="#0C447C">行为侧：一条请假诉求怎么被处理</text>
        <rect x="30" y="32" width="130" height="64" rx="10" fill="#F1EFE8" stroke="#888780" stroke-width="0.5"/>
        <text x="95" y="56" text-anchor="middle" font-size="13" font-weight="500" fill="#2C2C2A">员工诉求</text>
        <text x="95" y="72" text-anchor="middle" font-size="10.5" fill="#888780">「12 月 3 日想请一天班次假」</text>
        <text x="95" y="86" text-anchor="middle" font-size="10.5" fill="#888780">「我想请假」</text>

        <line x1="162" y1="64" x2="180" y2="64" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haLvArr)"/>

        <rect x="186" y="32" width="196" height="64" rx="10" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/>
        <text x="284" y="52" text-anchor="middle" font-size="13" font-weight="500" fill="#0C447C">① 展示余额 · 查当天名额</text>
        <text x="284" y="68" text-anchor="middle" font-size="10.5" fill="#185FA5">三类假期余额 + 当天名额余量</text>
        <text x="284" y="82" text-anchor="middle" font-size="10.5" fill="#185FA5">员工自己判断要不要人审</text>

        <line x1="384" y1="64" x2="402" y2="64" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haLvArr)"/>

        <rect x="408" y="32" width="242" height="64" rx="10" fill="#EAF3DE" stroke="#3B6D11" stroke-width="0.5"/>
        <text x="529" y="52" text-anchor="middle" font-size="13" font-weight="500" fill="#27500A">② 判定：标准内 / 需审核</text>
        <text x="529" y="68" text-anchor="middle" font-size="10.5" fill="#3B6D11">有名额且在月标准内 → 假勤入口自助提交</text>
        <text x="529" y="82" text-anchor="middle" font-size="10.5" fill="#3B6D11">无名额或超出标准 → 进入识别层（6.4.4）</text>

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

        <line x1="529" y1="260" x2="529" y2="100" stroke="#888780" stroke-width="1" fill="none" stroke-dasharray="4 3" marker-end="url(#haLvArr)"/>
        <text x="542" y="118" font-size="10.5" fill="#888780">判定与作答只能来自这里 ↑</text>

        <line x1="340" y1="260" x2="340" y2="282" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haLvArr)"/>
        <text x="356" y="274" font-size="10.5" fill="#888780">需审核（无名额 / 超出标准）</text>

        <rect x="30" y="288" width="620" height="118" rx="14" fill="#FAEEDA" stroke="#854F0B" stroke-width="1" stroke-dasharray="7 4"/>
        <text x="48" y="310" font-size="12" font-weight="600" fill="#633806">识别层 · 无法履约识别（6.4.4 · 开关功能，默认关闭 —— 关闭时此层整体不存在，直接走下方原途径）</text>

        <rect x="48" y="322" width="168" height="70" rx="9" fill="#FFFFFF" stroke="#854F0B" stroke-width="0.5"/>
        <text x="132" y="342" text-anchor="middle" font-size="11.5" font-weight="500" fill="#633806">识别：无法履约？</text>
        <text x="132" y="358" text-anchor="middle" font-size="10" fill="#854F0B">生病 / 受伤 / 不可抗力</text>
        <text x="132" y="372" text-anchor="middle" font-size="10" fill="#A32D2D">判断不了 → 不进这层</text>

        <line x1="216" y1="357" x2="234" y2="357" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haLvArr)"/>

        <rect x="236" y="322" width="168" height="70" rx="9" fill="#FFFFFF" stroke="#854F0B" stroke-width="0.5"/>
        <text x="320" y="342" text-anchor="middle" font-size="11.5" font-weight="500" fill="#633806">按类型引导证据</text>
        <text x="320" y="358" text-anchor="middle" font-size="10" fill="#854F0B">生病受伤→医院证明</text>
        <text x="320" y="372" text-anchor="middle" font-size="10" fill="#854F0B">不可抗力→事件凭证</text>

        <line x1="404" y1="357" x2="422" y2="357" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haLvArr)"/>

        <rect x="424" y="322" width="208" height="70" rx="9" fill="#EAF3DE" stroke="#3B6D11" stroke-width="0.5"/>
        <text x="528" y="342" text-anchor="middle" font-size="11.5" font-weight="500" fill="#27500A">形式核验通过 → 自动通过</text>
        <text x="528" y="358" text-anchor="middle" font-size="10" fill="#3B6D11">要素可辨即可 · 不核真伪</text>
        <text x="528" y="372" text-anchor="middle" font-size="10" fill="#3B6D11">同步假勤落记录 · 不占人事审核</text>

        <text x="240" y="398" font-size="10.5" fill="#A32D2D">员工说没有证据 / 核验不过 → 回原途径转人事（引导一次，不追问第二遍）</text>

        <line x1="340" y1="406" x2="340" y2="424" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haLvArr)"/>
        <text x="356" y="420" font-size="10.5" fill="#888780">未命中 / 无证据 / 开关关闭</text>

        <rect x="150" y="430" width="380" height="52" rx="10" fill="#FCEBEB" stroke="#A32D2D" stroke-width="0.5"/>
        <text x="340" y="450" text-anchor="middle" font-size="12" font-weight="500" fill="#7A1F1F">事务单：以「请假」事由找到归属人事经理</text>
        <text x="340" y="466" text-anchor="middle" font-size="10" fill="#A32D2D">带假期类型 / 日期 / 事由 / 余额与名额快照 · 审核在假勤系统 · Agent 不代审</text>

        <rect x="150" y="494" width="380" height="12" rx="6" fill="#F1EFE8" stroke="none"/>
      </svg>
      <p class="arch-cap">
        与薪酬域的分工差异：薪酬的「人事出口」前有一段争议升级链路（归因 → 复核闸门 → 判定成单），
        因为钱算错了要查证；请假只有一层识别（6.4.4）—— 事实清楚、证据可核的无法履约就地自动通过，
        其余全部走原途径。识别层是开关功能，默认关闭；关闭时整层不存在，链路退回「判定 → 事务单」两段。
      </p>
    </div>

    <div id="ha-64-what" class="section">
      <div class="section-header">
        <h4>6.4.1 能答什么、不能答什么</h4>
        <DocCopyButton section-id="ha-64-what" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">维度</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>能答</strong></td>
            <td>本人各类假期的<strong>余额与已用情况</strong>；本次<strong>属不属于需要审核的情况</strong>；要走哪条路（假勤体系自助 / 转归属人事经理）</td>
          </tr>
          <tr>
            <td><strong>不能答</strong></td>
            <td>不判断「这次能不能批」、不承诺审批时长与结果、不解释假勤制度的制定依据（为什么班次假只有 4 天）</td>
          </tr>
          <tr>
            <td><strong>转人事条件</strong></td>
            <td>当天无名额、或本次申请超出月标准 → 转审核</td>
          </tr>
          <tr>
            <td><strong>判定依据从哪来</strong></td>
            <td>三个数都有出处：<strong>当天名额</strong> = 排班排假系统的结论（提供查询功能供读取，按日期 × 门店）；
                <strong>月标准</strong> = 业务定义的系统枚举规则值（如班次假 4 天/月，来源假勤政策）；
                <strong>余额</strong> = 假勤额度方案与扣减流水。Agent 只读结论，不自己算</td>
          </tr>
          <tr>
            <td><strong>与假勤系统的关系</strong></td>
            <td>审核动作（标准内自助提交与超出标准的人审）都在<strong>假勤体系</strong>完成；
                本产品以「请假」事由建沟通通道，帮员工把事由快速递到归属人事经理 —— 不新建第二套请假审批流，不代审</td>
          </tr>
          <tr>
            <td><strong>转给谁</strong></td>
            <td>按<strong>归属关系数据</strong>（哪个员工归哪个人事经理管，业务数据结果）找对人事经理，
                话术与单据不出现「片区」这类无数据支撑的组织词</td>
          </tr>
        </tbody>
      </table>
      <div class="answer-tpl">
        <span class="at-label">话术骨架</span>
        「你的班次假本月剩 <b>N</b> 天。12-03 这天本门店休假名额已满，属需要审核的情况 —— 我帮你把事由转给管你的人事经理，接单后会在这条通道里跟你确认。」
      </div>
    </div>

    <div id="ha-64-rule" class="section">
      <div class="section-header">
        <h4>6.4.2 假期类型与年标准</h4>
        <DocCopyButton section-id="ha-64-rule" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 140px;">假期类型</th><th style="width: 200px;">年标准</th><th>适用岗位</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>班次假</strong></td>
            <td>4 天 / 月（按班次计）</td>
            <td>全职推拿师、全职客户经理</td>
          </tr>
          <tr>
            <td><strong>临时假</strong></td>
            <td>按小时申请</td>
            <td>全职推拿师、全职客户经理</td>
          </tr>
          <tr>
            <td><strong>特殊情况请假</strong></td>
            <td>按需提交，一律走审核</td>
            <td>全职推拿师、全职客户经理</td>
          </tr>
          <tr>
            <td><strong>无请假概念</strong></td>
            <td>——</td>
            <td><strong>非全推拿师</strong>：报备取消排班，走调班顶班（6.5）</td>
          </tr>
          <tr>
            <td><strong>同非全</strong></td>
            <td>——</td>
            <td><strong>非全客户经理</strong>：同非全规则</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>非全为什么没有请假：</strong>非全是按班次签约、按班次结算的，不来就是取消这一次的班，
        不存在「带薪休假」这个概念。所以非全的诉求走<strong>调班顶班</strong>，措辞也不用「请假」。
      </div>
    </div>

    <div id="ha-64-switch" class="section">
      <div class="section-header">
        <h4>6.4.4 无法履约识别与自动通过（开关功能）</h4>
        <DocCopyButton section-id="ha-64-switch" />
      </div>
      <p class="doc-p">
        定位：<strong>减少人事经理必须处理的情况</strong> —— 事实清楚、证据可核的无法履约，就地自动通过；判断不了的照旧走人。
      </p>
      <svg viewBox="0 0 680 330" class="doc-svg" role="img" aria-label="无法履约识别层结构：需审核进入后，第一关识别（生病/受伤/不可抗力三类，判断不了即出层走原途径）；命中后按类型引导证据一次（生病受伤对应医院证明，不可抗力对应事件凭证，没有即出层）；第二关形式核验（要素可辨即可，不核真伪）；通过则自动通过本次审核并同步假勤落记录。整层受功能开关控制，默认关闭，关闭时整层不存在">
        <title>无法履约识别层：两关一开关</title>
        <defs>
          <marker id="haLvSw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#888780" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
        </defs>

        <rect x="30" y="34" width="120" height="52" rx="9" fill="#F1EFE8" stroke="#888780" stroke-width="0.5"/>
        <text x="90" y="56" text-anchor="middle" font-size="12" font-weight="500" fill="#2C2C2A">需审核进入</text>
        <text x="90" y="72" text-anchor="middle" font-size="10" fill="#888780">无名额 / 超标准</text>

        <line x1="152" y1="60" x2="170" y2="60" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haLvSw)"/>

        <rect x="172" y="34" width="168" height="76" rx="9" fill="#FAEEDA" stroke="#854F0B" stroke-width="0.5"/>
        <text x="256" y="54" text-anchor="middle" font-size="12" font-weight="500" fill="#633806">第一关 · 识别</text>
        <text x="256" y="70" text-anchor="middle" font-size="10" fill="#854F0B">生病 / 受伤 / 不可抗力</text>
        <text x="256" y="84" text-anchor="middle" font-size="10" fill="#854F0B">三选一命中才继续</text>
        <text x="256" y="99" text-anchor="middle" font-size="10" fill="#A32D2D">判断不了 → 出层走原途径</text>

        <line x1="340" y1="60" x2="358" y2="60" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haLvSw)"/>
        <text x="349" y="52" text-anchor="middle" font-size="10" fill="#3B6D11">命中</text>

        <rect x="360" y="34" width="180" height="76" rx="9" fill="#FAEEDA" stroke="#854F0B" stroke-width="0.5"/>
        <text x="450" y="54" text-anchor="middle" font-size="12" font-weight="500" fill="#633806">按类型引导证据</text>
        <text x="450" y="70" text-anchor="middle" font-size="10" fill="#854F0B">生病受伤 → 医院证明</text>
        <text x="450" y="84" text-anchor="middle" font-size="10" fill="#854F0B">不可抗力 → 事件凭证</text>
        <text x="450" y="99" text-anchor="middle" font-size="10" fill="#A32D2D">引导一次 · 说没有即出层</text>

        <line x1="542" y1="60" x2="560" y2="60" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haLvSw)"/>
        <text x="551" y="52" text-anchor="middle" font-size="10" fill="#3B6D11">有证据</text>

        <rect x="562" y="34" width="88" height="76" rx="9" fill="#EAF3DE" stroke="#3B6D11" stroke-width="0.5"/>
        <text x="606" y="54" text-anchor="middle" font-size="12" font-weight="500" fill="#27500A">第二关</text>
        <text x="606" y="70" text-anchor="middle" font-size="10" fill="#3B6D11">形式核验</text>
        <text x="606" y="84" text-anchor="middle" font-size="10" fill="#3B6D11">要素可辨即可</text>
        <text x="606" y="99" text-anchor="middle" font-size="10" fill="#A32D2D">不核真伪</text>

        <line x1="606" y1="112" x2="606" y2="134" stroke="#888780" stroke-width="1" fill="none" marker-end="url(#haLvSw)"/>
        <text x="618" y="128" font-size="10" fill="#3B6D11">通过</text>

        <rect x="470" y="138" width="180" height="52" rx="9" fill="#EAF3DE" stroke="#3B6D11" stroke-width="0.5"/>
        <text x="560" y="158" text-anchor="middle" font-size="12" font-weight="500" fill="#27500A">自动通过本次审核</text>
        <text x="560" y="174" text-anchor="middle" font-size="10" fill="#3B6D11">同步假勤落记录 · 不占人事审核</text>

        <line x1="256" y1="112" x2="256" y2="196" stroke="#888780" stroke-width="1" fill="none" stroke-dasharray="4 3" />
        <line x1="450" y1="112" x2="450" y2="150" stroke="#888780" stroke-width="1" fill="none" stroke-dasharray="4 3" />
        <line x1="450" y1="150" x2="340" y2="196" stroke="#888780" stroke-width="1" fill="none" stroke-dasharray="4 3" />

        <rect x="200" y="200" width="280" height="52" rx="9" fill="#FCEBEB" stroke="#A32D2D" stroke-width="0.5"/>
        <text x="340" y="220" text-anchor="middle" font-size="12" font-weight="500" fill="#7A1F1F">任一关不过 → 原途径转人事</text>
        <text x="340" y="236" text-anchor="middle" font-size="10" fill="#A32D2D">信息照常递归属人事经理 · 行为与没有这层一致</text>

        <rect x="30" y="270" width="620" height="40" rx="9" fill="#FFFFFF" stroke="#888780" stroke-width="0.8" stroke-dasharray="5 3"/>
        <text x="340" y="287" text-anchor="middle" font-size="11" font-weight="500" fill="#5F5E5A">开关：整层为一个功能开关，默认关闭 —— 关闭时两关都不存在，一切按原途径</text>
        <text x="340" y="303" text-anchor="middle" font-size="10" fill="#888780">开启条件：识别类型明确 + 证据形式可核验 + 结果可落记录（业务授权后开）</text>
      </svg>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">只留三条核心规则</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>有把握才处理</strong></td>
            <td>识别命中最细到三选一（生病 / 受伤 / 不可抗力）；判断不了的不进这层，不兜底</td>
          </tr>
          <tr>
            <td><strong>核验只看形式</strong></td>
            <td>要素可辨即可（医院与日期诊断 / 事件与日期）；真伪属人事后续抽查，不在 Agent 能力内</td>
          </tr>
          <tr>
            <td><strong>自动通过 = 执行业务授权的既定规则</strong></td>
            <td>不是 Agent 裁量「能不能批」——判据（类型命中 + 证据合格）全部来自业务规则，与 6.4.1「不判断能不能批」以开关状态区分，不冲突</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div id="ha-64-flow" class="section">
      <div class="section-header">
        <h4>6.4.3 一次请假的完整走位</h4>
        <DocCopyButton section-id="ha-64-flow" />
      </div>
      <DocScreens mode="phone" large :images="[
        { src: imgReview, label: '当天无名额：说明属审核情况，转归属人事经理' },
        { src: imgTicket, label: '转给人事：带上事由与名额情况，接单后开沟通' }
      ]" />
      <table class="data-table">
        <thead>
          <tr><th style="width: 60px;">步</th><th style="width: 150px;">员工说</th><th>Agent 做什么</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>①</strong></td><td>「我想请假」</td><td>展示三类假期余额与审核界线，问「请哪天、请哪种」</td></tr>
          <tr><td><strong>②</strong></td><td>「12 月 3 日请一天班次假」</td><td>查当天名额（排班排假查询结论）与本人员余额（假勤额度流水）→ 对照月标准（规则枚举值）判定属标准内 / 需审核</td></tr>
          <tr><td><strong>③</strong></td><td>——</td><td>标准内：告知「这天有名额，你还有 N 天，直接提交即可」+ 给假勤入口<br />需审核：说明原因 + 提议转人事</td></tr>
          <tr><td><strong>④</strong></td><td>「转给人事」</td><td>建事务单：带假期类型 / 日期 / 事由 / 余额与名额快照，按归属关系递到管他的人事经理；<strong>审核在假勤系统完成，Agent 不代审、不承诺时长与结果</strong></td></tr>
        </tbody>
      </table>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'
import DocScreens from '../../../docs/components/DocScreens.vue'
import imgQuota from '../../../docs/assets/pages/sa-40-leave-quota.png'
import imgReview from '../../../docs/assets/pages/sa-41-leave-review.png'
import imgTicket from '../../../docs/assets/pages/sa-42-leave-ticket.png'

const tocItems = [
  { id: 'ha-64', label: '6.4 请假' },
  { id: 'ha-64-what', label: '6.4.1 能答与不能答' },
  { id: 'ha-64-rule', label: '6.4.2 假期类型与标准' },
  { id: 'ha-64-flow', label: '6.4.3 完整走位' },
  { id: 'ha-64-switch', label: '6.4.4 无法履约识别（开关）' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '六、功能详细说明' },
  { label: '6.4 请假' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
</style>

<style scoped>
.answer-tpl { margin: 10px 0 4px; padding: 10px 12px; background: #fdf7f9; border-left: 3px solid #f0d5dc; border-radius: 4px; font-size: 12.5px; line-height: 1.7; color: #5f5e5a; }
.at-label { display: inline-block; font-size: 11px; font-weight: 600; color: #a40035; margin-right: 6px; }
.answer-tpl b { color: #a40035; font-weight: 500; }
</style>
