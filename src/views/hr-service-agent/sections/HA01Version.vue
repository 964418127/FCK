<template>
  <DocShell
    :toc-items="tocItems"
    title="一、版本信息"
    subtitle="文档身份、负责人与适用范围"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-01-1" class="section">
      <div class="section-header">
        <h2>文档信息</h2>
        <DocCopyButton section-id="ha-01-1" />
      </div>
      <table class="data-table">
        <thead><tr><th style="width: 170px;">项</th><th>内容</th></tr></thead>
        <tbody>
          <tr><td><strong>文档名称</strong></td><td>人事服务 Agent2 · 产品需求说明</td></tr>
          <tr><td><strong>版本</strong></td><td>v1.0（重构首版）</td></tr>
          <tr><td><strong>日期</strong></td><td>2026-12-01</td></tr>
          <tr><td><strong>负责人</strong></td><td>Lacus7</td></tr>
          <tr><td><strong>文档状态</strong></td><td>成文（待评审）</td></tr>
        </tbody>
      </table>
    </div>
    <div id="ha-01-2" class="section">
      <div class="section-header">
        <h2>适用范围</h2>
        <DocCopyButton section-id="ha-01-2" />
      </div>
      <p class="doc-p">
        本产品面向<strong>一线服务岗位</strong>：全职推拿师、全职客户经理、非全推拿师、非全客户经理。
        总部及其他职能岗位不在此范围（他们找人事仍走现行 IM，见 6.8）。
      </p>
      <table class="data-table">
        <thead><tr><th style="width: 190px;">岗位</th><th>在范围内的原因</th></tr></thead>
        <tbody>
          <tr><td><strong>全职推拿师</strong></td><td>接待创收岗，薪酬项多、争议多</td></tr>
          <tr><td><strong>全职客户经理</strong></td><td>同上，且收入结构带客次提成</td></tr>
          <tr><td><strong>非全推拿师</strong></td><td>周薪结算，考勤与排班诉求高频</td></tr>
          <tr><td><strong>非全客户经理</strong></td><td>同非全规则</td></tr>
        </tbody>
      </table>
    </div>
    <div id="ha-01-3" class="section">
      <div class="section-header">
        <h2>与旧文档的关系</h2>
        <DocCopyButton section-id="ha-01-3" />
      </div>
      <div class="note">
        <strong>本份是重写版，不是修订：</strong>旧版《人事服务 Agent》以薪酬为主体搭结构，四类场景附在其后。
        本份把五类场景拉平，各成一章；围墙、分层、会话等共用规则抽到 6.8 只写一遍。
        <strong>薪酬的既有口径一项不丢</strong>，只换位置（映射关系见各章开头）。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'ha-01-1', label: '文档信息' },
  { id: 'ha-01-2', label: '适用范围' },
  { id: 'ha-01-3', label: '与旧文档的关系' },
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '一、版本信息' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
</style>
