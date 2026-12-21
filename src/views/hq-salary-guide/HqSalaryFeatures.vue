<template>
  <DocShell
    :toc-items="tocItems"
    title="六、功能详细说明"
    subtitle="按职责边界组织：6.1 通用说明（所有岗位共用）· 6.2 分岗位专属说明（逐类差异）"
    version="v0.2"
    date="2026-12-15"
    :breadcrumbs="breadcrumbs"
  >
    <div id="hq-ch-structure" class="section">
      <div class="section-header">
        <h2>本章怎么组织</h2>
      </div>
      <p class="doc-p">
        这一章按<strong>一条职责边界</strong>组织：金额规则在薪酬侧配，需要按业务量算的钱由外部系统供数（任职信息 + 事实数据）。
        边界之下有<strong>两条落地路径</strong>——金额随业务量变的走"按数据对象算"，金额人工核定、偶发的走"按调整发放"（见 6.1.1）。
        总部岗位看着五花八门，但落到系统上，机制是共用的、差异是逐类不同的。所以分三节：
        <strong>6.1 通用说明</strong>把所有岗位共用的一套机制一次讲清，<strong>6.2 分岗位专属说明</strong>按岗位类讲各自的配置与数据对象概览，
        <strong>6.3 分岗位薪酬项与数据对象</strong>逐薪酬项展开数据对象与示例公式——这是数据对象设计的主章节。
      </p>
      <div class="note">
        <strong>为什么这么分：</strong>按岗位逐个写，"基础工资怎么配""试用期怎么表达"这类通用规则会重复十几遍。
        抽成 6.1 讲一次、6.2 只写差异，开发和业务都能先看懂框架、再按岗位类查细节——这是本章的特殊性所在。
        第五章的设计架构图是本节的地图，先读那张图再看这里。
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 90px;">节</th><th style="width: 170px;">讲什么</th><th>边界视角</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>6.1</strong></td><td>通用说明（所有岗位共用）</td><td>职责边界、任职信息、通用配置、薪酬项与策略、数据对象、试用期机制、计算发放与看板</td></tr>
          <tr><td><strong>6.2</strong></td><td>分岗位专属说明（逐类差异）</td><td>每类岗位配多少金额、挂哪些绩效数据对象、试用期多长、按什么节奏释放——概览层</td></tr>
          <tr><td><strong>6.3</strong></td><td>分岗位薪酬项与数据对象</td><td>逐薪酬项：定义 → 计算逻辑 → 数据对象 &amp; 元数据 → 示例公式——数据对象设计主章节</td></tr>
        </tbody>
      </table>
    </div>

    <div id="hq-ch-list" class="section">
      <div class="section-header">
        <h2>章节列表</h2>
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
      <div class="note">
        <strong>两节的关系：</strong>6.1 是"通用规则手册"，6.2 是"岗位配置清单"。
        读 6.2 任一类时，凡涉及"怎么配、怎么算"的通用问题，回 6.1 查对应小节即可。两节合起来覆盖财务表全部 89 人涉及的钱。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../docs/components/DocShell.vue'
import { hqSalaryFeatureChapters } from '../../docs/hqSalaryChapters.js'

const chapters = hqSalaryFeatureChapters
  .map(ch => ({ id: ch.id, no: ch.no, title: ch.title, subtitle: ch.subtitle, path: ch.path }))
  .sort((a, b) => Number(a.no.split('.')[1]) - Number(b.no.split('.')[1]))

const tocItems = [
  { id: 'hq-ch-structure', label: '本章怎么组织' },
  { id: 'hq-ch-list', label: '章节列表' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/hq-salary' },
  { label: '六、功能详细说明' }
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
  flex-shrink: 0; width: 44px; height: 34px; border-radius: 9px;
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
