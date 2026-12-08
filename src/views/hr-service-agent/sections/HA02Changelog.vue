<template>
  <DocShell
    :toc-items="tocItems"
    title="二、变更日志"
    subtitle="本版为重构首版，之后同一轮修订就地更新"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-02-1" class="section">
      <div class="section-header">
        <h2>变更记录</h2>
        <DocCopyButton section-id="ha-02-1" />
      </div>
      <table class="data-table">
        <thead><tr><th style="width: 90px;">版本</th><th style="width: 120px;">日期</th><th style="width: 110px;">负责人</th><th>改了什么</th></tr></thead>
        <tbody>
          <tr>
            <td>v1.0</td>
            <td>2026-12-01</td>
            <td>Lacus7</td>
            <td>重构首版：五类场景平级各成一章（薪酬拆五节 / 请假 / 调班顶班 / 离职 / 特殊联系）；共用规则（三道围墙 / 四层深度 / 通道额度 / 会话生命周期）抽到 6.8；争议升级独立为 6.9；界面独立为 6.10。薪酬既有资产全部保留，仅换位置</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        本版为基线首版。<strong>之后同一轮修订就地更新本行</strong>，不堆历史 —— 想看历史版本差异，看 git 提交记录。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'ha-02-1', label: '变更记录' },
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '二、变更日志' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
</style>
