<!-- 人事服务 Agent2 · 6.5 调班顶班 -->
<template>
  <DocShell
    :toc-items="tocItems"
    title="6.5 调班顶班"
    subtitle="人事协调排班：要素收齐转人事，不判断可行性"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-65" class="section">
      <div class="section-header">
        <h2>调班顶班</h2>
        <DocCopyButton section-id="ha-65" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>移动端 → 人事 → 人事服务 → 说「我这周六的班想调一下」</div>
      <p class="doc-p">
        调班顶班需要人事协调排班，<strong>Agent 完全不碰排班结论</strong>：不判断能不能调成、不说「这个应该可以」。
        它只做两件事 —— 把口语需求整理成可办理的事项，转给人事。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgShift, label: '说明调班需求：Agent 整理成事项，问清哪天与哪天对调' }
      ]" />
    </div>

    <div id="ha-65-what" class="section">
      <div class="section-header">
        <h4>6.5.1 能答什么、不能答什么</h4>
        <DocCopyButton section-id="ha-65-what" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">维度</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>能答</strong></td>
            <td>把口语需求<strong>整理成可办理的事项</strong>（哪天和哪天对调、调哪一段、原因）；告知「这类要人事协调排班」；告知通道只聊本次调班</td>
          </tr>
          <tr>
            <td><strong>不能答</strong></td>
            <td><strong>不判断能不能调成</strong>（涉及门店排班与名额冲突，Agent 不碰排班结论）；不承诺协调结果；不代替员工跟对方班次的人沟通</td>
          </tr>
          <tr>
            <td><strong>转人事条件</strong></td>
            <td>要素收齐即转（不需要员工再确认一遍）</td>
          </tr>
          <tr>
            <td><strong>与排班模块的关系</strong></td>
            <td>排班与换班在排班模块内完成；本产品只做<strong>入口与转交</strong>，不重建排班逻辑</td>
          </tr>
        </tbody>
      </table>
      <div class="answer-tpl">
        <span class="at-label">话术骨架</span>
        「调班 / 顶班需要人事协调排班。你想把 <b>11-28 下午</b> 和 <b>周日</b> 对调 —— 我把这个整理成事项转给人事，接单后会开一条通道跟你对接，通道只聊这次调班。」
      </div>
    </div>

    <div id="ha-65-fields" class="section">
      <div class="section-header">
        <h4>6.5.2 要收齐哪些要素</h4>
        <DocCopyButton section-id="ha-65-fields" />
      </div>
      <p class="doc-p">
        要素收不齐，人事拿到手还得回头问一遍 —— 那就失去转交的意义了。四项必收：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">要素</th><th style="width: 220px;">说明</th><th>例子</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>原班次</strong></td><td>要调出去的那一班：日期 + 时段</td><td>11-28 下午班</td></tr>
          <tr><td><strong>目标班次</strong></td><td>换成哪一班：日期 + 时段（顶班则写「找人顶」）</td><td>与周日对调</td></tr>
          <tr><td><strong>原因</strong></td><td>员工自己说的原因，原话带上，不做归纳</td><td>「家里有事」</td></tr>
          <tr><td><strong>是否已协商</strong></td><td>有没有先跟对方班次的人沟通过</td><td>已问过，对方同意</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么「是否已协商」必收：</strong>人事协调的第一步就是问这个 —— 员工已经谈好的，
        人事只需确认；没谈的，人事要重新找人。这一项决定了人事的工作量，不该由人事再问一遍。
      </div>
    </div>

    <div id="ha-65-nonfull" class="section">
      <div class="section-header">
        <h4>6.5.3 非全推拿师的主路径</h4>
        <DocCopyButton section-id="ha-65-nonfull" />
      </div>
      <p class="doc-p">
        非全推拿师<strong>没有请假概念</strong>（按班次签约、按班次结算），排班取消与报备主要走这一类。
        措辞上要注意：用「<strong>调班 / 取消班次</strong>」，不用「请假」。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgTicket, label: '转给人事：事由已带过去，接单后开通道对接' }
      ]" />
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">岗位</th><th>这次要办的事归哪类</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>全职推拿师 / 全职客户经理</strong></td><td>临时来不了 → 请假（6.4）；想换班 → 调班顶班</td></tr>
          <tr><td><strong>非全推拿师 / 非全客户经理</strong></td><td>来不了 → <strong>取消班次</strong>（走调班顶班）；想换班 → 调班顶班</td></tr>
        </tbody>
      </table>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'
import DocScreens from '../../../docs/components/DocScreens.vue'
import imgShift from '../../../docs/assets/pages/sa-50-shift.png'
import imgTicket from '../../../docs/assets/pages/sa-51-shift-ticket.png'

const tocItems = [
  { id: 'ha-65', label: '6.5 调班顶班' },
  { id: 'ha-65-what', label: '6.5.1 能答与不能答' },
  { id: 'ha-65-fields', label: '6.5.2 要素清单' },
  { id: 'ha-65-nonfull', label: '6.5.3 非全主路径' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '六、功能详细说明' },
  { label: '6.5 调班顶班' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
</style>

<style scoped>
.answer-tpl { margin: 10px 0 4px; padding: 10px 12px; background: #fdf7f9; border-left: 3px solid #f0d5dc; border-radius: 4px; font-size: 12.5px; line-height: 1.7; color: #5f5e5a; }
.at-label { display: inline-block; font-size: 11px; font-weight: 600; color: #a40035; margin-right: 6px; }
.answer-tpl b { color: #a40035; font-weight: 500; }
</style>
