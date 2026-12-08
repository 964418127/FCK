<template>
  <DocShell
    :toc-items="tocItems"
    title="一、版本信息"
    subtitle="文档身份、负责人与适用范围"
    version="v1.0"
    date="2026-12-02"
    :breadcrumbs="breadcrumbs"
  >
    <div id="pr-ver" class="section">
      <div class="section-header">
        <h2>版本信息</h2>
        <DocCopyButton section-id="pr-ver" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">项</th><th>内容</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>文档</strong></td><td>政策资料仓库 · 产品需求说明</td></tr>
          <tr><td><strong>版本</strong></td><td>v1.0（首版）</td></tr>
          <tr><td><strong>日期</strong></td><td>2026-12-02</td></tr>
          <tr><td><strong>负责人</strong></td><td><strong>Lacus7</strong></td></tr>
          <tr><td><strong>读者</strong></td><td>薪酬侧（维护方）/ 假勤与各业务侧（挂载方）/ 研发 / 测试</td></tr>
          <tr>
            <td><strong>范围</strong></td>
            <td>
              政策资料仓库的管理制度：<strong>维护留痕</strong>（谁 / 何时 / 什么动作 / 版本）、
              <strong>加工状态</strong>（索引与向量化，更新不等于立刻可用）、<strong>生效口径</strong>
              （被向量化才对 Agent 生效；照当前询问时的生效版本回答）、Web 端维护功能。
              <strong>不含</strong>向量检索的技术实现选型、各域具体挂载哪些资料（由各域文档自定）。
            </td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么独立成文档：</strong>此前「政策资料仓库」只作为支撑侧五实体之一，散落在
        《人事服务 v1》6.1 与《人事服务 v2》6.3.1.2 的表格行里。它是 Agent 知识面的直接组成部分，
        服务于所有场景，维护留痕与加工状态是横切所有域的制度 —— 放在任何单一域的子章节里都说不全。
        独立收口后，各域文档只写"本域挂载了哪些资料"，仓库制度只写一遍。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'pr-ver', label: '一、版本信息' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '政策资料仓库', to: '/docs/policy-repo' },
  { label: '一、版本信息' }
]
</script>

<style scoped src="./doc-base.css"></style>
