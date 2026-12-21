<template>
  <DocShell
    :toc-items="tocItems"
    title="四、需求背景"
    subtitle="分工调整：离职侧归业务，薪酬侧只需接住补偿金"
    version="v0.2"
    date="2026-12-16"
    :breadcrumbs="breadcrumbs"
  >
    <div id="cs-bg" class="section">
      <div class="section-header">
        <h2>四、需求背景</h2>
        <DocCopyButton section-id="cs-bg" />
      </div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>补偿金这件事被<strong>切成两段</strong>——离职侧把钱协商出来、落成数据对象，薪酬侧把数据对象接住、配成单据发出去。
        以前两段合在《离职流程》文档里讲；分工调整后，本文档只把<strong>后一段</strong>（薪酬侧）讲清楚。
      </div>

      <div class="h4sub">4.1 分工怎么变的</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">段</th><th style="width: 180px;">谁负责</th><th>做什么 / 文档在哪</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>离职侧（前一段）</strong></td>
            <td>业务侧 · 离职流程产品</td>
            <td>发起 → 审核 → 交接 → 补偿金与常乐豆出口协商确认 → 数仓落两个数据对象。「钱协商成多少、豆走哪条出口」在这里定，不在薪酬侧重算</td>
          </tr>
          <tr>
            <td><strong>薪酬侧（后一段）</strong></td>
            <td>模块化薪酬 · 本文档</td>
            <td>从两个数仓数据对象接住 → 配薪酬项 / 扣减项（按条件取值）→ 新增【补偿金个税】系统项 → 发放策略配计算与发放 → 产出补偿金单</td>
          </tr>
          <tr>
            <td><strong>下游（更后一段）</strong></td>
            <td>财税 / 资金</td>
            <td>报税 → 数据完善 → 付款单 → 打款 → 财务计提。薪酬侧产出单据即为交付，下游不进本文档</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>边界切在「数仓落两个数据对象」：</strong>那一步及以前归《离职流程》，那一步以后归本文档。
        曾有一条离职补偿金事件链（读回待执行补偿金 → 人事确认 → 写入薪酬系统）也是离职侧的事 —— 分工调整后一并归业务侧设计，本文档只从「写入之后」接。
      </div>

      <div class="h4sub">4.2 为什么薪酬侧要单独成文</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 200px;">理由</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>薪酬引擎的职责是取值计算</strong></td><td>薪酬侧拿到的输入就是「两个数据对象」，它不是流程、是数。要讲清楚的是「数怎么配成薪酬项、怎么按条件取值、怎么进单据」，这跟离职流程的办理步骤是两套语言</td></tr>
          <tr><td><strong>配置动作是薪酬侧独有的</strong></td><td>数据对象 → 薪酬项 / 扣减项 → 发放策略 → 计算 → 组单，这一整条配置链路只发生在模块化薪酬里，离职流程文档讲不到也不该讲</td></tr>
          <tr><td><strong>发放策略要按类型拆开</strong></td><td>发放策略原来一条策略里并列工资 / 常乐豆两套映射；本轮加【策略类型】内部枚举（工资 / 常乐豆 / 补偿金），一条策略只属一类、只挂本类单据，本文档同时讲清类型枚举下的呈现与补偿金类型的完整配置、计算、产出</td></tr>
        </tbody>
      </table>

      <div class="h4sub">4.3 为什么不把补偿金做成「薪酬项模板里的一项」</div>
      <p class="doc-p">
        薪酬项的定义是<strong>「模板里配 + 有公式 + 每期都出现」</strong>，而补偿金是
        <strong>「个案金额不同（无模板配置）+ 人工录入 / 上游供数（无固定公式）+ 一次性（非周期）」</strong>。
        硬塞进薪酬项会撞坏「固定项 vs 动态项」的二分法、层级制，以及「所有工资条应发之和 = 员工总净工资」这条既有等式。
        所以补偿金走<strong>发放策略里「补偿金」类型的单据</strong>，款项组成固定两项、不从模板公式算。
      </p>
      <div class="note">
        <strong>已有同类先例：</strong>模块化薪酬文档里，V1 的「公司成本项」（商业险等）因「与薪酬项逻辑不同源」被整体拆出 —— 补偿金同理。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'cs-bg', label: '四、需求背景' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/compensation-strategy' },
  { label: '四、需求背景' }
]
</script>

<style scoped src="./doc-base.css"></style>
