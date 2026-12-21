<template>
  <DocShell
    :toc-items="tocItems"
    title="6.4 取值计算与补偿金个税"
    subtitle="余额冻结后启动，取上月内离职的人；两个数按条件取值相加，减补偿金个税"
    version="v0.1"
    date="2026-12-16"
    :breadcrumbs="breadcrumbs"
  >
    <div id="cs-64" class="section">
      <div class="section-header">
        <h2>6.4 取值计算与补偿金个税</h2>
        <DocCopyButton section-id="cs-64" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>不涉及手工操作 —— 由发放策略的「余额冻结后启动」计算入口自动跑批；异常在异常清单人工处理</div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>引擎做三件事 —— <strong>取数（两个数按条件取值）+ 计税（补偿金个税系统项）+ 组单（补偿金单）</strong>。
        金额不是后台算出来的，是离职侧录入的协商结果，后台只把它取出来、计税、组单。
      </div>

      <div class="h4sub">6.4.1 计算触发与人群</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">项</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>触发条件</strong></td><td>挂在「常乐豆余额冻结完成」事件上，事件驱动、不写死日期</td></tr>
          <tr><td><strong>取数人群</strong></td><td>「上月内离职的人」—— 按实际离职日期判定；涉补偿的人才产出补偿金单</td></tr>
          <tr><td><strong>豆取值时点</strong></td><td>取 5 日冻结后的值。冻结把数锁住才敢拿去计税、出单</td></tr>
          <tr><td><strong>不涉补偿的人</strong></td><td>不产出补偿金单；常乐豆由薪酬系统按余额自动结转进当期薪金</td></tr>
        </tbody>
      </table>
      <div class="note warn-note">
        <strong>触发挂在事件上、不写死时点：</strong>该冻结而未冻结、或冻结后余额仍变动的，都进<strong>异常清单</strong>等补跑，不静默漏算。
        冻结晚一步余额可能已被提走 —— 一旦发生，这笔钱不能再进补偿金算一遍（否则同一笔领两次），只能进异常清单人工处理。
      </div>

      <div class="h4sub">6.4.2 计算过程：三步一台账</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 70px;">步</th><th style="width: 170px;">动作</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td><strong>取数</strong></td><td>按条件取值读出「协商一次性现金」（数据对象①）与「常乐豆结转补偿金」（数据对象②的冻结值）</td></tr>
          <tr><td>2</td><td><strong>计税</strong></td><td>对两数之和按【补偿金个税】系统项的独立规则算个税；走独立申报科目，与工资薪金个税不同源</td></tr>
          <tr><td>3</td><td><strong>组单</strong></td><td>两项收入 + 一个系统项扣缴组装成分类为「补偿金」的单据，得到申报前的计算值</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>金额口径：</strong>一次性补偿金 = 协商的一次性现金 + 走补偿金通道的常乐豆余额 − 补偿金个税。
        两项收入<strong>相加不取高</strong>；补偿金单<strong>不进「应发之和 = 总净工资」</strong>等式。
      </div>

      <div class="h4sub">6.4.3 补偿金个税系统项</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">项</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>性质</strong></td><td>单独的【系统项】，与社保 / 公积金 / 个税同级 —— 不是 HR 配公式的薪酬项，走独立规则</td></tr>
          <tr><td><strong>计税口径</strong></td><td>一次性补偿金有独立计税规则，与工资薪金的个税不同源</td></tr>
          <tr><td><strong>申报科目</strong></td><td>落 <code>解除劳动合同一次性补偿金</code>，与工资薪金两个科目分别申报</td></tr>
          <tr><td><strong>算法归属</strong></td><td>具体算法归薪酬 / 财税；本文档只定义「它作为一个系统项存在于补偿金单的计算中」</td></tr>
        </tbody>
      </table>
      <div class="note decision-note">
        <strong>边界一句话：</strong>金额<strong>不是后台算出来的</strong> —— 是人事在离职流程里录入的协商结果；
        后台只做「取数 + 计税 + 组单」三件事。报税（次月 6 日）→ 数据完善 → 付款单 → 到账（次月 9 日）属下游，不在本文档。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'cs-64', label: '6.4 取值计算与补偿金个税' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/compensation-strategy' },
  { label: '六、功能详细说明', to: '/docs/compensation-strategy/features' },
  { label: '6.4 取值计算与个税' }
]
</script>

<style scoped src="./doc-base.css"></style>
