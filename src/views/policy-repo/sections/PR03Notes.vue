<template>
  <DocShell
    :toc-items="tocItems"
    title="三、文档说明"
    subtitle="资料条目 / 版本 / 加工状态 / 生效版本 四组共用名词"
    version="v1.0"
    date="2026-12-02"
    :breadcrumbs="breadcrumbs"
  >
    <div id="pr-notes" class="section">
      <div class="section-header">
        <h2>文档说明</h2>
        <DocCopyButton section-id="pr-notes" />
      </div>
      <p class="doc-p">跨章节共用名词，全文同一口径，不另行解释。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">名词</th><th>解释</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>资料组</strong></td>
            <td>仓库的管理单位：一个政策主题一组（如「住宿获豆政策」「客次提成规则」）。组持有标题与挂载（显示名薪酬项 / 场景域），组下挂多个内容；组状态 = 组内最落后的内容状态</td>
          </tr>
          <tr>
            <td><strong>内容</strong></td>
            <td>组内的最小生效单位，多形态：富文本 / 文件 / 图片 / 表格。每个内容独立版本、独立留痕、独立加工 —— 同一组里正文已是新版而附件还在索引中，是正常状态</td>
          </tr>
          <tr>
            <td><strong>版本</strong></td>
            <td>内容的一次完整快照。维护动作（新增 / 更新 / 停用 / 恢复）产生新版本，历史版本留痕只读；应答引用的「命中依据」指向当时生效的版本</td>
          </tr>
          <tr>
            <td><strong>维护留痕</strong></td>
            <td>每个内容的完整动作记录：谁、何时、什么动作、备注。只增不改不删 —— 留痕是制度行为，不是日志</td>
          </tr>
          <tr>
            <td><strong>加工</strong></td>
            <td>内容进入 Agent 知识面的工序：切分 → 向量化 → 建索引。文件 / 图片同样要加工（抽取可检索文本）。更新后的内容必须重新加工，加工期间新内容不在知识面里</td>
          </tr>
          <tr>
            <td><strong>加工状态</strong></td>
            <td>内容的当前加工进度，三态：<strong>待索引</strong>（有新版本等待加工）/ <strong>索引中</strong>（正在加工）/ <strong>已索引</strong>（加工完成，对 Agent 可用）。维护侧只读，由系统推进</td>
          </tr>
          <tr>
            <td><strong>生效版本</strong></td>
            <td>内容中「状态 = 已索引」的最新版本。同一时刻一条内容至多一个生效版本；生效版本对 Agent 可用，是应答引用的依据</td>
          </tr>
          <tr>
            <td><strong>生效语义</strong></td>
            <td>内容对 Agent 生效的定义：<strong>被向量化、进入知识面、可被检索使用</strong>。内容更新本身不生效 —— 更新只改仓库，生效要等加工完成</td>
          </tr>
          <tr>
            <td><strong>索引滞后期</strong></td>
            <td>内容更新后到新版本加工完成之间的窗口。滞后期内旧版本仍是生效版本，Agent 照旧回答 —— 不是故障，是口径（见 6.3）</td>
          </tr>
          <tr>
            <td><strong>挂载</strong></td>
            <td>资料组与显示名薪酬项（或场景域）的关联关系，组级持有。员工问到某挂载对象时，该组全部已索引内容都可能被检索到 —— 挂载决定知识面的边界；改挂载 = 组内内容全部回落重加工</td>
          </tr>
          <tr>
            <td><strong>显示名</strong></td>
            <td>员工与工资条使用的薪酬项名称。仓库挂载一律用显示名；内部名与策略模板名不进仓库（与围墙同一口径）</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>敏感裁剪</strong>沿用围墙口径（不在场不是藏着）：敏感段落在维护侧就不进仓库，本文档 6.5 只写落地方式，不重复定义。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'pr-notes', label: '三、文档说明' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '政策资料仓库', to: '/docs/policy-repo' },
  { label: '三、文档说明' }
]
</script>

<style scoped src="./doc-base.css"></style>
