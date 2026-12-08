<template>
  <DocShell
    :toc-items="tocItems"
    title="政策资料仓库 · 产品需求说明"
    subtitle="维护留痕 + 加工状态 + 生效口径：把仓库从文档里的一行概念变成可维护、可观察的功能"
    version="v1.0"
    date="2026-12-02"
    :breadcrumbs="breadcrumbs"
  >
    <div id="pr-nav" class="section">
      <div class="section-header">
        <h2>章节导航</h2>
      </div>
      <p class="doc-p">点击卡片进入对应章节；每个章节可独立复制与定位，返回本页从左侧目录或面包屑进入。</p>
      <div class="chapter-grid">
        <router-link v-for="(ch, i) in chapters" :key="ch.id" :to="ch.path" class="chapter-card">
          <div class="chapter-card-index">{{ i + 1 }}</div>
          <div class="chapter-card-body">
            <div class="chapter-card-title">{{ ch.title }}</div>
            <div class="chapter-card-desc">{{ ch.subtitle }}</div>
          </div>
          <div class="chapter-card-arrow">→</div>
        </router-link>
      </div>
      <div class="note">
        <strong>一句话定位：</strong>政策资料仓库是所有场景（人事服务 v1 / v2 的薪酬、请假、调班等各域）
        共用的支撑侧资料维护中心。Agent 知识面里的政策解读内容全部来自这里 —— 它"新不新、全不全"
        直接决定 Agent 答得对不对。本文档定它的管理制度：<strong>谁改的、什么时候改的、改了什么、
        现在被 Agent 用上没有</strong>，四件事一次定齐。
        <br /><strong>本版范围：</strong>一、版本信息；二、变更日志；三、文档说明；四、需求背景；五、需求范围；
        六、功能详细说明（<strong>6.1 资料列表 / 6.2 维护留痕与冲突详情 / 6.3 加工状态与生效口径 /
        6.4 挂载与分类 / 6.5 敏感裁剪</strong>）；七、附录。
      </div>
    </div>

    <div id="pr-how" class="section">
      <div class="section-header">
        <h2>怎么读</h2>
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 190px;">你要找的</th><th>去哪看</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>为什么现在要做这个</strong></td><td><router-link to="/docs/policy-repo/background">四、需求背景</router-link></td></tr>
          <tr><td><strong>整个功能的全局结构</strong></td><td><router-link to="/docs/policy-repo/scope">五、需求范围</router-link>：两端一库 + 功能清单与边界</td></tr>
          <tr><td><strong>维护界面长什么样、怎么操作</strong></td><td>6.1 资料列表 / 6.2 维护留痕与冲突详情</td></tr>
          <tr><td><strong>更新后什么时候对 Agent 生效</strong></td><td>6.3 加工状态与生效口径</td></tr>
          <tr><td><strong>资料怎么分类挂载</strong></td><td>6.4 挂载与分类</td></tr>
          <tr><td><strong>敏感内容怎么处理</strong></td><td>6.5 敏感裁剪</td></tr>
          <tr><td><strong>某个名词是什么意思</strong></td><td><router-link to="/docs/policy-repo/notes">三、文档说明</router-link></td></tr>
          <tr><td><strong>还有哪些没定、与其他文档怎么分工</strong></td><td><router-link to="/docs/policy-repo/appendix">七、附录</router-link></td></tr>
        </tbody>
      </table>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../docs/components/DocShell.vue'
import { policyRepoChapters } from '../../docs/policyRepoChapters.js'

const chapters = policyRepoChapters

const tocItems = [
  { id: 'pr-nav', label: '章节导航' },
  { id: 'pr-how', label: '怎么读' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '政策资料仓库 · 产品需求说明' }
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
  font-size: 12px; font-weight: 600; color: hsl(var(--primary));
  background: hsl(var(--primary) / 0.1);
  font-variant-numeric: tabular-nums;
}
.chapter-card-body { flex: 1; min-width: 0; }
.chapter-card-title { font-size: 14px; font-weight: 600; margin-bottom: 4px; }
.chapter-card-desc { font-size: 12px; line-height: 1.6; color: hsl(var(--muted-foreground)); }
.chapter-card-arrow { flex-shrink: 0; color: hsl(var(--muted-foreground)); font-size: 12px; }
</style>
