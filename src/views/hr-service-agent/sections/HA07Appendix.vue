<template>
  <DocShell
    :toc-items="tocItems"
    title="七、附录：已拍板与待决"
    subtitle="已拍板口径 + 六条挂起事项（归属方 + 卡在哪）+ 三岗位薪酬项底账"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-07-1" class="section">
      <div class="section-header">
        <h2>已拍板口径</h2>
        <DocCopyButton section-id="ha-07-1" />
      </div>
      <table class="data-table">
        <thead><tr><th style="width: 230px;">口径</th><th>内容</th></tr></thead>
        <tbody>
          <tr><td><strong>五类平级</strong></td><td>五类场景没有主次，各成一章；不存在「主场景 + 附属场景」</td></tr>
          <tr><td><strong>三个出口</strong></td><td>当场答复 / 事务单 / 薪酬工单，没有第四条路</td></tr>
          <tr><td><strong>额度只有两类</strong></td><td>薪酬工单 2 次/月、特殊联系 1 次/月；其余三类不设墙</td></tr>
          <tr><td><strong>会话 30 分钟</strong></td><td>无工单按末次咨询、有工单按结案起；未结案不掐断</td></tr>
          <tr><td><strong>退出三选一</strong></td><td>继续对话 / 直接退出 / 结束并退出，不强迫结束</td></tr>
          <tr><td><strong>离职不算结算</strong></td><td>只交付事实与日期，结算属离职流程模块（6.6.2）</td></tr>
        </tbody>
      </table>
    </div>
    <div id="ha-07-2" class="section">
      <div class="section-header">
        <h2>待决事项</h2>
        <DocCopyButton section-id="ha-07-2" />
      </div>
      <p class="doc-p">
        以下六条不在本版拍板，<strong>挂起并写明卡在哪</strong>。正文中这些内容一律不写。
      </p>
      <table class="data-table">
        <thead><tr><th style="width: 190px;">事项</th><th style="width: 130px;">归属方</th><th>卡在哪</th></tr></thead>
        <tbody>
          <tr><td><strong>入口名称与载体</strong></td><td>渠道规划</td><td>暂定「人事服务」；挂企业微信 / 小程序 / App 取决于登录态打通方式</td></tr>
          <tr><td><strong>事务单的落地归属</strong></td><td>研发</td><td>走事件编排还是独立单据系统，待技术方案</td></tr>
          <tr><td><strong>常乐豆明细口径</strong></td><td>薪酬侧</td><td>明细是否可从账户级开放到条目级，需重评合规与风险</td></tr>
          <tr><td><strong>代扣金额的数据对接</strong></td><td>研发 + 薪酬侧</td><td>社保公积金代扣数据从哪取、更新频率，待确认</td></tr>
          <tr><td><strong>IM 直聊拦截的实现归属</strong></td><td>研发</td><td>IM 平台侧配置还是事件编排侧实现，待确认</td></tr>
          <tr><td><strong>工单流转的落地归属</strong></td><td>研发</td><td>同事务单，走哪套系统待定</td></tr>
        </tbody>
      </table>
    </div>
    <div id="ha-07-3" class="section">
      <div class="section-header">
        <h2>薪酬项底账</h2>
        <DocCopyButton section-id="ha-07-3" />
      </div>
      <p class="doc-p">
        三个岗位的现行薪酬项清单。这三张表是 6.2 域判定的依据，也是 6.3.3 逐项定作答深度的依据。
        <strong>表内容沿用既有口径，本版未改</strong>。
      </p>
      <table class="data-table">
        <thead><tr><th style="width: 190px;">岗位</th><th style="width: 110px;">项数</th><th>口径来源</th></tr></thead>
        <tbody>
          <tr><td><strong>全职客户经理</strong></td><td>现金 34 项</td><td>收入 V69 现行薪酬项</td></tr>
          <tr><td><strong>全职推拿师</strong></td><td>现金 14 项</td><td>三模板同显示名合并</td></tr>
          <tr><td><strong>非全推拿师</strong></td><td>现金 22 项</td><td>策略「9 月及以后非全收入」，全部现金、无常乐豆</td></tr>
        </tbody>
      </table>
      <div class="note">
        完整逐项清单暂沿用旧文档《人事服务 Agent》附录 7.2–7.4，本版待迁移。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'ha-07-1', label: '已拍板口径' },
  { id: 'ha-07-2', label: '待决事项' },
  { id: 'ha-07-3', label: '薪酬项底账' },
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '七、附录' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
</style>
