<template>
  <DocShell
    :toc-items="tocItems"
    title="6.5 产出补偿金单"
    subtitle="产出分类为「补偿金」的单据，与工资单 / 常乐豆单并列，在人员薪酬明细可见"
    version="v0.1"
    date="2026-12-16"
    :breadcrumbs="breadcrumbs"
  >
    <div id="cs-65" class="section">
      <div class="section-header">
        <h2>6.5 产出补偿金单</h2>
        <DocCopyButton section-id="cs-65" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>Web → 人员薪酬明细（<code>/personnel-salary-detail</code>）；补偿金单详情 <code>/personnel-salary-bill/:id?type=comp</code></div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>薪酬侧的交付物就是<strong>一张分类为「补偿金」的单据</strong>。
        它与工资单 / 常乐豆单并列可见 —— 同一员工同月可能同时有工资单与补偿金单。产出之后交给下游报税 / 付款，薪酬侧到此为止。
      </div>

      <div class="h4sub">6.5.1 补偿金单的组成</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 180px;">字段组</th><th>内容</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>身份</strong></td><td>姓名 / 工号 / 实际离职日期 / 员工关系主体</td></tr>
          <tr><td><strong>收入项</strong></td><td>协商一次性现金 + 常乐豆结转补偿金（含各自来源，可追溯）</td></tr>
          <tr><td><strong>扣缴项</strong></td><td>补偿金个税（系统项，走独立申报科目）</td></tr>
          <tr><td><strong>金额</strong></td><td>税前 / 个税 / 实发（申报前为计算值，6 日报税后回写完善）</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>与工资单同构、但独立：</strong>补偿金单与工资单同构（收入项 / 扣缴项分组），收入侧只有「协商现金 + 结转豆」两项，
        扣缴侧只有「补偿金个税」一项 —— 不进「应发之和 = 总净工资」等式，也不进社保 / 公积金清单。
      </div>

      <div class="h4sub">6.5.2 单据状态</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">状态</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>申报前计算值</strong></td><td>5 日跑批产出，含【补偿金个税】计算值；数据尚未完善</td></tr>
          <tr><td><strong>数据完善</strong></td><td>6 日报税后，税局返回的个税回写到单据 —— 税前 / 个税 / 实发全字段定稿</td></tr>
          <tr><td><strong>已交付下游</strong></td><td>数据完善后出付款单 → 次月 9 日打款；到账金额与时间回写明细</td></tr>
        </tbody>
      </table>
      <div class="note warn-note">
        <strong>数据完善是付款单的前置条件：</strong>顺序是「报税（6 日）→ 数据完善 → 出付款单 → 到账（9 日）」，
        不是「5 日报税」，也不是「申报与付款单同一步」。薪酬侧单据数据没完善，付款单不出。
      </div>

      <div class="h4sub">6.5.3 可见性与异常</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 180px;">项</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>人员薪酬明细</strong></td><td>新增「单据类型」列（工资单 / 常乐豆单 / 补偿金单）；同一员工同月有多类单据拆成多行、同员工相邻；补偿金单独立一行，补偿金金额显示在【单据】列</td></tr>
          <tr><td><strong>异常清单</strong></td><td>取不到值 / 豆余额未冻结（或被提走）/ 离职签署未完成的，进异常清单等补跑，不静默漏发</td></tr>
          <tr><td><strong>修正 / 重算</strong></td><td>录错金额或签署状态变化导致金额变动，走「作废 → 重出」或复用「发起重算」能力</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>薪酬侧的终点：</strong>产出单据、可查、可追溯，异常可排查 —— 这就是交付。
        报税（财税）、付款单与打款（资金）、财务人工计提（按 <code>解除劳动合同一次性补偿金</code> 科目）都在下游，不在本文档范围。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'cs-65', label: '6.5 产出补偿金单' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/compensation-strategy' },
  { label: '六、功能详细说明', to: '/docs/compensation-strategy/features' },
  { label: '6.5 产出补偿金单' }
]
</script>

<style scoped src="./doc-base.css"></style>
