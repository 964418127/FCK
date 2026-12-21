<template>
  <DocShell
    :toc-items="tocItems"
    title="6.2 分岗位专属说明"
    subtitle="按岗位类逐类说明：每类挂哪些薪酬项、金额怎么配、要哪些数据对象、试用期口径、释放节奏——通用机制见 6.1"
    version="v0.2"
    date="2026-12-15"
    :breadcrumbs="breadcrumbs"
  >
    <!-- 章首 -->
    <div id="hq-62" class="section">
      <div class="section-header">
        <h2>6.2 分岗位专属说明</h2>
        <DocCopyButton section-id="hq-62" />
      </div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>6.1 讲了通用机制，这一节讲<strong>每类岗位的差异</strong>——
        同样一张岗位薪酬标准表，每类填什么金额、挂哪些绩效数据对象、试用期多长、按什么节奏释放。
        按下表逐类查，通用机制不再重复。
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">读法</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>财务口径原文</strong></td><td>财务预算表 K 列的原话，照搬不改写（底账见 7.2）</td></tr>
          <tr><td><strong>路径</strong></td><td>「算」= 按数据对象算、「调」= 按调整发放（人工核定，见 6.1.1）</td></tr>
          <tr><td><strong>金额怎么配</strong></td><td>薪酬侧填什么；「算」类配数据表、「调」类直接录金额（对应 6.1.3 / 6.1.4）</td></tr>
          <tr><td><strong>数据对象</strong></td><td>外部系统要供什么事实；「调」类为「—」，不需外部供数（对应 6.1.2 / 6.1.5，逐薪酬项含字段清单见 6.3）</td></tr>
          <tr><td><strong>试用期</strong></td><td>该类时长与金额口径（机制见 6.1.6）</td></tr>
          <tr><td><strong>释放节奏</strong></td><td>频率与节点（对应 6.1.4）</td></tr>
        </tbody>
      </table>
    </div>

    <!-- 6.2.1 数字化中心 -->
    <div id="hq-62-digital" class="section">
      <div class="section-header">
        <h3>6.2.1 数字化中心（24 人）</h3>
      </div>
      <p class="doc-p">
        <strong>财务口径原文：</strong>产品经理 "收到任务生成 0~25%"、架构师 "收到 IT 总监下发任务 0~25% ＋ 周三交付文档 0~100%"、
        开发序列 "代码 / 文档验收通过 0~25%"、数据序列 "任务签收 0~25%"；保密工资每周固定 25%；
        研发序列另有超额奖金（月总额 ≤ 当月三类收入 ×20%）；数据架构师有年终奖。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">薪酬项</th><th style="width: 65px;">路径</th><th style="width: 160px;">金额怎么配（薪酬侧）</th><th style="width: 165px;">数据对象（外部供）</th><th>释放节奏</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>基础工资</strong></td><td>算</td><td>按岗位 / 职级配月固定额</td><td>任职信息：岗位 / 职级</td><td>按月，逐日摊</td></tr>
          <tr><td><strong>计件工资</strong></td><td>算</td><td>配标准额与档位（0~25% / 0~100%）</td><td>触发事实：周任务验收 / 文档交付 / 签收</td><td>按周验收通过释放</td></tr>
          <tr><td><strong>保密工资</strong></td><td>算</td><td>配标准额（每周 25%）</td><td>任职信息：在岗状态</td><td>每周固定份额</td></tr>
          <tr><td><strong>常乐豆</strong></td><td>算</td><td>配豆基数</td><td>触发事实：测试用例验收 0~25%</td><td>按周验收释放</td></tr>
          <tr><td><strong>超额奖金</strong></td><td>调</td><td>薪酬项类型选「奖金」，IT 总监月末核定金额录入；另配 20% 封顶规则</td><td>—</td><td>月结，月末校验封顶</td></tr>
          <tr><td><strong>年终奖</strong></td><td>调</td><td>薪酬项类型选「奖金」，核定金额录入（数据架构师专属）</td><td>—</td><td>年度一次性</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>试用期：</strong>时长按公司统一试用期制度（人事任职信息），金额在标准表加「是否试用期」两行配具体额（金额待财务给，见 7.1.1）。
      </div>
      <div class="note">
        <strong>路径列：</strong>「算」= 按数据对象算（6.1.3~6.1.5），「调」= 按调整发放（6.1.4 路径二）。
        超额奖金 / 年终奖金额人工核定、偶发，不建事实表；但超额奖金的 20% 封顶仍是薪酬侧配的规则。
      </div>
    </div>

    <!-- 6.2.2 供应链 -->
    <div id="hq-62-supply" class="section">
      <div class="section-header">
        <h3>6.2.2 供应链管理（11 人）</h3>
      </div>
      <p class="doc-p">
        <strong>财务口径原文：</strong>计件与常乐豆 "每天录入工作日程，次日 00:00 自动生成"；
        常乐豆 "月度采购结余 ×3%"（供应链总监）、"(装修包干价 − 成本) ×2% / 3%"（CAD 设计 / 新店采购）、
        "消耗品布草结余 ×3%"（消耗品采购 / 资产专员）；另有装修工期 KPI 扣款。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">薪酬项</th><th style="width: 65px;">路径</th><th style="width: 160px;">金额怎么配（薪酬侧）</th><th style="width: 165px;">数据对象（外部供）</th><th>释放节奏</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>基础工资</strong></td><td>算</td><td>按岗位配月固定额</td><td>任职信息：岗位</td><td>按月，逐日摊</td></tr>
          <tr><td><strong>计件工资</strong></td><td>算</td><td>配标准额</td><td>触发事实：每日工作日程</td><td>按日录入，次日生成</td></tr>
          <tr><td><strong>保密工资</strong></td><td>算</td><td>配标准额</td><td>任职信息：在岗状态</td><td>按日自动</td></tr>
          <tr><td><strong>常乐豆 · 结余提成</strong></td><td>算</td><td>配比例 3% / 2%</td><td>绩效事实：采购 / 装修 / 布草结余（数仓）</td><td>月结，次月关账后</td></tr>
          <tr><td><strong>KPI 扣款</strong></td><td>调</td><td>薪酬项类型选「扣款」，按装修工期核定扣款额录入</td><td>—</td><td>月结，走扣缴组</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>试用期：</strong>同 6.2.1——时长随人事制度，金额配「是否试用期」两行。
      </div>
    </div>

    <!-- 6.2.3 研发 -->
    <div id="hq-62-rd" class="section">
      <div class="section-header">
        <h3>6.2.3 研发（19 人）</h3>
      </div>
      <p class="doc-p">
        <strong>财务口径原文：</strong>技术总监 "培训场次 × 单价"、技术副总 "培训场次 ×900 元"；
        常乐豆 "回头率达标人数 ×100 / 200 元，含保底豆""新人达标 × 单价"；推拿之家总监 "回头率达标人数 ×100 元等"。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">薪酬项</th><th style="width: 65px;">路径</th><th style="width: 160px;">金额怎么配（薪酬侧）</th><th style="width: 165px;">数据对象（外部供）</th><th>释放节奏</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>基础工资</strong></td><td>算</td><td>按岗位配月固定额</td><td>任职信息：岗位</td><td>按月，逐日摊</td></tr>
          <tr><td><strong>计件工资</strong></td><td>算</td><td>配场次单价（900 元 / 场等）</td><td>绩效事实：培训场次（数仓）</td><td>月结，次月关账后</td></tr>
          <tr><td><strong>保密工资</strong></td><td>算</td><td>配标准额</td><td>任职信息：在岗状态</td><td>按日自动</td></tr>
          <tr><td><strong>常乐豆</strong></td><td>算</td><td>配达标单价 + 保底豆额</td><td>绩效事实：回头率 / 新人达标人数（数仓）</td><td>月结，保底豆进豆账户</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>试用期：</strong>时长随人事制度，金额配「是否试用期」两行；保底豆是否试用期同享需业务定（见 7.1）。
      </div>
    </div>

    <!-- 6.2.4 招聘 -->
    <div id="hq-62-hr" class="section">
      <div class="section-header">
        <h3>6.2.4 招聘（6 人）</h3>
      </div>
      <p class="doc-p">
        <strong>财务口径原文：</strong>招生老师 / 新媒体运营 "阶梯招生人数 × 单价"、人才库运营 "剪辑时长 ×10 元 / 分"、
        招聘经理 "周生成 25%"；常乐豆 "回头客 ×0.8 / 1.2 / 3 元等"。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">薪酬项</th><th style="width: 65px;">路径</th><th style="width: 160px;">金额怎么配（薪酬侧）</th><th style="width: 165px;">数据对象（外部供）</th><th>释放节奏</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>基础工资</strong></td><td>算</td><td>按岗位配月固定额</td><td>任职信息：岗位</td><td>按月，逐日摊</td></tr>
          <tr><td><strong>计件工资</strong></td><td>算</td><td>配阶梯档单价 / 剪辑单价</td><td>绩效事实：招生人数 / 剪辑时长（数仓）</td><td>月结，次月关账后</td></tr>
          <tr><td><strong>保密工资</strong></td><td>算</td><td>配标准额（招聘经理每周 25%）</td><td>任职信息：在岗状态</td><td>每周固定份额</td></tr>
          <tr><td><strong>常乐豆</strong></td><td>算</td><td>配回头客单价</td><td>绩效事实：回头客数（数仓）</td><td>月结，次月关账后</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>试用期：</strong>时长随人事制度，金额配「是否试用期」两行。
      </div>
    </div>

    <!-- 6.2.5 人事 -->
    <div id="hq-62-personnel" class="section">
      <div class="section-header">
        <h3>6.2.5 人事（4 人）</h3>
      </div>
      <p class="doc-p">
        <strong>财务口径原文：</strong>总部人事 "计件、常乐豆每天录入工作日程，次日 00:00 生成，每日金额 = 标准额 ÷ 月标准工作天数"；
        门店人事常乐豆 "床位配置比 ≥0.6 的门店数 × 单价"；另有保底薪资 KPI 扣款（−3%）。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">薪酬项</th><th style="width: 65px;">路径</th><th style="width: 160px;">金额怎么配（薪酬侧）</th><th style="width: 165px;">数据对象（外部供）</th><th>释放节奏</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>基础工资</strong></td><td>算</td><td>按岗位配月固定额</td><td>任职信息：岗位</td><td>按月，逐日摊</td></tr>
          <tr><td><strong>计件工资</strong></td><td>算</td><td>配标准额</td><td>触发事实：每日工作日程</td><td>按日录入，次日生成</td></tr>
          <tr><td><strong>保密工资</strong></td><td>算</td><td>配标准额</td><td>任职信息：在岗状态</td><td>按日自动</td></tr>
          <tr><td><strong>常乐豆</strong></td><td>算</td><td>配配置比单价（门店人事）</td><td>绩效事实：达标门店数（数仓）</td><td>月结，次月关账后</td></tr>
          <tr><td><strong>KPI 扣款</strong></td><td>调</td><td>薪酬项类型选「扣款」，按考核结果核定扣款额录入（保底薪资 −3%）</td><td>—</td><td>月结，走扣缴组</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>试用期：</strong>时长随人事制度，金额配「是否试用期」两行。
      </div>
    </div>

    <!-- 6.2.6 用户中心 -->
    <div id="hq-62-user" class="section">
      <div class="section-header">
        <h3>6.2.6 用户中心（18 人）</h3>
      </div>
      <p class="doc-p">
        <strong>财务口径原文：</strong>各岗 "每天录入工作日程，次日 00:00 生成"；常乐豆 "拓店提成 ＋ 利润提成 ＋ 住宿豆"（城市总）、
        "会员评价率达标门店数 ×140 元"（城市总助理）；另有投诉留存率 KPI 扣款（品质主管）。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">薪酬项</th><th style="width: 65px;">路径</th><th style="width: 160px;">金额怎么配（薪酬侧）</th><th style="width: 165px;">数据对象（外部供）</th><th>释放节奏</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>基础工资</strong></td><td>算</td><td>按岗位配月固定额</td><td>任职信息：岗位</td><td>按月，逐日摊</td></tr>
          <tr><td><strong>计件工资</strong></td><td>算</td><td>配标准额</td><td>触发事实：每日工作日程</td><td>按日录入，次日生成</td></tr>
          <tr><td><strong>保密工资</strong></td><td>算</td><td>配标准额</td><td>任职信息：在岗状态</td><td>按日自动</td></tr>
          <tr><td><strong>常乐豆</strong></td><td>算</td><td>配拓店 / 利润 / 评价达标单价</td><td>绩效事实：拓店数 / 利润 / 评价率（数仓）</td><td>月结，次月关账后</td></tr>
          <tr><td><strong>KPI 扣款</strong></td><td>调</td><td>薪酬项类型选「扣款」，按考核结果核定扣款额录入（投诉留存率）</td><td>—</td><td>月结，走扣缴组</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>试用期：</strong>时长随人事制度，金额配「是否试用期」两行。
      </div>
    </div>

    <!-- 6.2.7 总裁办与财务 -->
    <div id="hq-62-exec" class="section">
      <div class="section-header">
        <h3>6.2.7 总裁办与财务（7 人）</h3>
      </div>
      <p class="doc-p">
        <strong>财务口径原文：</strong>董事长 / 总经理 / 运营副总裁 "每天 00:00 自动生成前一天数据"（不要求录日程），
        且 "年终奖随 2028 年 1 月 1 日自动生成"；首席信息官与财务三人 "每天录入工作日程，次日 00:00 生成"；
        两组都注 "每日生成金额 = 标准额 ÷ 月标准工作天数"。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">薪酬项</th><th style="width: 65px;">路径</th><th style="width: 160px;">金额怎么配（薪酬侧）</th><th style="width: 165px;">数据对象（外部供）</th><th>释放节奏</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>基础工资</strong></td><td>算</td><td>按岗位配月固定额</td><td>任职信息：岗位</td><td>按月，逐日摊</td></tr>
          <tr><td><strong>计件工资</strong></td><td>算</td><td>配标准额 ÷ 月天数基数</td><td>触发事实：日程（B 组）/ 无（A 组按天自动）</td><td>按日生成，月末汇一张条</td></tr>
          <tr><td><strong>保密工资</strong></td><td>算</td><td>配标准额</td><td>任职信息：在岗状态</td><td>按日自动</td></tr>
          <tr><td><strong>常乐豆</strong></td><td>算</td><td>配豆基数</td><td>触发事实：日程（B 组）/ 无（A 组）</td><td>按日生成</td></tr>
          <tr><td><strong>年终奖</strong></td><td>调</td><td>薪酬项类型选「奖金」，核定金额录入（董事长等三人）</td><td>—</td><td>年度一次性</td></tr>
        </tbody>
      </table>
      <div class="note warn-note">
        <strong>A / B 两组别混：</strong>A 组（董事长 / 总经理 / 运营副总裁）按天自动、不凭日程、有年终奖；
        B 组（首席信息官 / 财务三人）要凭当天录入日程、无年终奖。财务原文对这两组写得不同，配置时按组区分。
        <strong>试用期：</strong>时长随人事制度，金额配「是否试用期」两行；年终奖金额原文未给（见 7.1.7）。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'hq-62', label: '6.2 分岗位专属说明' },
  { id: 'hq-62-digital', label: '　　6.2.1 数字化中心（24 人）' },
  { id: 'hq-62-supply', label: '　　6.2.2 供应链管理（11 人）' },
  { id: 'hq-62-rd', label: '　　6.2.3 研发（19 人）' },
  { id: 'hq-62-hr', label: '　　6.2.4 招聘（6 人）' },
  { id: 'hq-62-personnel', label: '　　6.2.5 人事（4 人）' },
  { id: 'hq-62-user', label: '　　6.2.6 用户中心（18 人）' },
  { id: 'hq-62-exec', label: '　　6.2.7 总裁办与财务（7 人）' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/hq-salary' },
  { label: '六、功能详细说明', to: '/docs/hq-salary/features' },
  { label: '6.2 分岗位专属说明' }
]
</script>

<style scoped src="./doc-base.css"></style>
