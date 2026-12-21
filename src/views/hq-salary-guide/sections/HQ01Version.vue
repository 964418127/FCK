<template>
  <DocShell
    :toc-items="tocItems"
    title="一、版本信息"
    subtitle="文档身份、负责人与适用范围"
    version="v0.2"
    date="2026-12-15"
    :breadcrumbs="breadcrumbs"
  >
    <div id="hq-ver" class="section">
      <div class="section-header">
        <h2>版本信息</h2>
        <DocCopyButton section-id="hq-ver" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">项</th><th>内容</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>文档</strong></td><td>总部岗位薪酬 · 产品需求说明（把财务线下预算口径翻译成模块化薪酬）</td></tr>
          <tr><td><strong>归属</strong></td><td>模块化薪酬</td></tr>
          <tr><td><strong>版本</strong></td><td>v0.2（v0.1 首版骨架；v0.2 口径修正——两条落地路径、超额奖金等归调整发放；第六章新增 6.3 分岗位薪酬项与数据对象）</td></tr>
          <tr><td><strong>日期</strong></td><td>2026-12-15</td></tr>
          <tr><td><strong>负责人</strong></td><td><strong>Lacus7</strong></td></tr>
          <tr><td><strong>读者</strong></td><td>薪酬结算 / 业务运营 / 数仓 / 研发 / 测试</td></tr>
          <tr><td><strong>范围</strong></td><td>总部各岗位（非门店一线业务岗）如何进入模块化薪酬：以财务线下预算口径为输入：第五章讲设计架构（四层全景 + 一套通用计算逻辑 + 一条职责边界），第六章按职责边界组织——薪酬侧配金额与计算规则、业务系统 / 数仓 / 福利系统供数据对象（任职信息 + 事实数据）</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>这份文档只写产品设计：</strong>每一类岗位的薪酬「由哪些事实数据算出来、拆成哪些薪酬项、按什么频率和公式算、发到哪里」。
        数仓建表语句、接口字段类型、算法实现不进本文档；口径原话照财务预算表搬录，不改写、不臆造。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'hq-ver', label: '一、版本信息' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/hq-salary' },
  { label: '一、版本信息' }
]
</script>

<style scoped src="./doc-base.css"></style>
