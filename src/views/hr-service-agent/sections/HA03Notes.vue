<template>
  <DocShell
    :toc-items="tocItems"
    title="三、文档说明"
    subtitle="跨章节共用名词口径，先在这里定死"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-03-1" class="section">
      <div class="section-header">
        <h2>名词口径</h2>
        <DocCopyButton section-id="ha-03-1" />
      </div>
      <table class="data-table">
        <thead><tr><th style="width: 150px;">名词</th><th>口径</th></tr></thead>
        <tbody>
          <tr><td><strong>五类场景</strong></td><td>薪酬 / 请假 / 调班顶班 / 离职 / 特殊联系 —— 员工找人事的全部事由，<strong>平级</strong>，无主次</td></tr>
          <tr><td><strong>域判定</strong></td><td>判定一句话属于五类里的哪一类。按岗位底账判，硬规则不靠模型猜（6.2）</td></tr>
          <tr><td><strong>岗位底账</strong></td><td>该岗位<strong>现行有哪些薪酬项</strong>的清单（附录 7.2–7.4）。底账之内算薪酬域</td></tr>
          <tr><td><strong>围墙</strong></td><td>数据可见性的硬约束：只能查自己 / 敏感信息不在场 / 只读（6.8.1）</td></tr>
          <tr><td><strong>作答深度</strong></td><td>四层：L1 求证 / L2 结论 / L3 账户级 / L4 不在场（6.8.2）</td></tr>
          <tr><td><strong>求证链</strong></td><td>四步还原：业务事实 → 规则命中 → 计算还原 → 结论判定（6.3.4）</td></tr>
          <tr><td><strong>事务单</strong></td><td>需要人事办、但碰不到钱的单据。进人事队列，接受咨询后开沟通通道</td></tr>
          <tr><td><strong>薪酬工单</strong></td><td>已发放工资的争议单据。受月度额度约束，带预核查报告（6.9）</td></tr>
          <tr><td><strong>通道</strong></td><td>人事接受咨询后开的沟通通道，<strong>只聊本单事由</strong>，结案即收口</td></tr>
          <tr><td><strong>额度</strong></td><td>薪酬工单 2 次/月（成单即扣）；特殊联系 1 次/月（提交即扣）</td></tr>
          <tr><td><strong>业务事实</strong></td><td>本人实际发生的事（接待了几次、上了哪些班），可重取</td></tr>
          <tr><td><strong>政策命中值</strong></td><td>按规则算出的标准值（单价、时薪），非业务事实</td></tr>
        </tbody>
      </table>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'ha-03-1', label: '名词口径' },
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '三、文档说明' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
</style>
