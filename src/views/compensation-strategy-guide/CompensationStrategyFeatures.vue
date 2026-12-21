<template>
  <DocShell
    :toc-items="tocItems"
    title="六、功能详细说明"
    subtitle="按薪酬侧接住补偿金的动作顺序组织：接住数据对象 → 配薪酬项 / 扣减项 → 发放策略 → 计算与个税 → 产出单据"
    version="v0.2"
    date="2026-12-16"
    :breadcrumbs="breadcrumbs"
  >
    <div id="cs-ch-structure" class="section">
      <div class="section-header">
        <h2>本章怎么组织</h2>
      </div>
      <p class="doc-p">
        这一章按<strong>薪酬侧接住补偿金的动作顺序</strong>组织，五节连成一条链：
        <strong>6.1</strong> 先讲薪酬侧接到什么（两个数据对象）与边界；
        <strong>6.2</strong> 把两个数配成薪酬项 / 扣减项（按条件取值）并新增【补偿金个税】系统项；
        <strong>6.3</strong> 发放策略按类型（工资 / 常乐豆 / 补偿金）只配本类单据，讲补偿金类型的配置；
        <strong>6.4</strong> 引擎按条件取值算钱、减个税；
        <strong>6.5</strong> 产出补偿金单并在人员薪酬明细可见。
      </p>
      <div class="note">
        <strong>一条主线：</strong>数据是上游给的、金额不在薪酬侧重算；薪酬侧的全部动作就是「配 + 算 + 组单」。
        第五章的全景图是本章的地图 —— 先读那张图，再按这五节看每一层的配置明细。
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 80px;">节</th><th style="width: 200px;">讲什么</th><th>对应全景图层</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>6.1</strong></td><td>接住什么：两个数据对象与一条边界</td><td>上游交付 → 薪酬侧入口</td></tr>
          <tr><td><strong>6.2</strong></td><td>配薪酬项与扣减项：按条件取值</td><td>① 配薪酬项 / 扣减项 + 新增系统项</td></tr>
          <tr><td><strong>6.3</strong></td><td>发放策略配置：按策略类型配本类映射</td><td>③ 发放策略配计算与发放</td></tr>
          <tr><td><strong>6.4</strong></td><td>取值计算与补偿金个税</td><td>② 按条件取值 + ④ 计算引擎产金额</td></tr>
          <tr><td><strong>6.5</strong></td><td>产出补偿金单</td><td>产出：补偿金单（人员明细按类型拆行）→ 下游</td></tr>
        </tbody>
      </table>
    </div>

    <div id="cs-ch-list" class="section">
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
        <strong>五节的关系：</strong>6.1 定边界、6.2 与 6.3 是配置（收益侧怎么配、单据怎么配）、6.4 是计算、6.5 是产出。
        按这个顺序读，就是补偿金从"上游给数"到"薪酬侧出单"的完整一遍。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../docs/components/DocShell.vue'
import { compensationStrategyFeatureChapters } from '../../docs/compensationStrategyChapters.js'

const chapters = compensationStrategyFeatureChapters
  .map(ch => ({ id: ch.id, no: ch.no, title: ch.title, subtitle: ch.subtitle, path: ch.path }))
  .sort((a, b) => Number(a.no.split('.')[1]) - Number(b.no.split('.')[1]))

const tocItems = [
  { id: 'cs-ch-structure', label: '本章怎么组织' },
  { id: 'cs-ch-list', label: '章节列表' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/compensation-strategy' },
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
