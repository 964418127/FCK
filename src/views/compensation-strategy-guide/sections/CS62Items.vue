<template>
  <DocShell
    :toc-items="tocItems"
    title="6.2 配薪酬项与扣减项：按条件取值"
    subtitle="两个数各配一个薪酬项 / 扣减项，公式写「表名.列名」按条件取值；新增【补偿金个税】系统项"
    version="v0.1"
    date="2026-12-16"
    :breadcrumbs="breadcrumbs"
  >
    <div id="cs-62" class="section">
      <div class="section-header">
        <h2>6.2 配薪酬项与扣减项：按条件取值</h2>
        <DocCopyButton section-id="cs-62" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>Web → 薪酬项配置（<code>/salary-item</code>）；新增【补偿金个税】走系统项配置，不由 HR 配公式</div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>数据对象定「数是什么」，薪酬项定「引用哪个数、按什么条件取」。
        两个数各配一个薪酬项，另新增一个【补偿金个税】系统项 —— 三项构成补偿金单的全部组成。
      </div>

      <div class="h4sub">6.2.1 三项配置总览</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">项</th><th style="width: 110px;">类型</th><th style="width: 150px;">取数 / 计算</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>协商一次性现金</strong></td>
            <td>薪酬项（收入）</td>
            <td>公式引用数据对象①</td>
            <td>按条件取「协商的一次性现金金额」；默认 0、不许为负</td>
          </tr>
          <tr>
            <td><strong>常乐豆结转补偿金</strong></td>
            <td>薪酬项（收入）</td>
            <td>公式引用数据对象②</td>
            <td>取 5 日冻结后余额；仅「豆出口 = 并入一次性补偿金」时生成</td>
          </tr>
          <tr>
            <td><strong>补偿金个税</strong></td>
            <td><strong>系统项（新增）</strong></td>
            <td>独立计税规则</td>
            <td>与社保 / 公积金 / 个税同级，非 HR 配公式的薪酬项</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么个税是系统项不是薪酬项：</strong>一次性补偿金有独立计税规则、落独立申报科目（<code>解除劳动合同一次性补偿金</code>），
        与工资薪金个税不同源。它是独立规则，不是 HR 能配公式的项 —— 所以单列为系统项。
      </div>

      <div class="h4sub">6.2.2 按条件取值：公式怎么写</div>
      <p class="doc-p">
        两个薪酬项的公式写<strong class="mono">表名.列名</strong>，再配查询条件。引擎只有一个算法：按条件命中行，取第一个非空的取值列。
        以「协商一次性现金」为例：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">配置位</th><th>内容</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>数据对象</strong></td><td>协商的一次性现金（数据对象①）</td></tr>
          <tr><td><strong>公式</strong></td><td class="mono">协商的一次性现金.金额</td></tr>
          <tr><td><strong>条件 1</strong></td><td>工号 = 本人（系统注入，按人取数）</td></tr>
          <tr><td><strong>条件 2</strong></td><td>实际离职日期 落在「上月内」</td></tr>
          <tr><td><strong>取值</strong></td><td>命中行的「金额」列；命中不到不静默按 0，进异常清单</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>常乐豆结转那一项多一个条件：</strong>公式写<strong class="mono">走补偿金通道的豆余额.冻结后余额</strong>，
        条件额外加「豆出口 = 并入一次性补偿金」—— 出口没选这条的人取不到值，也就不生成这一项（属正常，不进异常清单）。
      </div>

      <div class="h4sub">6.2.3 取值契约：一个条件怎么读</div>
      <p class="doc-p">引擎对「条件」的读法是统一的，薪酬侧配条件时按这个约定写，不会因项不同而变：</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">规则</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>比较方向</strong></td><td>「条件列 符号 传入值」：表里这一列的值 与 传入值 比较</td></tr>
          <tr><td><strong>符号</strong></td><td>等于 / 不等于 / 大于 / 大于等于 / 小于 / 小于等于；区间写「下限 ≤ 值」和「上限 &gt; 值」两条</td></tr>
          <tr><td><strong>命中</strong></td><td>一行里「有值的格」所在列必须都配了条件、且传入值命中 —— 身份被查询完整覆盖，该行才参与</td></tr>
          <tr><td><strong>特异度</strong></td><td>命中行按「有值且命中的格数」降序排，同特异度按行序 —— 特异的行在前</td></tr>
          <tr><td><strong>留空兜底</strong></td><td>行里留空的格 = 不约束，任何查询都可命中；具体行都没命中时才用兜底行</td></tr>
          <tr><td><strong>取多列相加</strong></td><td>每个取值列各自沿命中行序列穿透取第一个非 null 值再相加；取不到的按缺省值（默认 0）</td></tr>
        </tbody>
      </table>
      <div class="note warn-note">
        <strong>取不到值不静默按零：</strong>薪酬项的条件没命中时，原型提示"按这些条件取不到值"，不会按 0 参与计算 ——
        避免少发还查不出原因。唯一例外是「豆出口没选补偿金通道」这种业务上本就不该生成的情况（6.2.2）。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'cs-62', label: '6.2 配薪酬项与扣减项：按条件取值' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/compensation-strategy' },
  { label: '六、功能详细说明', to: '/docs/compensation-strategy/features' },
  { label: '6.2 配薪酬项与扣减项' }
]
</script>

<style scoped src="./doc-base.css"></style>
