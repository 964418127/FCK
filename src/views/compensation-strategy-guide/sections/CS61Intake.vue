<template>
  <DocShell
    :toc-items="tocItems"
    title="6.1 接住什么：两个数据对象与一条边界"
    subtitle="上游交出两个数，薪酬侧只接数、不重算金额"
    version="v0.1"
    date="2026-12-16"
    :breadcrumbs="breadcrumbs"
  >
    <div id="cs-61" class="section">
      <div class="section-header">
        <h2>6.1 接住什么：两个数据对象与一条边界</h2>
        <DocCopyButton section-id="cs-61" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>不涉及页面操作 —— 这是薪酬侧的<strong>输入契约</strong>：数仓落两个数据对象，薪酬侧读取后进入 6.2 的配置</div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>薪酬引擎的职责是<strong>取值计算</strong> —— 它拿到的输入不是流程、是两个数。
        本节把这两个数是什么、薪酬侧接到哪一步为止定死。
      </div>

      <div class="h4sub">6.1.1 上游交出什么</div>
      <p class="doc-p">数仓落两个数据对象，每个都带<strong>工号</strong>与<strong>实际离职日期</strong>，薪酬侧按这两个字段认人、判「上月内离职」。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 60px;">#</th><th style="width: 200px;">数据对象</th><th style="width: 160px;">取值来源</th><th>薪酬侧怎么用</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>①</td>
            <td><strong>协商的一次性现金</strong></td>
            <td>离职流程（人事录入）</td>
            <td>配成「协商一次性现金」薪酬项，按条件取值读金额；默认 0、不许为负 —— 薪酬侧<strong>不重算</strong>这个数</td>
          </tr>
          <tr>
            <td>②</td>
            <td><strong>走补偿金通道的常乐豆余额</strong></td>
            <td>常乐豆系统 / 薪酬结算，5 日冻结后取冻结值</td>
            <td>配成「常乐豆结转补偿金」薪酬项；仅当「豆出口 = 并入一次性补偿金」时才生成那一项</td>
          </tr>
        </tbody>
      </table>
      <div class="note warn-note">
        <strong>豆出口决定②进不进：</strong>常乐豆余额有两个出口 ——「并入一次性补偿金」或「并入当期薪金」（默认后者）。
        只有选了前者的那部分豆才走补偿金通道进数据对象②；走后者的豆由薪酬系统按余额自动结转进当期薪金，不进补偿金单。
      </div>

      <div class="h4sub">6.1.2 薪酬侧接到哪一步为止</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 190px;">动作</th><th style="width: 110px;">薪酬侧做不做</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>读两个数据对象</strong></td><td><span class="tag-must">做</span></td><td>按工号 + 实际离职日期读进来</td></tr>
          <tr><td><strong>配薪酬项 / 扣减项</strong></td><td><span class="tag-must">做</span></td><td>配「表名.列名」+ 条件（6.2）</td></tr>
          <tr><td><strong>新增补偿金个税系统项</strong></td><td><span class="tag-must">做</span></td><td>独立计税规则（6.2）</td></tr>
          <tr><td><strong>配发放策略</strong></td><td><span class="tag-must">做</span></td><td>基础配置 / 分组映射 / 发放配置（6.3）</td></tr>
          <tr><td><strong>按条件取值算钱、组单</strong></td><td><span class="tag-must">做</span></td><td>两数相加减个税（6.4）</td></tr>
          <tr><td><strong>产出补偿金单</strong></td><td><span class="tag-must">做</span></td><td>单据类型「补偿金单」，人员明细按类型拆行可见（6.5）</td></tr>
          <tr><td><strong>重算 / 协商离职金额</strong></td><td><span class="tag-opt">不做</span></td><td>金额在离职侧定，薪酬侧不重算</td></tr>
          <tr><td><strong>报税 / 付款 / 计提</strong></td><td><span class="tag-opt">不做</span></td><td>属财税 / 资金下游</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>接住 ≠ 重算：</strong>薪酬侧拿到的是「已经定好的金额」，做的是「把它按条件取出来、配成项、算进单据」。
        一旦薪酬侧开始重算离职金额，就和离职侧产生两本账 —— 这是本场景最硬的边界。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'cs-61', label: '6.1 接住什么：两个数据对象与一条边界' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/compensation-strategy' },
  { label: '六、功能详细说明', to: '/docs/compensation-strategy/features' },
  { label: '6.1 接住什么' }
]
</script>

<style scoped src="./doc-base.css"></style>
