<template>
  <DocShell
    :toc-items="tocItems"
    title="总部岗位薪酬 · 产品需求说明"
    subtitle="把财务线下预算口径翻译成模块化薪酬：第五章讲设计架构（四层全景 + 通用计算逻辑 + 职责边界），第六章按边界分通用说明与分岗位专属说明——薪酬侧配算、外部系统供数（任职信息 / 事实数据）"
    version="v0.1"
    date="2026-12-09"
    :breadcrumbs="breadcrumbs"
  >
    <div id="hq-nav" class="section">
      <div class="section-header">
        <h2>章节导航</h2>
      </div>
      <p class="doc-p">点击卡片进入对应章节；每个章节可独立复制与定位，返回本页从左侧目录或面包屑进入。</p>
      <div class="chapter-grid">
        <router-link v-for="(ch, i) in chapters" :key="ch.id" :to="ch.path" class="chapter-card">
          <div class="chapter-card-index">{{ ch.order }}</div>
          <div class="chapter-card-body">
            <div class="chapter-card-title">{{ ch.title }}</div>
            <div class="chapter-card-desc">{{ ch.subtitle }}</div>
          </div>
          <div class="chapter-card-arrow">→</div>
        </router-link>
      </div>
      <div class="note">
        <strong>本版范围：</strong>一、版本信息；二、变更日志；三、文档说明；四、需求背景；五、需求范围；
        六、功能详细说明（<strong>6.1 通用说明 / 6.2 分岗位专属说明</strong>，按职责边界组织）；
        七、附录（7.1 待决事项 / 7.2 总部岗位与薪酬构成对照）。
      </div>
    </div>

    <div id="hq-how" class="section">
      <div class="section-header">
        <h2>怎么读</h2>
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 220px;">你要找的</th><th>去哪看</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>为什么总部岗位要进模块化薪酬</strong></td><td><router-link to="/docs/hq-salary/background">四、需求背景</router-link></td></tr>
          <tr><td><strong>这份表里的岗位怎么和系统对上</strong></td><td><router-link to="/docs/hq-salary/notes">三、文档说明</router-link></td></tr>
          <tr><td><strong>系统分几层、谁配算谁供数</strong></td><td><router-link to="/docs/hq-salary/scope">五、需求范围（设计架构）</router-link></td></tr>
          <tr><td><strong>通用机制：配置、数据对象、试用期、看板</strong></td><td><router-link to="/docs/hq-salary/6-1">6.1 通用说明</router-link></td></tr>
          <tr><td><strong>某类岗位挂哪些薪酬项、要哪些数据</strong></td><td><router-link to="/docs/hq-salary/6-2">6.2 分岗位专属说明</router-link></td></tr>
          <tr><td><strong>每个岗位现行是什么薪酬构成</strong></td><td><router-link to="/docs/hq-salary/appendix">7.2 岗位与薪酬构成对照</router-link></td></tr>
          <tr><td><strong>还有哪些没定</strong></td><td><router-link to="/docs/hq-salary/appendix">7.1 待决事项</router-link></td></tr>
        </tbody>
      </table>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../docs/components/DocShell.vue'
import { hqSalaryChapters } from '../../docs/hqSalaryChapters.js'

const chapters = hqSalaryChapters

const tocItems = [
  { id: 'hq-nav', label: '章节导航' },
  { id: 'hq-how', label: '怎么读' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬' }
]
</script>

<style scoped src="./sections/doc-base.css"></style>

<style scoped>
.chapter-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 12px; margin: 14px 0 16px;
}
.chapter-card {
  display: flex; align-items: flex-start; gap: 12px;
  border: 1px solid hsl(var(--border)); border-radius: 12px;
  background: hsl(var(--card)); padding: 14px 16px;
  text-decoration: none; color: inherit;
  transition: border-color .15s, box-shadow .15s, transform .15s;
}
.chapter-card:hover {
  border-color: hsl(var(--primary) / 0.5);
  box-shadow: 0 4px 14px hsl(0 0% 0% / 0.06);
  transform: translateY(-1px);
}
.chapter-card-index {
  flex-shrink: 0; width: 34px; height: 34px; border-radius: 9px;
  display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 600; color: hsl(var(--primary));
  background: hsl(var(--primary) / 0.1);
  font-variant-numeric: tabular-nums;
}
.chapter-card-body { flex: 1; min-width: 0; }
.chapter-card-title { font-size: 14px; font-weight: 600; margin-bottom: 4px; }
.chapter-card-desc { font-size: 12px; line-height: 1.6; color: hsl(var(--muted-foreground)); }
.chapter-card-arrow { flex-shrink: 0; color: hsl(var(--muted-foreground)); font-size: 12px; }
</style>
