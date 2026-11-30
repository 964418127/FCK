<template>
  <DocShell
    :toc-items="tocItems"
    title="6.5 产品入口、使用链路与人工出口"
    subtitle="单独入口【薪酬咨询助手】（暂定名）；进入即锁定本人；IM 单向通道控制；会话保留与结束"
    version="v2.8"
    date="2026-11-30"
    :breadcrumbs="breadcrumbs"
  >
    <div id="sa-65-entry" class="section">
      <div class="section-header">
        <h2>产品入口</h2>
        <DocCopyButton section-id="sa-65-entry" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">项</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>入口形态</strong></td>
            <td>单独入口，不嵌在任何业务页面里 —— 员工从一个独立的【薪酬咨询助手】进入对话</td>
          </tr>
          <tr>
            <td><strong>名称</strong></td>
            <td>暂定「薪酬咨询助手」，对外名称上线前以渠道规划为准（挂 7.1 待决）</td>
          </tr>
          <tr>
            <td><strong>进入即锁定本人</strong></td>
            <td>围墙①在入口处就生效：登录态带入员工身份，查询对象不可选择、不可更改（6.2）</td>
          </tr>
          <tr>
            <td><strong>载体</strong></td>
            <td>不进本文档：挂在企业微信 / 员工端小程序 / App 取决于渠道规划与登录态打通方式（7.1 待决）</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么单独入口：</strong>查询求证是一个完整动作 —— 员工带着疑问进来、带着答案或人工出口离开；
        单独入口让「咨询」与「查数」分开，也避免 Agent 的对话混进业务页面形成误导。
      </div>
    </div>

    <div id="sa-65-flow" class="section">
      <div class="section-header">
        <h2>使用链路</h2>
        <DocCopyButton section-id="sa-65-flow" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">环节</th><th>发生什么</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>① 进入</strong></td><td>员工打开【薪酬咨询助手】，登录态带入身份，查询对象锁定为本人</td></tr>
          <tr><td><strong>② 提问</strong></td><td>自然语言提问，不需要先选类别</td></tr>
          <tr><td><strong>③ 定位与取数</strong></td><td>定位到具体薪酬项（按岗位底账 7.2 – 7.4），走对应取数通道：工资条 / 本人业务事实 / 政策命中值（6.1）</td></tr>
          <tr><td><strong>④ 按深度作答</strong></td><td>按 6.3 分层作答：L1 走完整求证链（6.4）；L2 只报结论；L3 只给账户级三数；层外追问走兜底句</td></tr>
          <tr><td><strong>⑤ 争议处理</strong></td><td>核实后仍不服（含求证后真有出入），进入争议复核流程；是否形成薪酬工单由 Agent 判定（6.6），携带下方条目</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>研发 / 业务对链路的共识：</strong>③④的取数通道、分层与应答口径全部由本文档 6.1 – 6.4 决定，
        Agent 不在链路里自由发挥 —— 口径之外的问题一律走兜底句或人工出口。
      </div>
    </div>

    <div id="sa-65-escape" class="section">
      <div class="section-header">
        <h2>人工出口（即薪酬工单）</h2>
        <DocCopyButton section-id="sa-65-escape" />
      </div>
      <p class="doc-p">
        员工核实后仍不服时（含求证链还原后确有出入的情形），<strong>不存在员工侧的转人工按钮</strong> ——
        转人工即薪酬工单，由 Agent 在复核闸门走完后判定产生（闸门规则见 6.6），员工确认成单后携带以下条目：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">条目</th><th>内容</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>员工</strong></td><td>登录人（系统带入，不需要员工自报）</td></tr>
          <tr><td><strong>工资单编号</strong></td><td>被质疑的那张工资条</td></tr>
          <tr><td><strong>质疑项</strong></td><td>具体的收入项或扣缴项名称 + 期望值 vs 系统核算值</td></tr>
          <tr><td><strong>已查内容</strong></td><td>Agent 已给出的金额、依据与求证还原结果，供人事接手时对账</td></tr>
          <tr><td><strong>员工证据</strong></td><td>取证引导（6.6）收到的描述性说明与截图，与已查内容并列</td></tr>
          <tr><td><strong>预核查报告</strong></td><td>Agent 按求证链重查一遍的复核结果（只复核不判定，判定权在人事）</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>边界：</strong>人工出口是查证的终点、人事排查的起点 —— 不把冲突原样挡回给员工，
        也不在 Agent 里承诺处理结果与时限。求证链「有出入」的情形（6.4）天然携带差异明细，
        是所有转人工里信息最全的一类。
      </div>
    </div>

    <div id="sa-65-im" class="section">
      <div class="section-header">
        <h2>IM 通道控制：员工与人事的单向触达</h2>
        <DocCopyButton section-id="sa-65-im" />
      </div>
      <p class="doc-p">
        现状是 IM 聊天里员工可以随时主动找人事聊 —— 这条通道与本产品的闸门设计冲突：
        员工绕开复核直接找人事，闸门、额度与预核查全部失效。因此把「找人事」从社交行为改造成制度行为：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 190px;">方向</th><th>规则</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>人事 → 员工：可主动</strong></td>
            <td>工单处理中需要核实的、群体性疑问需要兜底告知的，人事主动触达不受限 —— 这是整个体系里保留的兜底口子</td>
          </tr>
          <tr>
            <td><strong>员工 → 人事直聊：不可主动</strong></td>
            <td>IM 侧拦截员工对人事的主动发起；拦截提示引导回【薪酬咨询助手】完成复核，由助手判断是否转人工 —— 与助手侧口径一致，避免 IM 成为后门</td>
          </tr>
          <tr>
            <td><strong>员工侧唯一主动通道</strong></td>
            <td>经事件通道建立的工单沟通，且受工单处理状态限制 —— 工单在途可补充说明，结案即收口（一次答复即结案，6.6）</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>实现归属单列：</strong>本节定的是产品规则；拦截由 IM 平台侧配置实现还是事件编排侧实现，挂 7.1 待决，
        由研发确认后迁入对应技术方案。
      </div>
    </div>

    <div id="sa-65-session" class="section">
      <div class="section-header">
        <h2>咨询会话的保留与结束</h2>
        <DocCopyButton section-id="sa-65-session" />
      </div>
      <p class="doc-p">
        咨询以会话为单位组织。会话不是永久挂着的长聊 —— 有明确的保留时长与结束标准，
        对员工表达为预期管理文案（「咨询记录保留 24 小时」），不是内部机制。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 190px;">规则</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>自动结束基准</strong></td>
            <td>无工单的会话：最后一次咨询起 24 小时后结束；有工单的会话：工单结案起 24 小时后结束</td>
          </tr>
          <tr>
            <td><strong>未结案不掐断</strong></td>
            <td>工单还在处理中的会话不自动结束 —— 争议处理中的沟通不能被时间打断</td>
          </tr>
          <tr>
            <td><strong>继续对话重新计时</strong></td>
            <td>从历史对话继续聊的，保留期从继续的时刻重新起算 24 小时</td>
          </tr>
          <tr>
            <td><strong>打开行为</strong></td>
            <td>进入助手时：有进行中的会话恢复最近一条；没有则进入新对话</td>
          </tr>
          <tr>
            <td><strong>历史对话</strong></td>
            <td>只列已结束的会话；点开是只读查看记录，继续咨询走「继续对话」更新状态 —— 已结束的记录不可在原地续聊，否则「自动结束」形同虚设</td>
          </tr>
        </tbody>
      </table>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'sa-65-entry', label: '产品入口' },
  { id: 'sa-65-flow', label: '使用链路' },
  { id: 'sa-65-escape', label: '人工出口' },
  { id: 'sa-65-im', label: 'IM 通道控制' },
  { id: 'sa-65-session', label: '会话保留与结束' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/salary-agent' },
  { label: '六、功能详细说明' },
  { label: '6.5 产品入口、使用链路与人工出口' }
]
</script>

<style scoped src="./doc-base.css"></style>
