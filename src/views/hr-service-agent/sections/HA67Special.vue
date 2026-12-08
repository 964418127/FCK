<!-- 人事服务 Agent2 · 6.7 特殊联系 -->
<template>
  <DocShell
    :toc-items="tocItems"
    title="6.7 特殊联系"
    subtitle="唯一可自由描述的通道：月限 1 次，只做收件与转交"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-67" class="section">
      <div class="section-header">
        <h2>特殊联系</h2>
        <DocCopyButton section-id="ha-67" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>移动端 → 人事 → 人事服务 → 说「我有个别的事想找人事」</div>
      <p class="doc-p">
        特殊联系用来接住前四类都不覆盖的事。它是五类里<strong>唯一允许员工自由描述（含图片）</strong>的通道，
        因此单独限次：<strong>每月 1 次</strong>，进入场景即把剩余次数告诉员工。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgSpecial, label: '进入特殊联系：提示本月剩余次数与可发内容（含图片）' }
      ]" />
    </div>

    <div id="ha-67-what" class="section">
      <div class="section-header">
        <h4>6.7.1 只说明三件事</h4>
        <DocCopyButton section-id="ha-67-what" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">维度</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>能答</strong></td>
            <td>只说明三件事：<strong>本月还剩几次</strong>、<strong>可以发什么</strong>（文字 + 图片）、<strong>提交后会发生什么</strong>（人事接受后开新通道）</td>
          </tr>
          <tr>
            <td><strong>不能答</strong></td>
            <td><strong>不做任何实质解答</strong> —— 问题内容不可枚举，Agent 一律不猜、不解读、不建议。<strong>连「你这个可能属于 XX 类」都不说</strong></td>
          </tr>
          <tr>
            <td><strong>转人事条件</strong></td>
            <td>员工点提交即转，无前置判定</td>
          </tr>
          <tr>
            <td><strong>带什么过去</strong></td>
            <td><strong>员工原文描述 + 图片 + 提交时间</strong> —— 原文照转，不做归纳改写</td>
          </tr>
        </tbody>
      </table>
      <div class="answer-tpl">
        <span class="at-label">话术骨架</span>
        「特殊联系每月可以提交 <b>1</b> 次（本月还剩 <b>1</b> 次），用来处理前面几类都不覆盖的事。提交后人事会接受咨询，并开一条沟通通道跟你聊。把你遇到的问题说清楚，有截图可以直接发。」
      </div>
    </div>

    <div id="ha-67-noguess" class="section">
      <div class="section-header">
        <h4>6.7.2 为什么连「你可能属于 XX 类」都不说</h4>
        <DocCopyButton section-id="ha-67-noguess" />
      </div>
      <p class="doc-p">
        这一条看着反常 —— 前面 6.2 说判定要准确，这里却禁止猜类别。原因是猜错的代价不对称：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 200px;">如果猜了</th><th>后果</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>猜对</strong></td>
            <td>员工省了一次特殊联系次数 —— 小收益</td>
          </tr>
          <tr>
            <td><strong>猜错</strong></td>
            <td>员工被带去错的通道，问题没解决，<strong>本月唯一一次特殊联系还已经用掉了</strong> —— 大代价</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>6.2 的判定与这里的区别：</strong>6.2 判的是<strong>已经说清楚的话</strong>（「我想请假」→ 请假）；
        这里面对的是<strong>还没说清的事</strong>（「我有个别的事」）。对没听清的事不猜，才是准确。
      </div>
    </div>

    <div id="ha-67-limit" class="section">
      <div class="section-header">
        <h4>6.7.3 为什么限次</h4>
        <DocCopyButton section-id="ha-67-limit" />
      </div>
      <p class="doc-p">
        特殊联系是唯一<strong>无闸门的自由描述通道</strong>：不限次，它就成了「换个说法的 IM 直聊」，
        整个制度设计就被绕过去了（6.8.3 额度表）。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">情况</th><th>处理</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>本月还有次数</strong></td><td>正常受理，提示剩余次数</td></tr>
          <tr><td><strong>本月已用完</strong></td><td>说明本月 1 次已用，<strong>下月 1 日重置</strong>；如果事情紧急，建议直接走前四类中对应的一类</td></tr>
          <tr><td><strong>员工说「就是想跟人聊聊」</strong></td><td>不鼓励用特殊联系聊天 —— 说明这条通道的用途是「提交一件前四类管不了的事」，不是聊天窗口</td></tr>
        </tbody>
      </table>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'
import DocScreens from '../../../docs/components/DocScreens.vue'
import imgSpecial from '../../../docs/assets/pages/sa-60-special.png'

const tocItems = [
  { id: 'ha-67', label: '6.7 特殊联系' },
  { id: 'ha-67-what', label: '6.7.1 只说明三件事' },
  { id: 'ha-67-noguess', label: '6.7.2 为什么不猜类别' },
  { id: 'ha-67-limit', label: '6.7.3 为什么限次' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '六、功能详细说明' },
  { label: '6.7 特殊联系' }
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
