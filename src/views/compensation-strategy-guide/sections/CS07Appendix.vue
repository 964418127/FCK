<template>
  <DocShell
    :toc-items="tocItems"
    title="七、附录"
    subtitle="7.1 名词与字段字典 · 7.2 与离职流程文档的边界 · 7.3 待决事项"
    version="v0.2"
    date="2026-12-16"
    :breadcrumbs="breadcrumbs"
  >
    <div id="cs-ap-dict" class="section">
      <div class="section-header">
        <h2>7.1 名词与字段字典</h2>
        <DocCopyButton section-id="cs-ap-dict" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 200px;">名 / 字段</th><th style="width: 120px;">类别</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>协商的一次性现金</strong></td><td>数据对象①</td><td>离职流程协商确定的现金金额，薪酬侧按条件取值读入，不重算</td></tr>
          <tr><td><strong>走补偿金通道的常乐豆余额</strong></td><td>数据对象②</td><td>「豆出口 = 并入一次性补偿金」那部分豆，取 5 日冻结值</td></tr>
          <tr><td><strong>常乐豆余额出口</strong></td><td>字段（上游结论）</td><td>单选「并入一次性补偿金 / 并入当期薪金」，默认后者；全流程唯一一处表达，下游按此取数</td></tr>
          <tr><td><strong>实际离职日期</strong></td><td>字段</td><td>判定「上月内离职」的取数条件</td></tr>
          <tr><td><strong>策略类型</strong></td><td>内部枚举</td><td>工资 / 常乐豆 / 补偿金；策略的第一属性，只配本类单据，不支持运营新增类型</td></tr>
          <tr><td><strong>补偿金单</strong></td><td>单据类型</td><td>发放策略类型为「补偿金」时产出；组成固定两项 + 一个系统项；人员明细按单据类型拆行，独立一行不并入收入合计</td></tr>
          <tr><td><strong>补偿金个税</strong></td><td>系统项</td><td>独立计税规则 + 独立申报科目（解除劳动合同一次性补偿金）</td></tr>
          <tr><td><strong>合同主体</strong></td><td>口径统一</td><td>工资 / 常乐豆 / 补偿金统一叫法（原"合作主体"并入），发放主体即合同主体</td></tr>
          <tr><td><strong>合同主体的取法</strong></td><td>取值规则（不做配置项）</td><td>全职取员工档案的合同主体（单值）；非全取补偿金协议载明的签署主体，协议未载明时取存续中最早签约的合同主体（见 6.3.4）</td></tr>
          <tr><td><strong>协议签署主体</strong></td><td>字段（上游供数）</td><td>补偿金协议载明的签约合同主体，由离职侧随供数带过来；非全补偿金的合同主体取它</td></tr>
          <tr><td><strong>表名.列名</strong></td><td>公式写法</td><td>薪酬项引用数据对象的写法，配条件列 + 比较符 + 传入值取值</td></tr>
          <tr><td><strong>余额冻结后启动</strong></td><td>计算触发</td><td>事件驱动的入口，不写死日期；取上月内离职的人</td></tr>
        </tbody>
      </table>
    </div>

    <div id="cs-ap-boundary" class="section">
      <div class="section-header">
        <h2>7.2 与离职流程文档的边界</h2>
        <DocCopyButton section-id="cs-ap-boundary" />
      </div>
      <p class="doc-p">分工调整后，一件事的端到端链路被两文档各写一段。边界切在「数仓落两个数据对象」这一步。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 90px;">步</th><th style="width: 230px;">环节</th><th>归属文档</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>每个岗位配置离职补偿金发放策略（前置模板配置）</td><td rowspan="3">《离职流程》文档（业务侧）</td></tr>
          <tr><td>2</td><td>人事在离职流程录入协商金额 + 常乐豆出口选择</td></tr>
          <tr><td>3</td><td><strong>数仓落两个数据对象</strong>（边界切在这里）；协议载明的<strong>合同主体</strong>一并供过来，供薪酬侧按「用工类型」取合同主体（非全取协议签署主体）</td></tr>
          <tr><td>4</td><td>常乐豆余额冻结（次月 5 日）</td><td>常乐豆 / 离职通道（触发前提）</td></tr>
          <tr><td>5</td><td>配薪酬项 / 扣减项、发放策略、计算与组单、产出补偿金单</td><td><strong>本文档（薪酬侧）</strong></td></tr>
          <tr><td>6</td><td>报税（次月 6 日）→ 数据完善 → 付款单 → 打款（次月 9 日）→ 财务计提</td><td>财税 / 资金（下游）</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>曾经的补偿金事件链：</strong>离职补偿金曾有一条「读回待执行补偿金 → 人事确认 → 写入薪酬系统」的事件流程，
        分工调整后归业务侧在离职流程产品里设计；本文档只从「写入薪酬系统之后」接住，不重复设计这条链。
      </div>
    </div>

    <div id="cs-ap-pending" class="section">
      <div class="section-header">
        <h2>7.3 待决事项</h2>
        <DocCopyButton section-id="cs-ap-pending" />
      </div>
      <p class="doc-p">本文档范围内没有待决口径 —— 薪酬侧接住补偿金的职责、配置、计算、产出均已按现行规则定死。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 90px;">#</th><th style="width: 240px;">项</th><th>说明 / 归属</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>补偿金单是否走「员工确认」环节</td><td>收款人已离职，是否仍要其确认 / 人事代确认 / 直接跳过 —— 属下游发放链路，由财税 / 资金侧定，不影响薪酬侧产出单据</td></tr>
          <tr><td>2</td><td>补偿金个税的具体算法</td><td>归薪酬 / 财税侧独立规则；本文档只定义「它作为系统项存在于补偿金单计算中」，不展开算法</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>说明：</strong>以上两项都不是薪酬侧「接住补偿金」这一截的待决 —— 前者在下游发放、后者是已归属的独立规则，
        列出仅为指明去向，不挂在本产品待决里。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'cs-ap-dict', label: '7.1 名词与字段字典' },
  { id: 'cs-ap-boundary', label: '7.2 与离职流程文档的边界' },
  { id: 'cs-ap-pending', label: '7.3 待决事项' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/compensation-strategy' },
  { label: '七、附录' }
]
</script>

<style scoped src="./doc-base.css"></style>
