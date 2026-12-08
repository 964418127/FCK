<!--
  人事服务 Agent2 · 6.1 总链路
  一张图看全貌：入口 → 域判定 → 五条路 → 出口。
  后面每节都是这张图上的一段。
-->
<template>
  <DocShell
    :toc-items="tocItems"
    title="6.1 总链路"
    subtitle="一次提问怎么走完：入口 → 域判定 → 五条路 → 出口"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-61" class="section">
      <div class="section-header">
        <h2>总链路</h2>
        <DocCopyButton section-id="ha-61" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>移动端 → 人事 → <strong>人事服务</strong></div>
      <p class="doc-p">
        员工打开就是一个对话框。<strong>提问不需要先选类别</strong>，Agent 自己判定这句话属于五类里的哪一类，
        再决定「能答到什么程度」和「要不要转人事」。整条链路只有四个节点。
      </p>

      <svg viewBox="0 0 680 300" class="doc-svg" role="img" aria-label="总链路：员工提问 → 域判定 → 五类走位 → 出口（自助答复 / 事务单 / 薪酬工单）">
        <defs>
          <marker id="ha-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#8c8c8c" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </marker>
        </defs>

        <rect x="30" y="120" width="88" height="46" rx="8" fill="#F1EFE8" stroke="#B4B2A9" stroke-width="0.5" />
        <text x="74" y="138" text-anchor="middle" font-size="12.5" font-weight="500" fill="#2c2c2a">员工提问</text>
        <text x="74" y="154" text-anchor="middle" font-size="10.5" fill="#6a6a75">自然语言</text>

        <line x1="122" y1="143" x2="152" y2="143" stroke="#8c8c8c" stroke-width="1" marker-end="url(#ha-arr)" />

        <rect x="156" y="112" width="96" height="62" rx="8" fill="#EEEDFE" stroke="#7F77DD" stroke-width="0.5" />
        <text x="204" y="132" text-anchor="middle" font-size="12.5" font-weight="500" fill="#26215C">域判定</text>
        <text x="204" y="147" text-anchor="middle" font-size="10.5" fill="#534AB7">按岗位底账</text>
        <text x="204" y="161" text-anchor="middle" font-size="10.5" fill="#534AB7">硬规则不靠猜</text>

        <line x1="256" y1="143" x2="286" y2="143" stroke="#8c8c8c" stroke-width="1" marker-end="url(#ha-arr)" />

        <rect x="290" y="26" width="150" height="34" rx="6" fill="#FBEAF0" stroke="#D4537E" stroke-width="0.5" />
        <text x="302" y="47" font-size="11.5" fill="#72243E">薪酬 · 查与证</text>

        <rect x="290" y="68" width="150" height="34" rx="6" fill="#E1F5EE" stroke="#1D9E75" stroke-width="0.5" />
        <text x="302" y="89" font-size="11.5" fill="#085041">请假 · 余额与界线</text>

        <rect x="290" y="110" width="150" height="34" rx="6" fill="#E1F5EE" stroke="#1D9E75" stroke-width="0.5" />
        <text x="302" y="131" font-size="11.5" fill="#085041">调班顶班 · 转协调</text>

        <rect x="290" y="152" width="150" height="34" rx="6" fill="#E1F5EE" stroke="#1D9E75" stroke-width="0.5" />
        <text x="302" y="173" font-size="11.5" fill="#085041">离职 · 事实告知</text>

        <rect x="290" y="194" width="150" height="34" rx="6" fill="#E1F5EE" stroke="#1D9E75" stroke-width="0.5" />
        <text x="302" y="215" font-size="11.5" fill="#085041">特殊联系 · 限次收件</text>

        <text x="365" y="248" text-anchor="middle" font-size="10.5" fill="#8c8c8c">五类平级，各成一章（6.3 – 6.7）</text>

        <line x1="444" y1="43" x2="474" y2="120" stroke="#8c8c8c" stroke-width="0.8" marker-end="url(#ha-arr)" />
        <line x1="444" y1="85" x2="474" y2="130" stroke="#8c8c8c" stroke-width="0.8" marker-end="url(#ha-arr)" />
        <line x1="444" y1="127" x2="474" y2="140" stroke="#8c8c8c" stroke-width="0.8" marker-end="url(#ha-arr)" />
        <line x1="444" y1="169" x2="474" y2="150" stroke="#8c8c8c" stroke-width="0.8" marker-end="url(#ha-arr)" />
        <line x1="444" y1="211" x2="474" y2="160" stroke="#8c8c8c" stroke-width="0.8" marker-end="url(#ha-arr)" />

        <rect x="478" y="76" width="172" height="34" rx="6" fill="#EAF3DE" stroke="#639922" stroke-width="0.5" />
        <text x="490" y="97" font-size="11.5" fill="#27500A">① 自助答复（当场给）</text>

        <rect x="478" y="118" width="172" height="34" rx="6" fill="#FAEEDA" stroke="#BA7517" stroke-width="0.5" />
        <text x="490" y="139" font-size="11.5" fill="#633806">② 事务单（转人事）</text>

        <rect x="478" y="160" width="172" height="34" rx="6" fill="#FCEBEB" stroke="#E24B4A" stroke-width="0.5" />
        <text x="490" y="181" font-size="11.5" fill="#501313">③ 薪酬工单（争议）</text>

        <text x="564" y="212" text-anchor="middle" font-size="10.5" fill="#8c8c8c">三个出口</text>
      </svg>
      <p class="arch-cap">图注：五类场景平级进入，只有三个出口 —— 当场答复、转事务单、薪酬争议成单。虚线不出现，因为每一类都有确定的出口。</p>
    </div>

    <div id="ha-61-nodes" class="section">
      <div class="section-header">
        <h4>6.1.1 四个节点各做什么</h4>
        <DocCopyButton section-id="ha-61-nodes" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 110px;">节点</th><th style="width: 300px;">做什么</th><th>关键约束</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>① 入口</strong></td>
            <td>员工打开对话框，登录态带入身份</td>
            <td>查询对象<strong>锁定本人</strong>，不可选择、不可更改（6.8）</td>
          </tr>
          <tr>
            <td><strong>② 域判定</strong></td>
            <td>判定这句话属于五类里的哪一类</td>
            <td><strong>硬规则</strong>：按岗位底账判定，不靠模型猜（6.2）</td>
          </tr>
          <tr>
            <td><strong>③ 五类走位</strong></td>
            <td>按该类的规则决定「答什么、答多深、要不要转」</td>
            <td>薪酬走查证（6.3）；其余四类多数只到告知 + 转（6.4–6.7）</td>
          </tr>
          <tr>
            <td><strong>④ 出口</strong></td>
            <td>当场答复、转事务单、或成薪酬工单</td>
            <td>三个出口之外没有第四条 —— 不存在「找人事聊两句」这条路（6.8）</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div id="ha-61-exits" class="section">
      <div class="section-header">
        <h4>6.1.2 三个出口的边界</h4>
        <DocCopyButton section-id="ha-61-exits" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">出口</th><th style="width: 200px;">什么时候走这个</th><th>产生什么</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>① 自助答复</strong></td>
            <td>Agent 手边有确定答案：本人余额、本人事实、政策命中值、求证链还原结果</td>
            <td>一条答复，当场结束，不留单据</td>
          </tr>
          <tr>
            <td><strong>② 事务单</strong></td>
            <td>需要人事办、但碰不到钱：请假超标准、调班协调、离职手续、特殊联系</td>
            <td>一张单进人事队列，人事接受咨询后开沟通通道（6.4–6.7）</td>
          </tr>
          <tr>
            <td><strong>③ 薪酬工单</strong></td>
            <td>已发放工资的争议，且复核后仍不服</td>
            <td>工单 + 预核查报告，受月度额度约束（6.9）</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么事务单与薪酬工单要分开：</strong>两者风险不同。薪酬争议直接碰钱，必须设闸门防绕过；
        日常事务碰不到钱，拦的成本高于放行。所以前者有额度、有复核；后者不限次、一单一事。
      </div>
    </div>

    <div id="ha-61-read" class="section">
      <div class="section-header">
        <h4>6.1.3 往下怎么读</h4>
        <DocCopyButton section-id="ha-61-read" />
      </div>
      <p class="doc-p">
        这张图上的每一段，后面都有一节对应。按你关心的部分跳读即可：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">想知道</th><th>读哪节</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>怎么判定类别</strong></td><td>6.2 域判定</td></tr>
          <tr><td><strong>薪酬能查到什么、怎么证明</strong></td><td>6.3 薪酬（五节）</td></tr>
          <tr><td><strong>请假 / 调班 / 离职 / 特殊联系各怎么走</strong></td><td>6.4 – 6.7，各一章</td></tr>
          <tr><td><strong>哪些话不能说、五类都受什么约束</strong></td><td>6.8 共用规则</td></tr>
          <tr><td><strong>员工不服怎么办</strong></td><td>6.9 争议升级</td></tr>
          <tr><td><strong>界面长什么样</strong></td><td>6.10 移动端界面</td></tr>
        </tbody>
      </table>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'ha-61', label: '6.1 总链路' },
  { id: 'ha-61-nodes', label: '6.1.1 四个节点' },
  { id: 'ha-61-exits', label: '6.1.2 三个出口' },
  { id: 'ha-61-read', label: '6.1.3 往下怎么读' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '六、功能详细说明' },
  { label: '6.1 总链路' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
</style>

<style scoped>
.doc-svg { width: 100%; height: auto; display: block; margin: 8px 0 4px; }
.arch-cap { font-size: 12px; color: #6a6a75; margin: 4px 0 0; line-height: 1.6; }
</style>
