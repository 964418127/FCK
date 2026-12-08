<!-- 人事服务 Agent2 · 6.6 离职 -->
<template>
  <DocShell
    :toc-items="tocItems"
    title="6.6 离职"
    subtitle="只交付事实与实际离职日期；需办理的转人事"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-66" class="section">
      <div class="section-header">
        <h2>离职</h2>
        <DocCopyButton section-id="ha-66" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>移动端 → 人事 → 人事服务 → 说「我想离职，怎么办」</div>
      <p class="doc-p">
        离职是低频但口径最硬的一类：员工问的每一句都牵涉制度与钱，答错的成本很高。
        所以 Agent 只做一件事 —— <strong>交付事实</strong>（在职状态、入职日期、实际离职日期），
        需要办的（手续、结算）转人事。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgResign, label: '说明可自助了解的部分，需办理的转人事' }
      ]" />
    </div>

    <div id="ha-66-what" class="section">
      <div class="section-header">
        <h4>6.6.1 能答什么、不能答什么</h4>
        <DocCopyButton section-id="ha-66-what" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">维度</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>能答</strong></td>
            <td>本人<strong>入离职事实</strong>（在职状态、入职日期、实际离职日期，以人事记录为准）；告知办理路径（哪些能自助了解、哪些需人事办理）</td>
          </tr>
          <tr>
            <td><strong>不能答</strong></td>
            <td><strong>不推算离职结算金额</strong>（补偿金、未休年假折算、最后一个月工资）—— 这些属离职流程模块的交付口径，不在 Agent 应答面；不解释离职制度、不给「多久能办完」的承诺</td>
          </tr>
          <tr>
            <td><strong>转人事条件</strong></td>
            <td>涉及<strong>手续办理、结算安排</strong>的 → 转人事</td>
          </tr>
          <tr>
            <td><strong>与离职模块的关系</strong></td>
            <td>离职流程本身有专门模块承接；本产品只做<strong>入口与事实告知</strong>，不重建离职流程</td>
          </tr>
        </tbody>
      </table>
      <div class="answer-tpl">
        <span class="at-label">话术骨架</span>
        「你的入离职事实、实际离职日期以人事记录为准。需要人事办理的部分（手续、结算安排）我帮你转给人事，接单后会在这条通道里跟你对接，通道只聊本次离职。」
      </div>
    </div>

    <div id="ha-66-why" class="section">
      <div class="section-header">
        <h4>6.6.2 为什么结算金额一个字都不能算</h4>
        <DocCopyButton section-id="ha-66-why" />
      </div>
      <p class="doc-p">
        这是全篇唯一一处「宁可少说，不可多说」的地方。三个原因：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">原因</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>算错就是纠纷</strong></td>
            <td>员工会拿 Agent 说的数字去跟人事对账。说错了不是「参考值不准」，是制造了一起新的争议</td>
          </tr>
          <tr>
            <td><strong>口径不在本产品</strong></td>
            <td>补偿金、年假折算、末月工资的计算规则属离职流程模块，本产品没有这套口径 —— 硬算就是自己造规则</td>
          </tr>
          <tr>
            <td><strong>薪酬域不覆盖</strong></td>
            <td>离职结算虽然涉及钱，但它不在<strong>岗位底账的薪酬项</strong>里，按 6.2 判定就不属薪酬域，不能套用求证链</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>员工会追问怎么办：</strong>「大概能拿多少」—— 仍然不答。回「这个要人事按离职结算规则算，我这边没有这个口径」，
        然后给转人事动作。<strong>「大概」不是降级许可</strong>。
      </div>
    </div>

    <div id="ha-66-flow" class="section">
      <div class="section-header">
        <h4>6.6.3 一次离职咨询的走位</h4>
        <DocCopyButton section-id="ha-66-flow" />
      </div>
      <DocScreens mode="phone" large :images="[
        { src: imgTicket, label: '转给人事：事由已带过去，接单后对接，通道只聊本次离职' }
      ]" />
      <table class="data-table">
        <thead>
          <tr><th style="width: 60px;">步</th><th style="width: 170px;">员工说</th><th>Agent 做什么</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>①</strong></td><td>「我想离职，怎么办」</td><td>告知可自助了解什么（事实与日期）、需办理的转人事，问「你主要想了解哪部分」</td></tr>
          <tr><td><strong>②</strong></td><td>「我什么时候能走 / 我入职多久了」</td><td>给事实：入职日期、在职状态、实际离职日期（以人事记录为准）</td></tr>
          <tr><td><strong>③</strong></td><td>「手续怎么办 / 钱怎么结」</td><td>不答细节，只说明属人事办理 → 提议转人事</td></tr>
          <tr><td><strong>④</strong></td><td>「转给人事」</td><td>建事务单：带离职意向 / 期望离职日期 / 需办理的具体事项</td></tr>
        </tbody>
      </table>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'
import DocScreens from '../../../docs/components/DocScreens.vue'
import imgResign from '../../../docs/assets/pages/sa-70-resign.png'
import imgTicket from '../../../docs/assets/pages/sa-71-resign-ticket.png'

const tocItems = [
  { id: 'ha-66', label: '6.6 离职' },
  { id: 'ha-66-what', label: '6.6.1 能答与不能答' },
  { id: 'ha-66-why', label: '6.6.2 为什么不算结算' },
  { id: 'ha-66-flow', label: '6.6.3 完整走位' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '六、功能详细说明' },
  { label: '6.6 离职' }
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
