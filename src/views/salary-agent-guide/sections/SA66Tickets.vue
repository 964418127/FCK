<template>
  <DocShell
    :toc-items="tocItems"
    title="6.6 争议升级与薪酬工单"
    subtitle="员工不持有工单入口：闸门在 Agent 侧 —— 归因 → 取证 → 复核 → 判定成单 → 预核查 → 人事处理"
    version="v2.8"
    date="2026-11-30"
    :breadcrumbs="breadcrumbs"
  >
    <div id="sa-66-principle" class="section">
      <div class="section-header">
        <h2>升级总原则：闸门在 Agent 侧</h2>
        <DocCopyButton section-id="sa-66-principle" />
      </div>
      <p class="doc-p">
        对答复不服的处理，<strong>员工全程不持有发起工单的 UI 入口</strong>。员工表达不服后，进入的是
        Agent 的争议复核流程；工单是 Agent 判定「复核无法消解」后<strong>建议生成</strong>、员工确认后才成立的。
        这条原则的原因很直接：如果给员工一个「找人工」按钮，员工没聊几句、Agent 还没核查，就会因情绪直接奔人工 ——
        次数控制与预核查全部失效。什么程度可以给予直接与人事沟通的机会，由闸门规则（6.6.4）决定，不由员工决定。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">原则</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>入口归属</strong></td>
            <td>员工侧没有「提交工单」按钮；成单建议由 Agent 在对话中主动提出，员工确认后才成立。主动权、判定权都在 Agent 侧</td>
          </tr>
          <tr>
            <td><strong>额度扣减点</strong></td>
            <td>Agent 判定成单且员工确认才扣当月额度；复核对话本身不限次、不扣次</td>
          </tr>
          <tr>
            <td><strong>月度额度</strong></td>
            <td>默认每月 2 次，按员工 × 自然月计（按薪酬项计会被拆成多次，不采用）；自然月重置。额度数字对员工可见（员工需要管理预期，属员工自己的状态）</td>
          </tr>
          <tr>
            <td><strong>挂靠要求</strong></td>
            <td>工单必须挂在具体咨询记录上（哪次答复、哪个薪酬项），不接受凭空发起 —— 否则次数控制形同虚设</td>
          </tr>
          <tr>
            <td><strong>IM 一致性</strong></td>
            <td>员工绕道 IM 找人事的，拦截口径与助手一致：回到【人事服务】完成分流（6.5）—— 两条通道口径不一，员工会拿 IM 当后门</td>
          </tr>
          <tr>
            <td><strong>与事务单的边界</strong></td>
            <td>事务单（6.5）承接薪酬域外与围墙外事项，不限次、不走本闸门、不占本额度；已发放工资的争议只走本节工单，不借事务单绕开取证复核</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div id="sa-66-attribution" class="section">
      <div class="section-header">
        <h2>不服归因：先判定员工在不服什么</h2>
        <DocCopyButton section-id="sa-66-attribution" />
      </div>
      <p class="doc-p">
        员工表达不服后，Agent 先做归因 —— 三种不服，只有一种通往工单。归因是 Agent 的内部判定，
        员工侧不出现「数据疑问型 / 规则不认型」这类分类词汇（表达原则见 6.2），员工看到的始终是针对性的引导话术。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">归因</th><th>特征</th><th>Agent 动作</th><th style="width: 90px;">走向</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>误解型</strong></td>
            <td>没看懂计算过程或规则，不是不认</td>
            <td>换方式再解释：拆步骤、举例、换角度</td>
            <td>对话内消解</td>
          </tr>
          <tr>
            <td><strong>数据疑问型</strong></td>
            <td>员工主张的事实与系统事实对不上（「我那天明明打卡了」）</td>
            <td>摆出系统侧事实证据请员工核对，对上了即消解</td>
            <td>对话内消解</td>
          </tr>
          <tr>
            <td><strong>规则不认型</strong></td>
            <td>看懂了计算与规则，但不认可规则本身</td>
            <td>进入复核轮次（6.6.4），复核无法消解时建议成单</td>
            <td>唯一合法的工单理由</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么这样分：</strong>前两类不服聊两轮自己就消，走工单是浪费人事排查与员工额度；
        只有「规则不认」是 Agent 消解不了的 —— 规则的解释权与调整权都在人事与薪酬侧，Agent 只求证、不裁规则。
      </div>
    </div>

    <div id="sa-66-evidence" class="section">
      <div class="section-header">
        <h2>质疑取证引导：不接受「反正就是不对」</h2>
        <DocCopyButton section-id="sa-66-evidence" />
      </div>
      <p class="doc-p">
        归因之后、复核轮次计数之前，Agent 先做取证引导 —— 引导员工把质疑拆成可核查的三问，
        说清<strong>「为什么这个数据是错的」</strong>。走完取证才算完成一轮有效复核对话；
        聊再多轮、刷不满取证三问，都还在闸门里。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 110px;">三问</th><th>作用</th><th>拿到什么</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>问位置</strong></td><td>「你质疑的是哪一项、哪个时间段？」</td><td>把模糊的不服锚定到具体薪酬项 + 周期</td></tr>
          <tr><td><strong>问数字</strong></td><td>「系统算出的是 X，你实际认为应该是多少？」</td><td>期望值 vs 实际值的差异</td></tr>
          <tr><td><strong>问依据</strong></td><td>「你为什么认为是 Y？有对应的记录吗？」</td><td>描述性理由（必填）+ 截图（建议提供）</td></tr>
        </tbody>
      </table>
      <table class="data-table">
        <thead>
          <tr><th style="width: 140px;">归因 → 证据类型</th><th>引导方向</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>数据疑问型</strong></td>
            <td>引导提交业务事实类证据：打卡截图、订单 / 接待记录、排班表、临时时段通知截图 —— 员工能拿到的与系统存的是同一套口径（6.1 表 A）</td>
          </tr>
          <tr>
            <td><strong>规则不认型</strong></td>
            <td>不需要截图，需要把分歧点说准：「你期望怎么算 vs 实际怎么算」</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>证据包进预核查报告：</strong>员工走完取证引导，「员工主张（期望值）+ 员工证据（描述 + 截图）」原样进报告，
        与「Agent 复核结论 + 系统证据」并列 —— 人事看到的争议包两头证据都在，不必来回追问。
        员工上传截图可能包含他人信息，提交前有脱敏提醒（与「敏感不在场」围墙同一价值观）。
      </div>
    </div>

    <div id="sa-66-gate" class="section">
      <div class="section-header">
        <h2>复核闸门与成单判定</h2>
        <DocCopyButton section-id="sa-66-gate" />
      </div>
      <p class="doc-p">
        取证引导完成后进入复核轮次。员工要获得工单资格，必须同时满足三条解锁条件；
        解锁后 Agent 判定「规则不认型 + 复核无法消解」才建议成单。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 60px;">#</th><th style="width: 170px;">解锁条件</th><th>判定口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td><strong>复核对话 ≥ 2 轮</strong></td>
            <td>Agent 已重新还原过计算 / 规则，且员工两次质疑的内容不重复 —— 复读机式聊天不计数</td>
          </tr>
          <tr>
            <td>2</td>
            <td><strong>争议点明确</strong></td>
            <td>能指向具体薪酬项 + 具体不认可哪一步（「11 月客次提成 575 不对」算，「我就是觉得工资不对」不算）</td>
          </tr>
          <tr>
            <td>3</td>
            <td><strong>描述性说明已给出</strong></td>
            <td>取证三问走完：描述必填、截图建议提供</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>度的把握：</strong>2 轮起步；Agent 拿不准时宁可解锁也不硬挡 —— 工单有月度额度和预核查兜底，
        挡错了员工才是真问题。员工问「我要找人工」只给引导话术，不给通道。
      </div>
      <p class="doc-p">
        成单话术的员工侧表达遵循 6.2 表达原则：不说「预核查报告会提交给人事」，不说「优先级 P1」，
        只说「这个问题我无法帮你消解，建议为你生成薪酬工单，提交后由人事核实并答复」。
        员工确认后，工单成立、扣当月额度，工单进展在「我的工单」可见。
      </p>
    </div>

    <div id="sa-66-flow" class="section">
      <div class="section-header">
        <h2>工单流转与人事处理</h2>
        <DocCopyButton section-id="sa-66-flow" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>移动端 → 人事 → <strong>人事事务处理</strong>（办单）；员工侧 → 人事服务 → <strong>我的事项与工单</strong>（查看）</div>
      <p class="doc-p">
        工单成立后进入人事侧流程。预核查卡在人事之前，让人事收到的不是情绪，而是已经复核过一遍的争议包。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">环节</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Agent 预核查</strong></td>
            <td>系统按求证链四步（6.4）重新复核一遍，产出预核查报告：业务事实重取 / 规则命中 / 计算还原 / 结论判定，
                与「员工主张 + 员工证据」并列。<strong>预核查不改变结论，只出报告</strong> —— 复核维持原结论的照样流转给人事，
                报告里如实写「复核偏差：无」；判定权在人事，Agent 只做核查</td>
          </tr>
          <tr>
            <td><strong>优先级评定</strong></td>
            <td>P1 = 复核发现真偏差 / 金额影响大；P2 = 需人事核实事实；P3 = 复核维持原结论。
                评定维度 = 金额影响 × 复核偏差 × 是否重复争议同一事项。优先级是人事侧排队的内部机制，不进员工可见面</td>
          </tr>
          <tr>
            <td><strong>人事移动端入口</strong></td>
            <td>人事在移动端有「人事事务处理」入口：五类场景统一队列，搜索（工号 / 姓名）+ 分类筛选（五类）+ 状态筛选（待处理 / 处理中 / 已结案）三者叠加；按大类主题分组（调班顶班 → 请假 → 离职 → 薪酬，特殊联系单列），薪酬组内再按 P1–P3。点进去是工单详情：员工主张与证据 / Agent 预核查报告 / 处理动作。人事不能盲审：报告先看，处理再动</td>
          </tr>
          <tr>
            <td><strong>接受咨询（原「接单」）</strong></td>
            <td>待处理工单的动作是<strong>「接受咨询并开始处理」</strong>，不用「接单」措辞 —— 这是接受一次咨询，不是抢一个单子。接受后工单转「处理中」、沟通通道开启</td>
          </tr>
          <tr>
            <td><strong>工单详情与聊天分离</strong></td>
            <td>工单详情<strong>不内嵌聊天输入框</strong>：只展示事项内容、处理依据与沟通概况（最后一条消息 + 消息条数），另给「进入沟通」入口。点进去是独立的 IM 聊天页 —— 详情页是「看材料的地方」，聊天页是「对话的地方」，两者不混在一起</td>
          </tr>
          <tr>
            <td><strong>聊天页规则</strong></td>
            <td>顶部常驻事由标题与员工信息，下方一条边界提示「本通道仅就这件事沟通，其他问题请另提」；消息按双方左右分布；工单关闭后通道转只读。通道 scoped，只聊本单事由（5.3）</td>
          </tr>
          <tr>
            <td><strong>关闭与自动关闭</strong></td>
            <td>人事可随时<strong>手动关闭</strong>；或点「标记处理完成」，从标记时刻起 <strong>24 小时自动关闭</strong>。关闭即本单收口，员工仍不服的走次月新工单</td>
          </tr>
          <tr>
            <td><strong>PC 端列表</strong></td>
            <td>全量事项与工单列表（场景 / 状态 / 优先级 / 事项摘要），支持按场景、状态、月份、员工筛选，供人事管理者查单与对账。定位是「管单」不是「办单」：<strong>操作在移动端</strong>，PC 端只读不办理</td>
          </tr>
          <tr>
            <td><strong>次月新工单</strong></td>
            <td>通道关闭后员工仍不服的走次月新工单（受额度约束）—— 月度 2 次按「成单」计，不按通道内回复轮次计，不允许一张工单无限挂着</td>
          </tr>
          <tr>
            <td><strong>结案后保留</strong></td>
            <td>工单结案起，对应咨询会话保留 30 分钟后自动结束（会话规则见 6.5）</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>额度耗尽的兜底：</strong>当月 2 次用完仍不服的，当月只能继续与助手求证、不能升级，次数自然月重置 ——
        不出现策略死路。涉及工资条系统性错误的群体性疑问，走人事侧主动兜底：人事主动联系员工的通道始终开放（6.5）。
      </div>

      <h3 id="sa-66-1" style="margin-top:24px;">6.6.1 人事侧队列：一屏看完，点格子即筛</h3>
      <p class="doc-p">
        队列顶部是<strong>指标看板</strong>——全部 / 待处理 / 处理中 / 已结案四格横排，数字跟着当前筛选范围变；
        点任意一格即按该状态筛选，再点取消。看板下方是常驻搜索（工号 / 姓名），
        右上角「筛选」进抽屉选状态、分类、提交日期（含自定义起止）。
        列表按大类主题分组：<strong>调班顶班 → 请假 → 离职 → 薪酬</strong>，特殊联系单列；薪酬组内再按 P1–P3。
      </p>
      <DocScreens mode="phone" large :images="[{ src: imgHrList, label: '人事事务处理：指标看板 + 常驻搜索 + 按大类主题分组的队列' }]" />

      <h3 id="sa-66-2" style="margin-top:24px;">6.6.2 筛选抽屉：里面只放条件，数字在外面</h3>
      <p class="doc-p">
        抽屉是<strong>纯条件区</strong>，不放任何统计数字 —— 数字统一由页面上的看板和「共 N 单」承担。
        已选条件在页面上以标签显示，点 × 单独移除，也可一键清空。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgHrFilter, label: '筛选抽屉：状态 / 分类 / 提交日期（含自定义起止），纯条件不带数字' },
        { src: imgHrFiltered, label: '筛选后：页面显示结果数与状态分布，条件以标签形式可移除' }
      ]" />

      <h3 id="sa-66-3" style="margin-top:24px;">6.6.3 工单详情：看材料的地方，不是聊天的地方</h3>
      <p class="doc-p">
        详情弹层只承载<strong>材料</strong>：员工提交的说明、假期与名额（Agent 已带出）、
        沟通概况（最后一条消息 + 条数）。<strong>不内嵌聊天输入框</strong> ——
        聊天单独成页，避免把「看材料」和「对话」混在一起。
        待处理工单的动作是<strong>「接受咨询并开始处理」</strong>，不用「接单」措辞。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgHrDetailPending, label: '事务类工单详情：材料 + 沟通概况 + 「接受咨询并开始处理」' },
        { src: imgHrDetailSalary, label: '薪酬类工单详情：员工主张与证据 + 助手预核查报告' }
      ]" />

      <h3 id="sa-66-4" style="margin-top:24px;">6.6.4 独立聊天页：通道只聊本单事由</h3>
      <p class="doc-p">
        从详情点「进入沟通」进独立 IM 页。顶部常驻事由与员工信息，下方一条边界提示
        「本通道仅就这件事沟通，其他问题请另提」；员工在左、人事在右，底部输入框可多轮发送。
        工单关闭后通道转只读。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgHrChat, label: '独立聊天页：事由边界条 + 双方消息 + 多轮输入' },
        { src: imgHrChatSent, label: '人事回复：发出后进入通道，员工侧同步可见' }
      ]" />

      <h3 id="sa-66-5" style="margin-top:24px;">6.6.5 已结案：只读留痕</h3>
      <p class="doc-p">
        已结案工单可查看完整的沟通记录与最终结论，通道只读；
        结案原因分「手动关闭」与「标记处理完成后 24 小时自动关闭」两种，都在详情里标注。
      </p>
      <DocScreens mode="phone" large :images="[{ src: imgHrClosed, label: '已结案详情：完整沟通记录 + 关闭原因' }]" />

      <h3 id="sa-66-6" style="margin-top:24px;">6.6.6 员工侧：我提交的事项在哪看</h3>
      <p class="doc-p">
        员工在【我的事项与工单】查自己的全部事项：顶部双额度（本月薪酬工单 x/2、特殊联系 x/1），
        列表按场景标签区分；薪酬单显示主张 / 核算，事务单显示事项标题；有沟通时显示消息条数。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgMyTickets, label: '我的事项与工单：双额度 + 场景标签 + 事项列表' },
        { src: imgMyTicketDetail, label: '事务详情：说明 / 沟通记录 / 处理结果' },
        { src: imgMyTicketSalary, label: '薪酬详情：你的主张 / 证据 / 助手复核 / 人事答复' }
      ]" />
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'
import DocScreens from '../../../docs/components/DocScreens.vue'
import imgHrList from '../../../docs/assets/pages/sa-90-hr-list.png'
import imgHrFilter from '../../../docs/assets/pages/sa-91-hr-filter.png'
import imgHrFiltered from '../../../docs/assets/pages/sa-92-hr-filtered.png'
import imgHrDetailPending from '../../../docs/assets/pages/sa-93-hr-detail-pending.png'
import imgHrDetailSalary from '../../../docs/assets/pages/sa-94-hr-detail-salary.png'
import imgHrChat from '../../../docs/assets/pages/sa-95-hr-chat.png'
import imgHrChatSent from '../../../docs/assets/pages/sa-96-hr-chat-sent.png'
import imgHrClosed from '../../../docs/assets/pages/sa-97-hr-closed.png'
import imgMyTickets from '../../../docs/assets/pages/sa-86-my-tickets.png'
import imgMyTicketDetail from '../../../docs/assets/pages/sa-87-my-ticket-detail.png'
import imgMyTicketSalary from '../../../docs/assets/pages/sa-88-my-ticket-salary.png'

const tocItems = [
  { id: 'sa-66-principle', label: '升级总原则' },
  { id: 'sa-66-attribution', label: '不服归因' },
  { id: 'sa-66-evidence', label: '取证引导' },
  { id: 'sa-66-gate', label: '复核闸门与成单' },
  { id: 'sa-66-flow', label: '工单流转与人事处理' },
  { id: 'sa-66-1', label: '6.6.1 人事侧队列', indent: true },
  { id: 'sa-66-2', label: '6.6.2 筛选抽屉', indent: true },
  { id: 'sa-66-3', label: '6.6.3 工单详情', indent: true },
  { id: 'sa-66-4', label: '6.6.4 独立聊天页', indent: true },
  { id: 'sa-66-5', label: '6.6.5 已结案', indent: true },
  { id: 'sa-66-6', label: '6.6.6 员工侧查看', indent: true },
  { id: 'sa-66-bounds', label: '边界与禁区' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/salary-agent' },
  { label: '六、功能详细说明' },
  { label: '6.6 争议升级与薪酬工单' }
]
</script>

<style scoped src="./doc-base.css"></style>
