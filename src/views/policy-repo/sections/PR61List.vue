<template>
  <DocShell
    :toc-items="tocItems"
    title="6.1 资料列表"
    subtitle="组卡片 + 组内内容清单：仓库里有什么、Agent 用得上没有，一屏看全"
    version="v1.0"
    date="2026-12-02"
    :breadcrumbs="breadcrumbs"
  >
    <div id="pr-61" class="section">
      <div class="section-header">
        <h2>6.1 资料列表</h2>
        <DocCopyButton section-id="pr-61" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>Web 端 → 人事服务 → <strong>政策资料仓库</strong>（原型 <code>/policy-repo-maintain</code>）</div>
      <p class="doc-p">
        维护侧第一屏。一个政策主题一组，组下放多形态内容；列表回答两个问题：
        <strong>仓库里有什么（组与内容）、Agent 用得上没有（加工状态）</strong>。
      </p>
      <DocScreens
        mode="desktop"
        :images="[
          { src: imgList, label: '组卡片列表：组头挂载标签 + 组状态；内容行有形态 / 加工状态 / 生效版本 / 最近维护 / 操作。统计条：组 4 · 内容 11 · 待索引 2 · 冲突 4 · 已索引 5' }
        ]"
      />
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">区域</th><th style="width: 230px;">页面内容</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>统计条</strong></td><td>组 / 内容 / 待索引 / 索引中 / 冲突 / 已索引</td><td>计数随维护动作实时变；冲突单独计数</td></tr>
          <tr><td><strong>组头</strong></td><td>组名 + 挂载标签 + 组状态 + 两个动作</td><td>组状态 = 组内最落后内容；「+ 内容」「组信息」两个入口</td></tr>
          <tr><td><strong>内容行</strong></td><td>标题 / 形态 / 加工状态 / 生效版本 / 最近维护 / 操作</td><td>标题与文件名可点击预览；未生效显示「v1 → v2 待生效」</td></tr>
          <tr><td><strong>筛选</strong></td><td>搜索（组名或内容标题）+ 挂载下拉</td><td>已选条件以标签显示可移除</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>组状态取最落后：</strong>一个组里有一条没生效，员工就可能问到旧口径 —— 组头直接标最差状态，
        管理视角一眼看到"这个组里还有没生效的东西"（如截图「客次提成规则」组挂「待索引」）。
      </div>
    </div>

    <div id="pr-61-actions" class="section">
      <div class="section-header">
        <h3>6.1.1 新增与编辑</h3>
      </div>
      <p class="doc-p">
        新增组、组内新增内容、编辑内容三个动作，抽屉表单共用一套：<strong>标题 → 形态 → 内容 → 备注 → 敏感确认</strong>。
      </p>
      <DocScreens
        mode="desktop"
        :images="[
          { src: imgNewGroup, label: '新增资料组：组名 + 多选挂载（显示名薪酬项 / 场景）；挂载决定知识面边界' },
          { src: imgNewItem, label: '组内新增内容：形态四选一（富文本 / 文件 / 图片 / 表格）；敏感确认必勾才能保存' }
        ]"
      />
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">动作</th><th style="width: 230px;">表单要素</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>新增资料组</strong></td><td>组名 + 多选挂载</td><td>挂载选显示名薪酬项或场景；建好后再往里加内容</td></tr>
          <tr><td><strong>新增内容</strong></td><td>标题 + 形态 + 内容 + 备注 + 敏感确认</td><td>保存产生 v1，加工状态「待索引」进队列</td></tr>
          <tr><td><strong>编辑</strong></td><td>同新增表单，带出当前值</td><td>保存产生新版本；状态回落「待索引」，生效版本不变</td></tr>
          <tr><td><strong>停用 / 恢复</strong></td><td>内容行操作列</td><td>停用即时退出知识面；恢复重新进加工队列</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>敏感确认必勾才能保存：</strong>敏感段落在维护侧就不进仓库（围墙第二道，见 6.5）——
        勾选是维护动作的一部分，不是事后清洗。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'
import DocScreens from '../../../docs/components/DocScreens.vue'
import imgList from '../../../docs/assets/pages/pr-01-list.png'
import imgNewGroup from '../../../docs/assets/pages/pr-06-newgroup.png'
import imgNewItem from '../../../docs/assets/pages/pr-07-newitem.png'

const tocItems = [
  { id: 'pr-61', label: '6.1 资料列表' },
  { id: 'pr-61-actions', label: '新增与编辑', indent: true }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '政策资料仓库', to: '/docs/policy-repo' },
  { label: '六、功能详细说明' },
  { label: '6.1 资料列表' }
]
</script>

<style scoped src="./doc-base.css"></style>
