<!-- 人事服务 Agent2 · 6.9 争议升级与工单 -->
<template>
  <DocShell
    :toc-items="tocItems"
    title="6.9 争议升级与工单"
    subtitle="只薪酬有：归因 → 取证 → 复核闸门 → 成单 → 预核查与优先级 → 人事处理"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-69" class="section">
      <div class="section-header">
        <h2>争议升级与工单</h2>
        <DocCopyButton section-id="ha-69" />
      </div>
      <p class="doc-p">
        争议升级<strong>只对薪酬开放</strong>。其余四类没有「可计算的结论」，谈不上复核 —— 请假能不能批、
        调班能不能成，本来就不存在「算错了」这件事。所以这一章只服务薪酬这一类。
      </p>
      <div class="note">
        <strong>员工侧走位见 6.3.5。</strong>本节讲规则：闸门怎么判、什么时候算成单、人事侧怎么处理。
      </div>
    </div>

    <div id="ha-691" class="section">
      <div class="section-header">
        <h4>6.9.1 升级总原则：闸门在 Agent 侧</h4>
        <DocCopyButton section-id="ha-691" />
      </div>
      <p class="doc-p">
        对答复不服的处理，<strong>员工全程不持有发起工单的 UI 入口</strong>。
        员工表达不服，进入的是 Agent 的争议复核流程；工单是 Agent 判定「复核无法消解」后
        <strong>建议生成</strong>、员工确认后才成立的。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 160px;">原则</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>入口归属</strong></td>
            <td>员工侧<strong>没有「提交工单」按钮</strong>；成单建议由 Agent 主动提出，员工确认后才成立。主动权、判定权都在 Agent 侧</td>
          </tr>
          <tr>
            <td><strong>额度扣减点</strong></td>
            <td>Agent 判定成单<strong>且员工确认</strong>才扣当月额度；复核对话本身不限次、不扣次</td>
          </tr>
          <tr>
            <td><strong>月度额度</strong></td>
            <td>默认 <strong>2 次</strong>，按「员工 × 自然月」计（不按薪酬项计 —— 会被拆成多次）；自然月重置。额度数字对员工可见</td>
          </tr>
          <tr>
            <td><strong>挂靠要求</strong></td>
            <td>工单必须<strong>挂在具体咨询记录上</strong>（哪次答复、哪个薪酬项），不接受凭空发起</td>
          </tr>
          <tr>
            <td><strong>与事务单的边界</strong></td>
            <td>事务单承接薪酬域外事项，不限次、不走本闸门、不占本额度；<strong>已发放工资的争议只走本工单</strong>，不借事务单绕开取证复核</td>
          </tr>
          <tr>
            <td><strong>IM 一致性</strong></td>
            <td>绕道 IM 找人事的，拦截口径与助手一致：回【人事服务】完成分流（6.8）</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么不能给「找人工」按钮：</strong>给了它，员工没聊几句、Agent 还没核查，就会因情绪直接奔人工 ——
        次数控制与预核查全部失效。什么程度可以给直接沟通的机会，由闸门规则决定，<strong>不由员工决定</strong>。
      </div>
    </div>

    <div id="ha-692" class="section">
      <div class="section-header">
        <h4>6.9.2 不服归因：三种不服，只有一种通往工单</h4>
        <DocCopyButton section-id="ha-692" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">型</th><th style="width: 230px;">判定依据</th><th>去向</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>误解型</strong></td>
            <td>员工承认「原来是这样」或不再追问该点</td>
            <td><strong>就地结束</strong>，不产生工单</td>
          </tr>
          <tr>
            <td><strong>数据疑问型</strong></td>
            <td>员工认为事实或计算有误（「我明明做了 5 单」）</td>
            <td>进入取证与复核 → 复核结果决定是否成单</td>
          </tr>
          <tr>
            <td><strong>规则不认型</strong></td>
            <td>员工认可事实与计算，但不认可规则本身</td>
            <td>不走复核（复核只会再算一遍同样的规则）→ 说明规则由谁定 → <strong>转意见反馈</strong></td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>归因是内部判定，不向员工宣告。</strong>员工不会听到「你属于数据疑问型」——
        他只会看到「那我帮你把这个数再核一遍」或「这个规则是薪酬侧定的，我帮你把意见转过去」。
      </div>
    </div>

    <div id="ha-693" class="section">
      <div class="section-header">
        <h4>6.9.3 质疑取证：不接受「反正就是不对」</h4>
        <DocCopyButton section-id="ha-693" />
      </div>
      <p class="doc-p">
        取证三问把模糊的不满落成可核查的东西。<strong>三问的顺序不能换</strong> ——
        先定位置，再定数字，最后才问依据。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 60px;">问</th><th style="width: 160px;">问什么</th><th style="width: 190px;">为什么这个顺序</th><th>不收会怎样</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>①</strong></td>
            <td>问位置：哪一项、哪个时间段</td>
            <td>没有位置，后面的数无从对起</td>
            <td>拿到一堆「工资不对」，无法定位</td>
          </tr>
          <tr>
            <td><strong>②</strong></td>
            <td>问数字：你认为应该是多少</td>
            <td>有对比才知道差多少</td>
            <td>只知道「少了」，复核没有靶子</td>
          </tr>
          <tr>
            <td><strong>③</strong></td>
            <td>问依据：为什么这么认为，有记录传截图</td>
            <td>员工的事实主张需要支撑</td>
            <td>人事拿到「他说少了」却没有材料</td>
          </tr>
        </tbody>
      </table>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">要求</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>描述必填</strong></td><td>第三问必须给出文字说明；<strong>截图为建议，不强制</strong></td></tr>
          <tr><td><strong>数据疑问型</strong></td><td>三问走完才能进复核</td></tr>
          <tr><td><strong>规则不认型</strong></td><td>不走三问 —— 规则争议不需要取证，需要的是把意见转对人</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么不强制截图：</strong>很多员工确实没有留记录（谁会截排班表）。
        强制截图会把真实争议挡在门外 —— 描述的权重高于截图，截图只是加分项。
      </div>
    </div>

    <div id="ha-694" class="section">
      <div class="section-header">
        <h4>6.9.4 复核闸门与成单判定</h4>
        <DocCopyButton section-id="ha-694" />
      </div>

      <svg viewBox="0 0 680 200" class="doc-svg" role="img" aria-label="复核闸门：取证完成 → 三条解锁条件 → 复核 → 成单或维持">
        <defs>
          <marker id="ha-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#8c8c8c" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </marker>
        </defs>

        <rect x="20" y="70" width="108" height="46" rx="8" fill="#F1EFE8" stroke="#B4B2A9" stroke-width="0.5" />
        <text x="74" y="90" text-anchor="middle" font-size="12" font-weight="500" fill="#2c2c2a">取证完成</text>
        <text x="74" y="105" text-anchor="middle" font-size="10" fill="#6a6a75">三问走完</text>

        <line x1="132" y1="93" x2="152" y2="93" stroke="#8c8c8c" stroke-width="1" marker-end="url(#ha-arr3)" />

        <rect x="156" y="48" width="164" height="90" rx="8" fill="#EEEDFE" stroke="#7F77DD" stroke-width="0.5" />
        <text x="238" y="68" text-anchor="middle" font-size="12" font-weight="500" fill="#26215C">闸门 · 三条解锁</text>
        <text x="170" y="86" font-size="10" fill="#534AB7">① 复核对话 ≥ 2 轮</text>
        <text x="170" y="101" font-size="10" fill="#534AB7">② 争议点明确</text>
        <text x="170" y="116" font-size="10" fill="#534AB7">③ 描述性说明已给出</text>
        <text x="170" y="131" font-size="9.5" fill="#7F77DD">三条同时满足才解锁</text>

        <line x1="324" y1="93" x2="344" y2="93" stroke="#8c8c8c" stroke-width="1" marker-end="url(#ha-arr3)" />

        <rect x="348" y="70" width="106" height="46" rx="8" fill="#FAEEDA" stroke="#BA7517" stroke-width="0.5" />
        <text x="401" y="90" text-anchor="middle" font-size="12" font-weight="500" fill="#412402">复核</text>
        <text x="401" y="105" text-anchor="middle" font-size="10" fill="#854F0B">重算一遍</text>

        <line x1="458" y1="80" x2="486" y2="54" stroke="#8c8c8c" stroke-width="1" marker-end="url(#ha-arr3)" />
        <line x1="458" y1="106" x2="486" y2="132" stroke="#8c8c8c" stroke-width="1" marker-end="url(#ha-arr3)" />

        <rect x="490" y="28" width="166" height="48" rx="8" fill="#FCEBEB" stroke="#E24B4A" stroke-width="0.5" />
        <text x="573" y="48" text-anchor="middle" font-size="12" font-weight="500" fill="#501313">发现偏差</text>
        <text x="573" y="63" text-anchor="middle" font-size="10" fill="#A32D2D">建议成单（扣 1 次）</text>

        <rect x="490" y="112" width="166" height="48" rx="8" fill="#EAF3DE" stroke="#639922" stroke-width="0.5" />
        <text x="573" y="132" text-anchor="middle" font-size="12" font-weight="500" fill="#173404">维持原结论</text>
        <text x="573" y="147" text-anchor="middle" font-size="10" fill="#3B6D11">不扣次，可次月再提</text>
      </svg>
      <p class="arch-cap">图注：三条解锁条件决定「能不能进复核」；复核结果才决定「成不成单」。两者不能混。</p>

      <h3 class="fact-h">工单携带哪些条目</h3>
      <p class="doc-p">
        员工确认成单后，工单带这六条进去 —— <strong>员工不需要到人事那边重新讲一遍</strong>：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">条目</th><th>内容</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>员工</strong></td><td>登录人（系统带入，不需要员工自报）</td></tr>
          <tr><td><strong>工资单编号</strong></td><td>被质疑的那张工资条</td></tr>
          <tr><td><strong>质疑项</strong></td><td>具体的收入项或扣缴项名称 + 期望值 vs 系统核算值</td></tr>
          <tr><td><strong>已查内容</strong></td><td>Agent 已给出的金额、依据与求证还原结果，供人事接手时对账</td></tr>
          <tr><td><strong>员工证据</strong></td><td>取证三问收到的描述性说明与截图，与已查内容并列</td></tr>
          <tr><td><strong>预核查报告</strong></td><td>Agent 按求证链重查一遍的复核结果（<strong>只复核不判定，判定权在人事</strong>）</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>边界：</strong>人工出口是<strong>查证的终点、人事排查的起点</strong> ——
        不把冲突原样挡回给员工，也不在 Agent 里承诺处理结果与时限。
        求证链「有出入」的情形天然携带差异明细，是所有转人工里<strong>信息最全</strong>的一类。
      </div>

      <h3 class="fact-h">工单携带哪些条目</h3>
      <p class="doc-p">
        员工确认成单后，工单带这六条进去 —— <strong>员工不需要到人事那边重新讲一遍</strong>：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">条目</th><th>内容</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>员工</strong></td><td>登录人（系统带入，不需要员工自报）</td></tr>
          <tr><td><strong>工资单编号</strong></td><td>被质疑的那张工资条</td></tr>
          <tr><td><strong>质疑项</strong></td><td>具体的收入项或扣缴项名称 + 期望值 vs 系统核算值</td></tr>
          <tr><td><strong>已查内容</strong></td><td>Agent 已给出的金额、依据与求证还原结果，供人事接手时对账</td></tr>
          <tr><td><strong>员工证据</strong></td><td>取证三问收到的描述性说明与截图，与已查内容并列</td></tr>
          <tr><td><strong>预核查报告</strong></td><td>Agent 按求证链重查一遍的复核结果（<strong>只复核不判定，判定权在人事</strong>）</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>边界：</strong>人工出口是<strong>查证的终点、人事排查的起点</strong> ——
        不把冲突原样挡回给员工，也不在 Agent 里承诺处理结果与时限。
        求证链「有出入」的情形天然携带差异明细，是所有转人工里<strong>信息最全</strong>的一类。
      </div>

      <h3 class="fact-h">三条解锁条件</h3>
      <table class="data-table">
        <thead>
          <tr><th style="width: 60px;">#</th><th style="width: 170px;">条件</th><th>判定口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td><strong>复核对话 ≥ 2 轮</strong></td>
            <td>Agent 已重新还原过计算 / 规则，且<strong>员工两次质疑的内容不重复</strong> —— 复读机式聊天不计数</td>
          </tr>
          <tr>
            <td>2</td>
            <td><strong>争议点明确</strong></td>
            <td>能指向<strong>具体薪酬项 + 具体不认可哪一步</strong>（「11 月客次提成 575 不对」算；「我就是觉得工资不对」不算）</td>
          </tr>
          <tr>
            <td>3</td>
            <td><strong>描述性说明已给出</strong></td>
            <td>取证三问走完：描述必填、截图建议提供</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>度的把握：</strong>2 轮起步；Agent 拿不准时<strong>宁可解锁也不硬挡</strong> ——
        工单有月度额度和预核查兜底，挡错了员工才是真问题。
      </div>

      <h3 class="fact-h">成单话术的员工侧表达</h3>
      <table class="data-table">
        <thead>
          <tr><th style="width: 230px;">不说</th><th>只说</th></tr>
        </thead>
        <tbody>
          <tr><td>「预核查报告会提交给人事」</td><td>「这个问题我无法帮你消解，建议为你生成薪酬工单」</td></tr>
          <tr><td>「优先级 P1」</td><td>（不提优先级 —— 人事侧内部机制）</td></tr>
          <tr><td>「你已用掉 1 次额度」</td><td>「提交后本月还剩 1 次」</td></tr>
        </tbody>
      </table>
    </div>

    <div id="ha-695" class="section">
      <div class="section-header">
        <h4>6.9.5 工单流转与人事处理</h4>
        <DocCopyButton section-id="ha-695" />
      </div>
      <p class="doc-p">
        工单成立后进入人事侧。预核查卡在人事之前，<strong>让人事收到的不是情绪，而是已经复核过一遍的争议包</strong>。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">环节</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Agent 预核查</strong></td>
            <td>按求证链四步（6.3.4）重新复核一遍，产出报告：业务事实重取 / 规则命中 / 计算还原 / 结论判定，
                与「员工主张 + 员工证据」并列。<strong>预核查不改变结论，只出报告</strong> ——
                维持原结论的照样流转，报告里如实写「复核偏差：无」</td>
          </tr>
          <tr>
            <td><strong>优先级评定</strong></td>
            <td>P1 = 复核发现真偏差 / 金额影响大；P2 = 需人事核实事实；P3 = 复核维持原结论。
                评定维度 = 金额影响 × 复核偏差 × 是否重复争议同一事项。<strong>优先级是人事侧内部机制，不进员工可见面</strong></td>
          </tr>
          <tr>
            <td><strong>人事移动端</strong></td>
            <td><strong>人事事务处理</strong>入口：五类场景统一队列，指标看板 + 搜索 + 筛选 + 日期范围；
                按大类主题分组（调班顶班 → 请假 → 离职 → 薪酬），薪酬组内按 P1–P3</td>
          </tr>
          <tr>
            <td><strong>接受咨询</strong></td>
            <td>待处理工单的动作是 <strong>「接受咨询并开始处理」</strong>，不用「接单」措辞。接受后转「处理中」、沟通通道开启</td>
          </tr>
          <tr>
            <td><strong>详情与聊天分离</strong></td>
            <td>工单详情<strong>不内嵌聊天输入框</strong>：只展示事项内容、处理依据与沟通概况（最后一条消息 + 条数），
                另给「进入沟通」入口。点进去是独立 IM 聊天页</td>
          </tr>
          <tr>
            <td><strong>聊天页规则</strong></td>
            <td>顶部常驻事由与员工信息，下方边界提示「本通道仅就这件事沟通」；工单关闭后转只读。<strong>通道 scoped，只聊本单</strong></td>
          </tr>
          <tr>
            <td><strong>关闭方式</strong></td>
            <td>人事可<strong>随时手动关闭</strong>；或点「标记处理完成」，从标记时刻起 <strong>24 小时自动关闭</strong></td>
          </tr>
          <tr>
            <td><strong>次月新工单</strong></td>
            <td>通道关闭后员工仍不服的，走<strong>次月新工单</strong>（受额度约束）。月度 2 次按「成单」计，不按通道内回复轮次计</td>
          </tr>
          <tr>
            <td><strong>结案后保留</strong></td>
            <td>工单结案起，对应咨询会话保留 30 分钟后自动结束（6.8.4）</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>额度耗尽的兜底：</strong>当月 2 次用完仍不服的，当月只能继续与助手求证、不能升级，次数自然月重置 ——
        <strong>不出现策略死路</strong>。群体性疑问走人事侧主动兜底：人事主动联系员工的通道始终开放（6.8）。
      </div>
      <DocScreens mode="phone" large :images="[
        { src: imgHrList, label: '人事事务处理：指标看板 + 搜索 + 按大类主题分组的队列' },
        { src: imgHrDetail, label: '工单详情：员工主张与证据 / 预核查报告 / 「接受咨询并开始处理」' }
      ]" />
      <DocScreens mode="phone" large :images="[
        { src: imgHrChat, label: '独立聊天页：事由边界条 + 双方消息 + 多轮输入' }
      ]" />
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'
import DocScreens from '../../../docs/components/DocScreens.vue'
import imgHrList from '../../../docs/assets/pages/sa-90-hr-list.png'
import imgHrDetail from '../../../docs/assets/pages/sa-93-hr-detail-pending.png'
import imgHrChat from '../../../docs/assets/pages/sa-95-hr-chat.png'

const tocItems = [
  { id: 'ha-69', label: '6.9 争议升级' },
  { id: 'ha-691', label: '6.9.1 升级总原则' },
  { id: 'ha-692', label: '6.9.2 不服归因' },
  { id: 'ha-693', label: '6.9.3 质疑取证' },
  { id: 'ha-694', label: '6.9.4 复核闸门与成单' },
  { id: 'ha-695', label: '6.9.5 工单流转与人事处理' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '六、功能详细说明' },
  { label: '6.9 争议升级与工单' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
</style>

<style scoped>
.doc-svg { width: 100%; height: auto; display: block; margin: 8px 0 4px; }
.arch-cap { font-size: 12px; color: #6a6a75; margin: 4px 0 8px; line-height: 1.6; }
.fact-h { font-size: 14px; font-weight: 600; color: #2c2c2a; margin: 22px 0 8px; }
</style>
