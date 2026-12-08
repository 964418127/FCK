<template>
  <DocShell
    :toc-items="tocItems"
    title="六、功能详细说明"
    subtitle="资料列表 / 详情与留痕 / 加工与生效 / 挂载与分类 / 敏感裁剪"
    version="v1.0"
    date="2026-12-02"
    :breadcrumbs="breadcrumbs"
  >
    <div id="pr-6" class="section">
      <div class="section-header">
        <h2>功能详细说明</h2>
        <DocCopyButton section-id="pr-6" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>Web 端 → 政策资料仓库</div>
      <p class="doc-p">
        Web 端维护功能，五个功能块。维护角色按各域文档约定（薪酬侧为薪酬资料的第一责任方），
        界面不区分域 —— 域的差异只体现在挂载标签上。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">节</th><th>回答什么问题</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>6.1</strong></td><td>资料列表：全部条目一屏看全</td></tr>
          <tr><td><strong>6.2</strong></td><td>资料详情与维护留痕：谁改的、什么时候改的</td></tr>
          <tr><td><strong>6.3</strong></td><td>加工状态与生效口径：Agent 用上没有</td></tr>
          <tr><td><strong>6.4</strong></td><td>挂载与分类：资料怎么组织</td></tr>
          <tr><td><strong>6.5</strong></td><td>敏感裁剪：什么内容不进仓库</td></tr>
        </tbody>
      </table>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'pr-6', label: '六、功能详细说明' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '政策资料仓库', to: '/docs/policy-repo' },
  { label: '六、功能详细说明' }
]
</script>

<style scoped src="./doc-base.css"></style>
