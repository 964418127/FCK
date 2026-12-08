<template>
  <DocShell
    :toc-items="tocItems"
    title="七、附录"
    subtitle="与其他文档的引用关系、待业务确认项"
    version="v1.0"
    date="2026-12-02"
    :breadcrumbs="breadcrumbs"
  >
    <div id="pr-apx-ref" class="section">
      <div class="section-header">
        <h2>引用关系</h2>
        <DocCopyButton section-id="pr-apx-ref" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 230px;">文档 / 位置</th><th>引用方式</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>人事服务 v1 · 6.1 支撑侧数据源清单</strong></td>
            <td>「政策资料仓库」行的维护功能 / 生效方式收口到本文档；该行保留存什么与裁剪口径，维护细节改为引用</td>
          </tr>
          <tr>
            <td><strong>人事服务 v2 · 6.3.1.2 支撑侧</strong></td>
            <td>同上：仓库行保留数据来源与维护方，加工状态与生效口径改为引用本文档 6.3</td>
          </tr>
          <tr>
            <td><strong>薪酬域 / 请假域深度链路图</strong></td>
            <td>支撑侧卡片「政策资料仓库 · 支持维护更新」含义对应本文档 5.1 两端一库；卡片下方补注引用</td>
          </tr>
          <tr>
            <td><strong>通用围墙（v1 6.2 / v2 6.8.1）</strong></td>
            <td>围墙第二道「敏感信息不在场」的执行位置之一是本仓库 —— 见本文档 6.5</td>
          </tr>
          <tr>
            <td><strong>员工侧表达原则（v1 6.2 / v2 6.8.1.1）</strong></td>
            <td>「不预告未生效版本」的应答口径依据 —— 见本文档 6.3 应答口径</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div id="pr-apx-open" class="section">
      <div class="section-header">
        <h2>待业务确认项</h2>
        <DocCopyButton section-id="pr-apx-open" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 220px;">事项</th><th>状态</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>维护角色清单</strong></td><td>各域的维护人归口（薪酬侧维护薪酬资料已定；请假等其他域的维护归口随各域拆解确认）</td></tr>
          <tr><td><strong>索引时长的服务级别</strong></td><td>本文档只保证状态可观察；"正常多久完成 / 超多久算异常"另行约定，不进产品需求</td></tr>
          <tr><td><strong>不可抗力类资料是否入仓</strong></td><td>请假域的证据核验（6.4.4）是否需要政策依据挂载，随请假域第 2 段拆解定</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>待决项原则：</strong>与既有口径一致的直接写死（如显示名挂载、一类一档、留痕只增不改）；
        依赖其他域拆解进度的，列在这里等归属域定稿后回填，不预先编造。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'pr-apx-ref', label: '引用关系' },
  { id: 'pr-apx-open', label: '待业务确认项' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '政策资料仓库', to: '/docs/policy-repo' },
  { label: '七、附录' }
]
</script>

<style scoped src="./doc-base.css"></style>
