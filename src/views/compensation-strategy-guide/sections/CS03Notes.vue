<template>
  <DocShell
    :toc-items="tocItems"
    title="三、文档说明"
    subtitle="跨章节共用的名词口径，先在这里定死"
    version="v0.2"
    date="2026-12-16"
    :breadcrumbs="breadcrumbs"
  >
    <div id="cs-notes" class="section">
      <div class="section-header">
        <h2>文档说明</h2>
        <DocCopyButton section-id="cs-notes" />
      </div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>本文档只讲一件事 —— <strong>薪酬侧如何接住补偿金</strong>。
        上游交出两个数，薪酬侧把它们配成薪酬项 / 扣减项、在发放策略里配计算与发放、产出补偿金单。
        下列名词在全文只有这一个意思。
      </div>

      <div class="h4sub">3.1 名词解释</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 180px;">名词</th><th>口径（全文唯一意思）</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>两个数据对象</strong></td><td>上游交给薪酬侧的两个取数对象：① 协商的一次性现金 ② 走补偿金通道的常乐豆余额。薪酬侧拿它们配薪酬项 / 扣减项，不重算金额</td></tr>
          <tr><td><strong>协商的一次性现金</strong></td><td>离职流程里人事与员工协商确定的那笔现金金额（协商类、人工录入）。薪酬侧按条件取值读进补偿金单，默认 0、不许为负</td></tr>
          <tr><td><strong>走补偿金通道的常乐豆余额</strong></td><td>常乐豆「余额出口」选了「并入一次性补偿金」的那部分豆余额，在 5 日经离职通道冻结后取冻结值。出口没选这条的豆不进补偿金单</td></tr>
          <tr><td><strong>策略类型</strong></td><td>发放策略的内部枚举：工资 / 常乐豆 / 补偿金（三选一），不支持运营任意添加。一条策略只属一类、只携带本类单据，详情只呈现本类映射区</td></tr>
          <tr><td><strong>单据类型</strong></td><td>人员薪酬明细上的行类型：工资单 / 常乐豆单 / 补偿金单；同一员工同月有几类单据就拆成几行，补偿金单独立一行、不并入收入合计</td></tr>
          <tr><td><strong>补偿金单</strong></td><td>发放策略类型为「补偿金」时产出的单据。组成固定两项 + 一个系统项扣缴，不进「应发之和」等式</td></tr>
          <tr><td><strong>补偿金个税</strong></td><td>新增的【系统项】，与社保 / 公积金 / 个税同级 —— 不是 HR 配公式的薪酬项，走独立计税规则与申报科目</td></tr>
          <tr><td><strong>按条件取值</strong></td><td>薪酬项公式写「表名.列名」，配条件列 + 比较符 + 传入值；引擎按特异度降序、行序破平取第一个命中的值。详见 6.2</td></tr>
          <tr><td><strong>余额冻结后启动</strong></td><td>补偿金计算的触发条件，挂在「常乐豆余额冻结完成」这个事件上，不写死日期。取数人群为「上月内离职的人」</td></tr>
        </tbody>
      </table>

      <div class="h4sub">3.2 字段字典（两个数据对象的取数字段）</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">字段</th><th style="width: 90px;">来源对象</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>工号</strong></td><td>两个都有</td><td>薪酬侧认人的主键，按工号把两个数落到同一个人身上</td></tr>
          <tr><td><strong>实际离职日期</strong></td><td>两个都有</td><td>判定「上月内离职」的取数条件</td></tr>
          <tr><td><strong>协商一次性现金金额</strong></td><td>① 协商的一次性现金</td><td>读进「协商一次性现金」薪酬项；默认 0、不许为负</td></tr>
          <tr><td><strong>常乐豆余额出口</strong></td><td>② 走补偿金通道的豆余额</td><td>取值「并入一次性补偿金」才生成豆那一项；另一出口（并入当期薪金）不进补偿金单</td></tr>
          <tr><td><strong>冻结后豆余额</strong></td><td>② 走补偿金通道的豆余额</td><td>5 日冻结后的准确值，读进「常乐豆结转补偿金」薪酬项</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>字段名要点到是哪一笔钱：</strong>「常乐豆余额出口」不写成「款项出口」这类泛称 ——
        备用金、欠款、未结报销各有自己的结论，名字撞了，薪酬侧按字段取数就会取错一笔。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'cs-notes', label: '三、文档说明' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/compensation-strategy' },
  { label: '三、文档说明' }
]
</script>

<style scoped src="./doc-base.css"></style>
