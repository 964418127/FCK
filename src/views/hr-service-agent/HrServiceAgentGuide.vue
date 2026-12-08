<template>
  <DocShell
    :toc-items="tocItems"
    title="人事服务 Agent · 产品需求说明"
    subtitle="员工日常找人事的统一入口：Agent 一线接待，按域分流 —— 薪酬查证走求证链，请假 / 调班顶班 / 离职 / 特殊联系走事务单"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-nav" class="section">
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
        <strong>本版范围：</strong>一、版本信息；二、变更日志；三、文档说明；四、需求背景；五、需求范围；
        六、功能详细说明（<strong>6.1 总链路 / 6.2 域判定 / 6.3 薪酬 / 6.4 请假 / 6.5 调班顶班 / 6.6 离职 / 6.7 特殊联系 / 6.8 共用规则 / 6.9 争议升级 / 6.10 界面</strong>）；
        七、附录（<strong>7.1 待决事项 / 7.2 清单·客户经理 / 7.3 清单·全职推拿师 / 7.4 清单·非全推拿师</strong>）。
      </div>
    </div>

    <div id="ha-how" class="section">
      <div class="section-header">
        <h2>怎么读</h2>
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 190px;">你要找的</th><th>去哪看</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>为什么做这个 Agent</strong></td><td><router-link to="/docs/hr-service-agent/background">四、需求背景</router-link></td></tr>
          <tr><td><strong>一次提问怎么被处理</strong></td><td>6.1 总链路</td></tr>
          <tr><td><strong>一句话怎么分到五类</strong></td><td>6.2 域判定</td></tr>
          <tr><td><strong>薪酬能查什么、怎么证明</strong></td><td>6.3 薪酬：查与证</td></tr>
          <tr><td><strong>请假 / 调班 / 离职 / 特殊联系怎么答</strong></td><td>6.4 – 6.7</td></tr>
          <tr><td><strong>哪些话不能说、五类都受什么约束</strong></td><td>6.8 五类共用规则</td></tr>
          <tr><td><strong>员工不服怎么办</strong></td><td>6.9 争议升级与工单</td></tr>
          <tr><td><strong>界面长什么样</strong></td><td>6.10 移动端界面与人事侧</td></tr>
          <tr><td><strong>各岗位现在用哪些薪酬项</strong></td><td>7.2 客户经理清单 / 7.3 全职推拿师清单 / 7.4 非全推拿师清单</td></tr>
          <tr><td><strong>某个名词是什么意思</strong></td><td><router-link to="/docs/hr-service-agent/notes">三、文档说明</router-link></td></tr>
          <tr><td><strong>还有哪些没定</strong></td><td><router-link to="/docs/hr-service-agent/appendix">7.1 待决事项</router-link></td></tr>
        </tbody>
      </table>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../docs/components/DocShell.vue'
import { hrServiceAgentChapters } from '../../docs/hrServiceAgentChapters.js'

const chapters = hrServiceAgentChapters

const tocItems = [
  { id: 'ha-nav', label: '章节导航' },
  { id: 'ha-how', label: '怎么读' }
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
  font-size: 12px; font-weight: 600; color: hsl(var(--primary));
  background: hsl(var(--primary) / 0.1);
  font-variant-numeric: tabular-nums;
}
.chapter-card-body { flex: 1; min-width: 0; }
.chapter-card-title { font-size: 14px; font-weight: 600; margin-bottom: 4px; }
.chapter-card-desc { font-size: 12px; line-height: 1.6; color: hsl(var(--muted-foreground)); }
.chapter-card-arrow { flex-shrink: 0; color: hsl(var(--muted-foreground)); font-size: 12px; }
</style>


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

