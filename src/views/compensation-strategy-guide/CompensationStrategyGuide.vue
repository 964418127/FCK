<template>
  <DocShell
    :toc-items="tocItems"
    title="发放策略 · 产品需求说明"
    subtitle="发放策略按【策略类型】（工资 / 常乐豆 / 补偿金）只配本类单据；补偿金类型从数仓两个数据对象接住补偿金——配薪酬项 / 扣减项（按条件取值）+ 新增【补偿金个税】系统项，产出补偿金单，人员薪酬明细按单据类型拆行"
    version="v0.2"
    date="2026-12-16"
    :breadcrumbs="breadcrumbs"
  >
    <div id="cs-nav" class="section">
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
        六、功能详细说明（<strong>6.1 接住什么 / 6.2 配薪酬项与扣减项 / 6.3 发放策略配置（按类型） / 6.4 取值计算与个税 / 6.5 产出补偿金单</strong>）；
        七、附录（7.1 名词与字段字典 / 7.2 与离职流程文档的边界 / 7.3 待决事项）。
      </div>
    </div>

    <div id="cs-how" class="section">
      <div class="section-header">
        <h2>怎么读</h2>
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 240px;">你要找的</th><th>去哪看</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>为什么薪酬侧要单独出一份文档</strong></td><td><router-link to="/docs/compensation-strategy/background">四、需求背景</router-link></td></tr>
          <tr><td><strong>薪酬侧的职责边界在哪、接住到哪一步</strong></td><td><router-link to="/docs/compensation-strategy/scope">五、需求范围（设计架构）</router-link></td></tr>
          <tr><td><strong>从数仓两个数据对象起，薪酬侧第一步做什么</strong></td><td><router-link to="/docs/compensation-strategy/6-1">6.1 接住什么</router-link></td></tr>
          <tr><td><strong>两个数怎么配成薪酬项 / 扣减项、怎么按条件取值</strong></td><td><router-link to="/docs/compensation-strategy/6-2">6.2 配薪酬项与扣减项</router-link></td></tr>
          <tr><td><strong>发放策略怎么按类型只配一类单据、补偿金单配哪些字段</strong></td><td><router-link to="/docs/compensation-strategy/6-3">6.3 发放策略配置</router-link></td></tr>
          <tr><td><strong>金额怎么算、补偿金个税怎么进</strong></td><td><router-link to="/docs/compensation-strategy/6-4">6.4 取值计算与个税</router-link></td></tr>
          <tr><td><strong>产出什么单据、在哪可见</strong></td><td><router-link to="/docs/compensation-strategy/6-5">6.5 产出补偿金单</router-link></td></tr>
          <tr><td><strong>离职侧那部分谁负责、边界怎么分</strong></td><td><router-link to="/docs/compensation-strategy/appendix">7.2 与离职流程文档的边界</router-link></td></tr>
        </tbody>
      </table>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../docs/components/DocShell.vue'
import { compensationStrategyChapters } from '../../docs/compensationStrategyChapters.js'

const chapters = compensationStrategyChapters

const tocItems = [
  { id: 'cs-nav', label: '章节导航' },
  { id: 'cs-how', label: '怎么读' }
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
