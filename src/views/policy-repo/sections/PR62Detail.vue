<template>
  <DocShell
    :toc-items="tocItems"
    title="6.2 维护留痕与冲突详情"
    subtitle="版本时间线：谁、何时、什么动作；冲突详情：冲突源 + 片段对比"
    version="v1.0"
    date="2026-12-02"
    :breadcrumbs="breadcrumbs"
  >
    <div id="pr-62" class="section">
      <div class="section-header">
        <h2>6.2 维护留痕与冲突详情</h2>
        <DocCopyButton section-id="pr-62" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>资料列表 → 内容行操作列 → <strong>留痕</strong> / <strong>解决冲突</strong></div>
      <p class="doc-p">
        两个抽屉：<strong>留痕</strong>是每条内容的完整历史（应答出争议来这里对账）；
        <strong>冲突详情</strong>是状态为冲突的内容呈现冲突源与片段对比的地方。
      </p>
    </div>

    <div id="pr-62-history" class="section">
      <div class="section-header">
        <h3>6.2.1 维护留痕（版本时间线）</h3>
      </div>
      <DocScreens
        mode="desktop"
        :images="[
          { src: imgHistory, label: '留痕抽屉：基本信息（形态 / 加工状态 / 生效版本 / 已停用标签）+ 生效版本内容 + 版本时间线。图中旧版住宿补贴 v2「停用」置红、v1 标「生效版本」——停用从知识面退出但留痕完整' }
        ]"
      />
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">区域</th><th style="width: 230px;">页面内容</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>基本信息</strong></td><td>形态 / 加工状态 / 生效版本 / 停用标签</td><td>停用的内容带灰色「已停用」标签</td></tr>
          <tr><td><strong>生效版本内容</strong></td><td>正文摘录或文件名</td><td>只展示此刻 Agent 在用的那版</td></tr>
          <tr><td><strong>版本时间线</strong></td><td>动作标签 + 版本号 + 备注 + 谁·何时</td><td>人员按「姓名 · 工号」；倒序，只增不改不删</td></tr>
        </tbody>
      </table>
    </div>

    <div id="pr-62-conflict" class="section">
      <div class="section-header">
        <h3>6.2.2 冲突详情（冲突源 + 片段对比）</h3>
      </div>
      <p class="doc-p">
        同一份文件不存在冲突（同名同内容就是同一份资料，重复挂载仅提示）；冲突是<strong>不同的文件 / 内容</strong>
        对同一政策点给出<strong>不一致的口径片段</strong>。冲突详情把全部冲突源逐个列出，每处给片段对比。
      </p>
      <DocScreens
        mode="desktop"
        :images="[
          { src: imgConflict, label: '冲突详情（跨组）：冲突源 1 · 跨组 · 对方「单日标准调整通知原文」· 标「口径不一致」；片段并排——本份与对方各是什么文件；怎么处理三行指路' }
        ]"
      />
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">区域</th><th style="width: 230px;">页面内容</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>冲突横幅</strong></td><td>冲突源数量 + 范围 + 未生效语义</td><td>冲突期间本内容未生效，Agent 按此前已生效版本应答</td></tr>
          <tr><td><strong>冲突源区块</strong></td><td>对方标题 + 所属组 + 范围标签 + 类型标签</td><td>多源逐个列；范围标「组内 / 跨组」</td></tr>
          <tr><td><strong>片段对比</strong></td><td>本份片段 vs 对方片段并排</td><td>文件取文件名、文本取正文摘录——冲突的是口径片段</td></tr>
          <tr><td><strong>怎么处理</strong></td><td>更新这份 / 更新对方 / 不再适用</td><td>指路不代做——全是列表里的正常动作</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>冲突期间的应答：</strong>本内容视为未生效，Agent 按<strong>此前已生效的版本</strong>应答 ——
        应答不受冲突影响，存疑的新内容被挡在知识面外。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'
import DocScreens from '../../../docs/components/DocScreens.vue'
import imgHistory from '../../../docs/assets/pages/pr-04-history.png'
import imgConflict from '../../../docs/assets/pages/pr-03-conflict.png'

const tocItems = [
  { id: 'pr-62', label: '6.2 留痕与冲突详情' },
  { id: 'pr-62-history', label: '维护留痕', indent: true },
  { id: 'pr-62-conflict', label: '冲突详情', indent: true }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '政策资料仓库', to: '/docs/policy-repo' },
  { label: '六、功能详细说明' },
  { label: '6.2 维护留痕与冲突详情' }
]
</script>

<style scoped src="./doc-base.css"></style>
