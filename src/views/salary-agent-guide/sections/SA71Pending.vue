<template>
  <DocShell
    :toc-items="tocItems"
    title="7.1 待决事项"
    subtitle="不在本轮拍板但必须挂起的条目：归属方 + 卡在哪"
    version="v2.8"
    date="2026-11-30"
    :breadcrumbs="breadcrumbs"
  >
    <div id="sa-app" class="section">
      <div class="section-header">
        <h2>待决事项</h2>
        <DocCopyButton section-id="sa-app" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 200px;">条目</th><th>卡在哪</th><th style="width: 130px;">归属</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>入口名称与载体</strong></td>
            <td>入口形态已定（统一入口，暂定名【人事服务】，见 6.5）；待决的是载体选型（企业微信 / 员工端小程序 / App）与对外名称，取决于渠道规划与登录态打通方式</td>
            <td>技术 + 渠道</td>
          </tr>
          <tr>
            <td><strong>事务单的落地归属</strong></td>
            <td>事务单承接已定（五类固定枚举、基于会话预填、人事接单后开聊天通道多轮回复，见 5.2 / 5.3 / 6.5）；事务单数据结构、人事队列页与薪酬工单是否共用，待技术方案定</td>
            <td>技术</td>
          </tr>
          <tr>
            <td><strong>常乐豆明细口径重评</strong></td>
            <td>公司常乐豆去明细化落地后，按新明细口径重新评估 Agent 的开放颗粒度（现行为账户级汇总，6.1）；在明细化定案前不承诺任何明细</td>
            <td>薪酬侧 + 产品</td>
          </tr>
          <tr>
            <td><strong>代扣金额的数据对接</strong></td>
            <td>老系统接口返回的代扣金额，同步到裁剪后数据面的方式与时效</td>
            <td>技术</td>
          </tr>
          <tr>
            <td><strong>IM 直聊拦截的实现归属</strong></td>
            <td>推拿师 / 客户经理不可主动直聊人事的产品规则已定（6.5；总部等其他岗位不受限）；拦截由 IM 平台侧配置实现还是事件编排侧实现，待研发确认后迁入对应技术方案</td>
            <td>技术</td>
          </tr>
          <tr>
            <td><strong>工单流转的落地归属</strong></td>
            <td>薪酬工单承接已定（工单 + Agent 预核查 + 优先级评定 + 人事移动端入口，6.6）；工单数据结构、状态机与 PC 端列表在事件编排或独立模块中落地，待技术方案定</td>
            <td>技术</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>说明：</strong>本文档正文里的口径均已定案；仅上表条目因依赖外部条件（渠道规划、老系统、技术方案归属）
        挂起，定案后迁入对应章节。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'sa-app', label: '7.1 待决事项' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/salary-agent' },
  { label: '七、附录', to: '/docs/salary-agent/appendix' },
  { label: '7.1 待决事项' }
]
</script>

<style scoped src="./doc-base.css"></style>
