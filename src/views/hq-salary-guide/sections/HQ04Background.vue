<template>
  <DocShell
    :toc-items="tocItems"
    title="四、需求背景"
    subtitle="总部岗位薪酬还停在财务线下的预算表里，没进模块化薪酬"
    version="v0.1"
    date="2026-12-09"
    :breadcrumbs="breadcrumbs"
  >
    <div id="hq-bg-now" class="section">
      <div class="section-header">
        <h2>现状：规则活在财务表里</h2>
        <DocCopyButton section-id="hq-bg-now" />
      </div>
      <p class="doc-p">
        总部各岗位的薪酬规则，目前只写在财务那张《预算指标拆解-费用预算》表里。它按
        <strong>战略目标 → 事件（部门）→ 岗位 → 人</strong> 逐行列出，K 列用业务人话写清每个岗位的钱怎么算
        （如「每周收到 IT 总监下发的工作任务，生成 0%~25%」「计件工资 3750 + 保密工资 1000 + 公积金 250 + 社保 1250 + 常乐豆」）。
      </p>
      <div class="note warn-note">
        <strong>它的用途是编年度费用预算，不是给系统算薪的。</strong>同一套规则里，业务量（任务验收数、回头客数、培训场次、门店数）
        和计价（单价、比例、保底）混在一句话里，人看得懂，系统跑不起来。
      </div>
    </div>

    <div id="hq-bg-gap" class="section">
      <div class="section-header">
        <h2>缺口：与门店业务岗割裂</h2>
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">对比项</th><th>门店业务岗（已进模块化薪酬）</th><th>总部岗位（现状）</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>规则载体</strong></td><td>系统里的薪酬项 + 薪酬策略配置</td><td>财务线下预算表的 K 列文字</td></tr>
          <tr><td><strong>数据来源</strong></td><td>数仓事实数据表（订单、排班、打卡等）</td><td>没有对应事实表，口径里的业务量停在文字</td></tr>
          <tr><td><strong>算薪方式</strong></td><td>系统按策略自动计算、出工资条</td><td>依赖人工按预算表口径核对、线下算</td></tr>
          <tr><td><strong>可维护性</strong></td><td>改配置即生效、留痕</td><td>改口径要动表格、口头传达，无系统约束</td></tr>
        </tbody>
      </table>
      <p class="doc-p">
        结果是：门店业务岗的钱系统能算，总部岗位的钱还得靠人守着预算表算。两套逻辑并存，越往后越难对账。
      </p>
    </div>

    <div id="hq-bg-goal" class="section">
      <div class="section-header">
        <h2>目标：把口径翻译成配置</h2>
      </div>
      <p class="doc-p">
        把财务预算表里每个岗位的 K 列人话，翻译成模块化薪酬能直接跑的配置。关键是先划清<strong>一条职责边界</strong>：
        <strong>金额规则在薪酬侧配</strong>（通用配置-数据表 + 薪酬项 + 策略），<strong>数据对象由外部系统供</strong>（任职信息 + 事实数据）。
        一笔钱 = 薪酬侧配置 × 外部数据对象。第五章先给出这套设计架构，第六章按此组织：通用机制一次讲清（6.1），各岗位差异逐类说明（6.2）。
      </p>
      <div class="note decision-note">
        <strong>本版决定：</strong>第五章按设计架构罗列（四层全景 + 通用计算逻辑 + 职责边界）；第六章按职责边界分两节
        （6.1 通用说明 / 6.2 分岗位专属说明），覆盖财务表里全部岗位涉及的钱；附录保留按部门排的岗位底账，供对着财务原表核对。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'hq-bg-now', label: '现状：规则活在财务表里' },
  { id: 'hq-bg-gap', label: '缺口：与门店业务岗割裂' },
  { id: 'hq-bg-goal', label: '目标：把口径翻译成配置' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/hq-salary' },
  { label: '四、需求背景' }
]
</script>

<style scoped src="./doc-base.css"></style>
