<template>
  <DocShell
    :toc-items="tocItems"
    title="四、需求背景"
    subtitle="员工找人事原本只有一条路：直接问人"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-04-1" class="section">
      <div class="section-header">
        <h2>现状</h2>
        <DocCopyButton section-id="ha-04-1" />
      </div>
      <p class="doc-p">
        员工遇到薪资疑问、想请假、要换班，路径只有一条：<strong>在 IM 里找人事问</strong>。
        这条路有三个问题：
      </p>
      <table class="data-table">
        <thead><tr><th style="width: 170px;">问题</th><th>表现</th></tr></thead>
        <tbody>
          <tr><td><strong>找不到人</strong></td><td>不知道这事归谁管 —— 问薪酬的找了排班的，问排班的找了薪酬的</td></tr>
          <tr><td><strong>反复问同一件事</strong></td><td>「我保底多少」这种能自助回答的问题，人事每月要答几十遍</td></tr>
          <tr><td><strong>问了没记录</strong></td><td>IM 里说完就散，事后对账无凭据，争议时各说各话</td></tr>
        </tbody>
      </table>
    </div>
    <div id="ha-04-2" class="section">
      <div class="section-header">
        <h2>为什么不能只靠加人</h2>
        <DocCopyButton section-id="ha-04-2" />
      </div>
      <p class="doc-p">
        加人事只解决「答得过来」，不解决「问得对」。
        真正的成本在两处：<strong>员工自己要判断问题归谁管</strong>，以及<strong>人事要反复解释同样的规则</strong>。
      </p>
    </div>
    <div id="ha-04-3" class="section">
      <div class="section-header">
        <h2>解决方向</h2>
        <DocCopyButton section-id="ha-04-3" />
      </div>
      <div class="note">
        <strong>两段式：</strong>第 1 段先把「场景 → 人事」的通路打通（五类都有明确的入口与出口）；
        第 2 段用 Agent 把接触人事的机会压到最小（能自助的当场解决，剩下的才产生单据）。
        <br /><br />
        关键是<strong>把「找人事」从社交行为改造成制度行为</strong>：不再是「聊两句」，而是「提交一件有记录的事」。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'ha-04-1', label: '现状' },
  { id: 'ha-04-2', label: '为什么不能只靠加人' },
  { id: 'ha-04-3', label: '解决方向' },
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '四、需求背景' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
</style>
