<template>
  <DocShell
    :toc-items="tocItems"
    title="6.3 发放策略配置：按策略类型只配本类映射"
    subtitle="策略类型为内部枚举（工资 / 常乐豆 / 补偿金）：一条策略只属一类、只挂本类单据，详情只呈现本类映射区"
    version="v0.2"
    date="2026-12-16"
    :breadcrumbs="breadcrumbs"
  >
    <div id="cs-63" class="section">
      <div class="section-header">
        <h2>6.3 发放策略配置：按策略类型只配本类映射</h2>
        <DocCopyButton section-id="cs-63" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>Web → 薪酬计算 &amp; 发放 → 薪酬发放策略（<code>/salary-distribution-strategy</code>）→ 发放策略详情（<code>/salary-distribution-strategy/:id</code>）</div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>发放策略新增<strong>【策略类型】</strong>——内部枚举三选一：<strong>工资 / 常乐豆 / 补偿金</strong>。
        一条策略<strong>只属一个类型、只挂本类型单据</strong>；进详情页<strong>只呈现本类型的映射区</strong>（不再用三个页签并列）。
        基础配置 / 分组映射 / 发放配置沿用单据同一套骨架。
      </div>

      <div class="h4sub">6.3.1 策略类型是内部枚举，不是运营可加的清单</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 110px;">策略类型</th><th style="width: 150px;">携带的单据</th><th style="width: 150px;">详情映射区</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>工资</strong></td><td>工资单（<code>payrollSlips</code>）</td><td>工资单映射</td><td>沿用现有工资单配置</td></tr>
          <tr><td><strong>常乐豆</strong></td><td>常乐豆单（<code>beanSlips</code>）</td><td>常乐豆映射</td><td>从原工资策略里拆出独立成类</td></tr>
          <tr><td><strong>补偿金</strong></td><td>补偿金单（<code>compSlips</code>）</td><td>补偿金映射</td><td>新增类型，组成固定两项 + 补偿金个税系统项</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>类型是内部枚举：</strong>列表筛选与「+ 新增发放策略」都只能从这三类里选，<strong>不支持运营任意添加新类型</strong> ——
        类型对应的是单据种类（哪套配算发骨架），不是可扩展的分类标签。
      </div>

      <div class="h4sub">6.3.2 列表与新增：类型是策略的第一属性</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">位置</th><th>呈现</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>列表</strong></td><td>薪酬发放策略表新增「策略类型」列（标签展示三类之一）；筛选区可按策略类型过滤</td></tr>
          <tr><td><strong>新增</strong></td><td>「+ 新增发放策略」先选类型（下拉三选一），再进入对应类型的编辑态；新增后该策略只配本类映射</td></tr>
          <tr><td><strong>详情基础信息</strong></td><td>展示策略类型；匹配人员条件为三类通用功能，保留不动</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>一个策略只有一张映射：</strong>同一员工同月要同时有工资单与补偿金单，靠的是<strong>同岗位下分别存在「工资」类策略与「补偿金」类策略</strong>，不是一条策略里配两套映射。
      </div>

      <div class="h4sub">6.3.3 补偿金类型配哪些字段</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 160px;">配置块</th><th style="width: 200px;">字段</th><th>取值 / 说明</th></tr>
        </thead>
        <tbody>
          <tr><td rowspan="4"><strong>基础配置</strong></td><td>计算周期频次</td><td>月（补偿金按月跑批）</td></tr>
          <tr><td>计算日期节点</td><td>次月 / 余额冻结后启动</td></tr>
          <tr><td>数据日期起</td><td>本月 1 日</td></tr>
          <tr><td>数据日期止</td><td>本月末（取「上月内离职」的人）</td></tr>
          <tr><td rowspan="2"><strong>补偿金分组</strong></td><td>协商一次性现金</td><td>来源：人事系统（数据对象①），支付形式现金</td></tr>
          <tr><td>常乐豆结转补偿金</td><td>来源：余额冻结后取值（数据对象②），支付形式现金</td></tr>
          <tr><td><strong>扣缴项分组</strong></td><td>补偿金个税</td><td>来源：系统（补偿金个税系统项），走独立申报科目</td></tr>
          <tr><td rowspan="4"><strong>发放配置</strong></td><td>补偿金单通知</td><td>次月 8 日（随单据产出触发）</td></tr>
          <tr><td>补偿金发放时间</td><td>次月 9 日（与工资同日到账）</td></tr>
          <tr><td>延迟确认发放</td><td>下批次发放 / 次日发放</td></tr>
          <tr><td>发放主体</td><td>合同主体（见 6.3.4 取法，非配置项）</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>三项固定、不随人增减：</strong>补偿金分组恒为「协商现金 + 豆结转」两项，扣缴恒为「补偿金个税」一项 ——
        只是某人的豆出口没选补偿金通道时，「豆结转」这一项不生成（6.2.2），其余结构不变。
      </div>

      <div id="cs-63-4" class="h4sub">6.3.4 合同主体的来源：全职 / 非全各自怎么取</div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>发放主体统一为<strong>合同主体</strong>（工资 / 常乐豆 / 补偿金同一叫法）。
        页面上<strong>不新增任何配置项</strong> —— 「算哪家合同主体」由系统按员工用工类型自动取值，全职与非全各一条规则。
      </div>
      <p class="doc-p">全职只有一个合同主体，无可选；非全可与多家合同主体签约，取哪家需要一条规则。两条规则都内置在薪酬侧取值逻辑里，配置人不用选：</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 110px;">用工类型</th><th style="width: 170px;">取哪家合同主体</th><th>依据</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>全职</strong></td>
            <td>员工档案的<strong>合同主体</strong>（单值）</td>
            <td>全职只与一家合同主体签约，档案里的合同主体即唯一主体；离职后按最后一个合作主体也能找到，无需另判</td>
          </tr>
          <tr>
            <td><strong>非全</strong></td>
            <td><strong>补偿金协议载明的签署主体</strong><br />（协议未载明时，取<strong>存续中最早签约</strong>的合同主体）</td>
            <td>非全可与多家合同主体签约；协议是补偿金的成立依据（签署状态决定这笔补偿金是否成立），协议载明的签约主体就是补偿义务人。补偿金协议已载明主体，由离职侧随供数带过来；薪酬侧直接读，不再另设配置</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么不做成配置项：</strong>全职只有一家、非全的补偿金本就是「协议成立才生效」的个案 —— 归属哪家由<strong>用工类型 + 协议</strong>自然决定，
        不需要 HR 在发放策略里再选一遍。做成下拉反而把「哪家准确」这个业务判断甩给配置人去拍，能定死的口径就不该留给配置。
      </div>
      <div class="note warn-note">
        <strong>取不到时：</strong>非全协议未载明主体、且无存续签约记录 —— 不静默挂账，进异常清单人工处理（7.2 边界外的异常由下游排查）。
      </div>

      <div class="h4sub">6.3.5 复用与新增的边界</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 200px;">能力</th><th style="width: 130px;">性质</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>单据基础配置 / 分组映射 / 发放配置</strong></td><td>复用现有结构</td><td>与工资单 / 豆单一套交互，只是按类型各配各的</td></tr>
          <tr><td><strong>匹配人员条件</strong></td><td><span class="tag-must">通用功能</span></td><td>三类策略都保留，不是补偿金特有</td></tr>
          <tr><td><strong>【策略类型】枚举</strong></td><td><span class="tag-must">新增字段</span></td><td>工资 / 常乐豆 / 补偿金，内部枚举，不支持运营添加</td></tr>
          <tr><td><strong>详情按类型渲染</strong></td><td><span class="tag-must">改呈现</span></td><td>去掉三个并列页签，只渲染本类型映射区</td></tr>
          <tr><td><strong>「余额冻结后启动」计算入口</strong></td><td><span class="tag-must">新增机制</span></td><td>挂在事件上、不写死日期（6.4）</td></tr>
        </tbody>
      </table>

      <div class="note decision-note">
        <strong>结论：</strong>补偿金类型真正要动机制的只有两处 —— 新增「补偿金」策略类型（枚举）、新增「余额冻结后启动」计算入口；
        另外配套改两处呈现（列表加类型列与新增入口选类型、详情按类型只渲染本类映射）。合同主体按用工类型由系统取值，不做配置项。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'cs-63', label: '6.3 发放策略配置：按策略类型只配本类映射' },
  { id: 'cs-63-4', label: '6.3.4 合同主体来源：全职 / 非全' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/compensation-strategy' },
  { label: '六、功能详细说明', to: '/docs/compensation-strategy/features' },
  { label: '6.3 发放策略配置' }
]
</script>

<style scoped src="./doc-base.css"></style>
