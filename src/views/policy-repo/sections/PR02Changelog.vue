<template>
  <DocShell
    :toc-items="tocItems"
    title="二、变更日志"
    subtitle="首版：维护留痕 + 加工状态 + 生效口径一次定齐"
    version="v1.0"
    date="2026-12-02"
    :breadcrumbs="breadcrumbs"
  >
    <div id="pr-cl" class="section">
      <div class="section-header">
        <h2>变更日志</h2>
        <DocCopyButton section-id="pr-cl" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 100px;">版本</th><th style="width: 110px;">日期</th><th>变更内容</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>v1.0</strong></td>
            <td>2026-12-02</td>
            <td>
              首版。从《人事服务 v1》6.1 与《人事服务 v2》6.3.1.2 的支撑侧表格行独立收口成文档：
              ① 定<strong>生效语义</strong> —— 资料被向量化、可被 Agent 使用才算生效（修订原「维护更新即生效」口径）；
              ② 定<strong>应答口径</strong> —— 员工询问时，照<strong>当前生效版本</strong>回答，索引滞后期内旧版仍是生效版本；
              ③ 定<strong>维护留痕</strong> —— 每条资料记录谁、何时、什么动作、版本演进；
              ④ 定<strong>加工状态</strong> —— 已索引 / 索引中 / 待索引三态，更新后状态回落、加工完成回升，可观察；
              ⑤ 定<strong>Web 端维护功能</strong> —— 列表、详情、维护动作、状态跟踪。
              各场景文档的仓库行同步改为引用本文档。
            </td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>口径变更声明：</strong>原「维护更新即生效」在引入加工状态后修订为
        「<strong>加工完成（被向量化）才对 Agent 生效</strong>」—— 更新动作改变的是仓库里的内容，
        生效改变的是 Agent 知识面，两者隔一道加工工序。变更原因与应答影响见 6.3。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'pr-cl', label: '二、变更日志' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '政策资料仓库', to: '/docs/policy-repo' },
  { label: '二、变更日志' }
]
</script>

<style scoped src="./doc-base.css"></style>
