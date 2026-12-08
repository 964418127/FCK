<!-- 人事服务 Agent2 · 六、功能详细说明（章节入口页） -->
<template>
  <DocShell
    :toc-items="tocItems"
    title="六、功能详细说明"
    subtitle="6.1 总链路 → 6.2 域判定 → 6.3 薪酬 → 6.4 请假 → 6.5 调班顶班 → 6.6 离职 → 6.7 特殊联系 → 6.8 共用规则 → 6.9 争议升级 → 6.10 界面"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-ch-structure" class="section">
      <div class="section-header">
        <h2>本章怎么组织</h2>
        <DocCopyButton section-id="ha-ch-structure" />
      </div>
      <p class="doc-p">
        十节，按<strong>一次提问走完的路径</strong>排，不按「规则类型」排：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 90px;">节</th><th style="width: 170px;">管什么</th><th>为什么排在这个位置</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>6.1 总链路</strong></td><td>一张图看全貌</td><td>先给地图。后面每节都是这张图上的一段，读者不必读到中途才拼出全貌</td></tr>
          <tr><td><strong>6.2 域判定</strong></td><td>分到五条路之一</td><td>链路第一道闸：判错类别，后面全错。硬规则，不靠模型猜</td></tr>
          <tr><td><strong>6.3 薪酬</strong></td><td>查与证</td><td>最复杂的一类，单独成章、拆五节：能查什么 → 不能说什么 → 答多深 → 怎么证明 → 不服怎么办</td></tr>
          <tr><td><strong>6.4 请假</strong></td><td>余额与审核界线</td><td>唯一能自动完成的一类，排在其他三类之前</td></tr>
          <tr><td><strong>6.5 调班顶班</strong></td><td>整理要素转人事</td><td>与请假同属排班侧，紧邻</td></tr>
          <tr><td><strong>6.6 离职</strong></td><td>事实告知</td><td>低频但口径硬，单独一章把边界说死</td></tr>
          <tr><td><strong>6.7 特殊联系</strong></td><td>限次收件</td><td>兜底通道，放在五类之末</td></tr>
          <tr><td><strong>6.8 共用规则</strong></td><td>五类都受的约束</td><td>围墙 / 分层 / 通道 / 会话抽出来只写一遍，避免在五章里各写一遍还写岔</td></tr>
          <tr><td><strong>6.9 争议升级</strong></td><td>不服之后怎么办</td><td>只有薪酬有，故挂在 6.3 之后、界面之前</td></tr>
          <tr><td><strong>6.10 界面</strong></td><td>五个模块长什么样</td><td>规则讲完再给界面，截图才有对应</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>与旧版的关键差别：</strong>旧版把薪酬的四个维度（范围 / 围墙 / 深度 / 求证链）各立一章，
        四类场景挤在入口章的一张表里。<strong>本版五类平级</strong>，各成一章；
        围墙与分层抽到 6.8 做共用规则。薪酬内容一项不少，只是换了位置。
      </div>
    </div>

    <div id="ha-ch-list" class="section">
      <div class="section-header">
        <h2>章节列表</h2>
        <DocCopyButton section-id="ha-ch-list" />
      </div>
      <div class="chapter-grid">
        <router-link v-for="ch in chapters" :key="ch.id" :to="ch.path" class="chapter-card">
          <div class="chapter-card-index">{{ ch.no }}</div>
          <div class="chapter-card-body">
            <div class="chapter-card-title">{{ ch.title }}</div>
            <div class="chapter-card-desc">{{ ch.subtitle }}</div>
          </div>
          <div class="chapter-card-arrow">→</div>
        </router-link>
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../docs/components/DocShell.vue'
import DocCopyButton from '../../docs/components/DocCopyButton.vue'
import { hrServiceAgentFeatureChapters } from '../../docs/hrServiceAgentChapters.js'

const chapters = hrServiceAgentFeatureChapters
  .map(ch => ({ id: ch.id, no: ch.no, title: ch.title, subtitle: ch.subtitle, path: ch.path }))
  .sort((a, b) => Number(a.no.split('.')[1]) - Number(b.no.split('.')[1]))

const tocItems = [
  { id: 'ha-ch-structure', label: '本章怎么组织' },
  { id: 'ha-ch-list', label: '章节列表' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '六、功能详细说明' }
]
</script>

<style scoped src="./sections/doc-base.css"></style>
