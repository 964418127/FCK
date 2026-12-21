<template>
  <DocShell
    :toc-items="tocItems"
    title="一、版本信息"
    subtitle="文档身份、负责人与适用范围"
    version="v0.2"
    date="2026-12-16"
    :breadcrumbs="breadcrumbs"
  >
    <div id="cs-ver" class="section">
      <div class="section-header">
        <h2>版本信息</h2>
        <DocCopyButton section-id="cs-ver" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">项</th><th>内容</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>文档</strong></td><td>发放策略 · 产品需求说明（策略类型枚举下的三类单据；补偿金类型如何从数仓两个数据对象接住）</td></tr>
          <tr><td><strong>归属</strong></td><td>模块化薪酬</td></tr>
          <tr><td><strong>版本</strong></td><td>v0.2（v0.1 补偿金发放策略原地升级：策略加类型枚举、详情按类型渲染、人员明细按单据类型拆行）</td></tr>
          <tr><td><strong>日期</strong></td><td>2026-12-16</td></tr>
          <tr><td><strong>负责人</strong></td><td><strong>Lacus7</strong></td></tr>
          <tr><td><strong>读者</strong></td><td>薪酬结算 / 数仓 / 财税 / 研发 / 测试</td></tr>
          <tr><td><strong>范围</strong></td><td>发放策略按【策略类型】（工资 / 常乐豆 / 补偿金，内部枚举）只配本类单据；补偿金类型从「数仓落两个数据对象」起：配薪酬项 / 扣减项（按条件取值）+ 新增【补偿金个税】系统项，配计算与发放，产出补偿金单；人员薪酬明细按单据类型拆行展示</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>这份文档只写产品设计：</strong>薪酬侧接住补偿金要配哪些薪酬项、按什么条件取值、发放策略配哪些字段、产出什么单据。
        离职流程怎么把钱协商出来、数仓怎么建表、报税 / 付款 / 计提怎么做不进本文档 —— 分别见《离职流程》与财税口径。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'cs-ver', label: '一、版本信息' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/compensation-strategy' },
  { label: '一、版本信息' }
]
</script>

<style scoped src="./doc-base.css"></style>
