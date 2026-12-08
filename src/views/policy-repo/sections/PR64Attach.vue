<template>
  <DocShell
    :toc-items="tocItems"
    title="6.4 挂载与分类"
    subtitle="按显示名薪酬项与场景域挂载，一类一档"
    version="v1.0"
    date="2026-12-02"
    :breadcrumbs="breadcrumbs"
  >
    <div id="pr-64" class="section">
      <div class="section-header">
        <h2>挂载与分类</h2>
        <DocCopyButton section-id="pr-64" />
      </div>
      <p class="doc-p">
        挂载决定知识面的边界：员工问到某个薪酬项 / 某个场景域时，Agent 只能检索到挂载在其下的资料。
        挂载错了，要么答不出（该挂的没挂）、要么串域（不该挂的挂了）。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 180px;">条目</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>挂载对象</strong></td>
            <td>两个维度可任选、可叠加：<strong>显示名薪酬项</strong>（如「客次提成」「住宿获豆」）与
                <strong>场景域</strong>（薪酬 / 请假 / 调班顶班 / 离职 / 特殊联系）</td>
          </tr>
          <tr>
            <td><strong>只用显示名</strong></td>
            <td>与围墙同一口径：内部名、策略 / 模板名不进仓库 —— 挂载下拉里就不存在这些名字，不是选了再隐藏</td>
          </tr>
          <tr>
            <td><strong>一类一档</strong></td>
            <td>一条资料一个主题（如「住宿获豆政策」），不把多个政策塞进一篇文档 —— 检索粒度越细，答得越准</td>
          </tr>
          <tr>
            <td><strong>一档多挂</strong></td>
            <td>一份政策可同时挂多个对象（如「通用补贴说明」挂薪酬域 + 离职域）—— 内容只存一份，挂载是引用关系</td>
          </tr>
          <tr>
            <td><strong>挂载变更 = 更新</strong></td>
            <td>修改挂载按「更新」处理：产生新版本 + 留痕 + 加工状态回落 —— 挂载影响知识面边界，与改内容同级</td>
          </tr>
        </tbody>
      </table>
      <table class="data-table" style="margin-top: 16px;">
        <thead>
          <tr><th style="width: 200px;">各域挂什么（由域文档声明）</th><th>现状</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>薪酬域</strong></td><td>住宿获豆政策、客次提成规则说明、补贴说明等 —— 清单见人事服务 v1 附录 / v2 6.3.1.2</td></tr>
          <tr><td><strong>请假域</strong></td><td>假期制度说明、审核界线文案 —— 随第 2 段减量拆解补挂载清单</td></tr>
          <tr><td><strong>其他域</strong></td><td>调班顶班 / 离职 / 特殊联系的制度说明，随各自场景拆解逐步挂载</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>仓库与域文档的分工：</strong>仓库提供挂载能力（两个维度 + 一类一档）；
        各域文档声明"本域挂哪些资料"。域文档没声明的，仓库里不该出现 —— 挂载清单是域文档的职责，仓库不越界替域做决定。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'pr-64', label: '6.4 挂载与分类' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '政策资料仓库', to: '/docs/policy-repo' },
  { label: '六、功能详细说明' },
  { label: '6.4 挂载与分类' }
]
</script>

<style scoped src="./doc-base.css"></style>
