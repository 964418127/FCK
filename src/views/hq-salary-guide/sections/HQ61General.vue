<template>
  <DocShell
    :toc-items="tocItems"
    title="6.1 通用说明"
    subtitle="所有总部岗位共用的一套机制：一条职责边界、任职信息 / 数据对象、通用配置、薪酬项与策略、计算发放与看板"
    version="v0.2"
    date="2026-12-15"
    :breadcrumbs="breadcrumbs"
  >
    <!-- 章首 -->
    <div id="hq-61" class="section">
      <div class="section-header">
        <h2>6.1 通用说明</h2>
        <DocCopyButton section-id="hq-61" />
      </div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>这一节讲所有总部岗位<strong>共用</strong>的机制——一笔钱走哪两条路径、
        哪几步薪酬侧配、哪几步外部供数。每类岗位的专属差异（配多少金额、走哪条路、试用期多长）放到 <strong>6.2</strong>。
        先读这一节建立框架，再按岗位类查 6.2。
      </div>
    </div>

    <!-- 6.1.1 职责边界 -->
    <div id="hq-61-boundary" class="section">
      <div class="section-header">
        <h3>6.1.1 一条职责边界</h3>
      </div>
      <p class="doc-p">
        所有岗位都卡在这条边界上：<strong>金额规则在薪酬侧配</strong>（配一次、全岗位共用机制），
        <strong>需要按业务量算的钱由外部系统供数</strong>（任职信息 + 事实数据，薪酬侧不手工录）。
        但要澄清一句：<strong>不是所有薪酬指标都必须有数据对象</strong>。按金额怎么来，一笔钱走两条路之一——
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">落地路径</th><th style="width: 250px;">什么时候走这条</th><th>怎么落 / 原型落点</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>按数据对象算</strong></td>
            <td>金额随业务量变、有稳定事实源（验收 / 日程 / 结余 / 场次 / 回头客）</td>
            <td>配数据表定规则 + 薪酬项引用「表名.列名」 + 策略按事实算（6.1.3~6.1.5）</td>
          </tr>
          <tr>
            <td><strong>按调整发放</strong></td>
            <td>金额人工核定、偶发 / 小概率 / 一次性，没有可穿透的事实源</td>
            <td>薪酬项类型选「补贴 / 奖金 / 扣款」直接录金额，或走策略一次性发放节点（6.1.4）</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>走哪条不由岗位定，由金额本身定：</strong>同一个岗位，基础 / 计件 / 保密走"按数据对象算"，
        年终奖 / 超额奖金 / KPI 扣款走"按调整发放"。别为了"统一"把后者硬塞进数据对象——
        没有事实源的钱建事实表，等于每月手工录一条数，既滞后又易错。
      </div>
      <div class="h4sub">走"按数据对象算"时，一条钱怎么拆成两边</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">环节</th><th style="width: 220px;">薪酬侧配算</th><th>外部系统供数</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>定金额</strong></td><td>通用配置-数据表：标准额 / 单价 / 档位 / 试用期金额</td><td>—</td></tr>
          <tr><td><strong>认人</strong></td><td>用「岗位 / 职级 / 是否试用期」当查询条件</td><td>任职信息：这些值由人事系统提供</td></tr>
          <tr><td><strong>认事</strong></td><td>用「验收通过 / 日程 / 签收」当触发条件</td><td>触发事实：由业务系统提供</td></tr>
          <tr><td><strong>算绩效</strong></td><td>单价 / 比例 / 封顶规则配表</td><td>绩效事实：结余 / 场次 / 回头客 / 利润（数仓，次月）</td></tr>
          <tr><td><strong>算代扣</strong></td><td>模板配「自动获取」</td><td>系统项：社保 / 公积金 / 个税（福利系统）</td></tr>
        </tbody>
      </table>
      <div class="note warn-note">
        <strong>开发要看死的一句话：</strong>薪酬侧的表存<strong>规则</strong>（金额、比例、档位），外部的表存<strong>事实</strong>（谁、发生了多少）。
        "按数据对象算"这条路上，规则不落外部系统、事实不落薪酬侧——这条线不破，改规则就不用动数仓表。
        "按调整发放"这条路上金额本就人工核定，不经过事实表，两者别混。
      </div>
    </div>

    <!-- 6.1.2 任职信息对象 -->
    <div id="hq-61-meta" class="section">
      <div class="section-header">
        <h3>6.1.2 任职信息对象（外部供）</h3>
      </div>
      <p class="doc-p">
        任职信息是"这个人是谁"的静态属性，人事系统维护、算薪时读。薪酬侧不存副本，只拿它当数据对象的查询条件。
        注意区分：本文档的「元数据」专指数据对象暴露的取数指标（金额 / 计数，见 6.3），人事静态属性统一称「任职信息」。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 140px;">任职信息项</th><th style="width: 170px;">来源</th><th>薪酬侧怎么用</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>岗位 / 职级</strong></td><td>人事系统 · 任职信息</td><td>查岗位薪酬标准表的条件列</td></tr>
          <tr><td><strong>是否试用期</strong></td><td>人事系统 · 异动写入</td><td>决定取试用档还是正式档金额（见 6.1.6）</td></tr>
          <tr><td><strong>员工城市</strong></td><td>人事系统 · 任职信息</td><td>查社保 / 公积金的城市基准比例</td></tr>
          <tr><td><strong>在岗状态</strong></td><td>人事系统 · 假勤</td><td>保密工资 / 固定份额的发放前提；离职折算依据</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>试用期是任职信息不是配置：</strong>"这个人是不是试用期"是人事事实，"试用期拿多少钱"才是薪酬配置。两者分开，转正时只改任职信息、不动薪酬表。
      </div>
    </div>

    <!-- 6.1.3 通用配置-数据表 -->
    <div id="hq-61-table" class="section">
      <div class="section-header">
        <h3>6.1.3 通用配置-数据表（薪酬侧配）</h3>
      </div>
      <p class="doc-p">
        用原型「通用配置-数据表」建<strong>岗位薪酬标准表</strong>：前几列是条件列（拿什么查），后几列是取值列（查出的金额）。
        一张表覆盖全部岗位——高管单独一行、普通岗位一行兜底，这是原型的特异度降序与留空兜底，不用另配优先级。
      </p>
      <div class="h4sub">列设计</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">列</th><th style="width: 90px;">类型</th><th>作用</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>岗位</strong></td><td>条件列</td><td>查表时传本人岗位</td></tr>
          <tr><td><strong>职级</strong></td><td>条件列</td><td>同岗不同级时细分（留空 = 不约束）</td></tr>
          <tr><td><strong>是否试用期</strong></td><td>条件列</td><td>试用 / 正式切换金额（见 6.1.6）</td></tr>
          <tr><td><strong>基础工资</strong></td><td>取值列</td><td>月固定额</td></tr>
          <tr><td><strong>计件标准额</strong></td><td>取值列</td><td>计件工资的月度基准</td></tr>
          <tr><td><strong>保密标准额</strong></td><td>取值列</td><td>保密工资的月度基准</td></tr>
          <tr><td><strong>常乐豆基数</strong></td><td>取值列</td><td>常乐豆的月度基准</td></tr>
        </tbody>
      </table>
      <div class="h4sub">示例行（数值占位，具体金额见 6.2 各类）</div>
      <table class="data-table">
        <thead>
          <tr><th>岗位</th><th>职级</th><th>是否试用期</th><th>基础工资</th><th>计件标准额</th><th>保密标准额</th><th>常乐豆基数</th></tr>
        </thead>
        <tbody>
          <tr><td>某岗位</td><td></td><td></td><td>见 6.2</td><td>见 6.2</td><td>见 6.2</td><td>见 6.2</td></tr>
          <tr><td>某岗位</td><td></td><td>试用</td><td>见 6.2</td><td>见 6.2</td><td>见 6.2</td><td>见 6.2</td></tr>
          <tr><td>（兜底行）</td><td></td><td></td><td>兜底额</td><td>兜底额</td><td>兜底额</td><td>兜底额</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>留空的价值：</strong>职级留空 = 该岗不分职级；兜底行条件列全空 = 具体行都没命中才用。新增岗位先走兜底额，要单独定再加一行——不改表结构。
      </div>
    </div>

    <!-- 6.1.4 薪酬项与策略 -->
    <div id="hq-61-item" class="section">
      <div class="section-header">
        <h3>6.1.4 薪酬项与策略（薪酬侧配）</h3>
      </div>
      <p class="doc-p">
        数据表定"金额是多少"，薪酬项定"引用哪个金额 / 还是直接录金额"，策略定"什么时候算、按什么节奏释放、进哪张工资条"。三段全在薪酬侧配。
      </p>
      <div class="h4sub">路径一 · 按数据对象算（薪酬项引用数据表）</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">配什么</th><th>怎么配</th><th style="width: 170px;">原型落点</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>薪酬项</strong></td><td>选数据表、选取值列、配查询条件，公式插入「表名.列名」</td><td>薪酬项管理</td></tr>
          <tr><td><strong>策略 · 频率</strong></td><td>日 / 周 / 自然月 / 业务周</td><td>策略配置</td></tr>
          <tr><td><strong>策略 · 节点</strong></td><td>验收通过 / 日程录入 / 关账后</td><td>策略配置</td></tr>
          <tr><td><strong>策略 · 释放</strong></td><td>标准额 ÷ 月天数基数（按天）、生成 0~25%（按周验收）</td><td>策略配置</td></tr>
          <tr><td><strong>策略 · 取整</strong></td><td>金额取整到分（四舍五入）</td><td>策略配置</td></tr>
          <tr><td><strong>结果嵌入</strong></td><td>现金项进现金工资条，豆项进豆账户</td><td>策略配置</td></tr>
        </tbody>
      </table>
      <div class="h4sub">路径二 · 按调整发放（过渡承载：经【津贴扣款】录金额，不挂数据表）</div>
      <p class="doc-p">
        这是事件源未建设时的过渡承载——目标态与路径一同构（有事件、有完成结果、据以定义薪酬项），
        建设程度与归位方案见 5.2。落地配置如下：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">配什么</th><th>怎么配</th><th style="width: 170px;">原型落点</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>薪酬项类型</strong></td><td>选「补贴 / 奖金 / 扣款」（扣款用于 KPI 类）；金额直接录，不挂事实表</td><td>薪酬项管理</td></tr>
          <tr><td><strong>金额</strong></td><td>固定金额，或按月 / 按次由授权人核定后录入</td><td>薪酬项管理</td></tr>
          <tr><td><strong>策略 · 节点</strong></td><td>一次性（年终奖 / 超额奖金月结）或指定发放日</td><td>策略配置</td></tr>
          <tr><td><strong>结果嵌入</strong></td><td>补贴 / 奖金进对应工资条，扣款走扣缴组</td><td>策略配置</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>取不到值不静默按零：</strong>路径一条件没命中时原型提示"按这些条件取不到值"，不会按 0 参与计算——避免少发还查不出原因。
        路径二金额是人工录入的，不取数，也就不存在"取不到值"的问题。
      </div>
    </div>

    <!-- 6.1.5 数据对象 -->
    <div id="hq-61-object" class="section">
      <div class="section-header">
        <h3>6.1.5 数据对象清单（外部供）</h3>
      </div>
      <p class="doc-p">
        走"按数据对象算"这条路的薪酬项，外部要提供三类数据对象。前两类是"触发"和"绩效"，由业务系统 / 数仓供（逐薪酬项的清单见 6.3）；
        第三类是系统项，由福利系统算。每一项都要确认字段、来源系统与粒度。
        <strong>走"按调整发放"的项（超额奖金 / 年终奖 / KPI 扣款等）不在这里</strong>——它们金额人工核定，不需要外部供数。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">数据对象</th><th style="width: 150px;">来源</th><th>提供什么 / 粒度</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>触发事实表</strong></td><td>各业务系统</td><td>验收结论 / 日程记录 / 任务签收，按「日 × 人」或「周 × 人」</td></tr>
          <tr><td><strong>绩效事实表</strong></td><td>数仓（次月关账）</td><td>结余 / 场次 / 回头客 / 利润 / KPI，按「月 × 人 × 绩效项」</td></tr>
          <tr><td><strong>系统项</strong></td><td>福利系统</td><td>社保 / 公积金 / 个税金额，按「月 × 人」，基数取当月应发收入</td></tr>
        </tbody>
      </table>
      <div class="note warn-note">
        <strong>绩效必须走数仓：</strong>绩效值每月变、来自多个业务系统，硬塞进薪酬侧的人工配置等于每月手录几百条业务量——既滞后又易错。
        逐项的绩效事实字段清单见 <strong>7.2</strong>，逐类岗位挂哪些绩效见 <strong>6.2</strong>。
      </div>
    </div>

    <!-- 6.1.6 试用期 -->
    <div id="hq-61-trial" class="section">
      <div class="section-header">
        <h3>6.1.6 试用期通用机制</h3>
      </div>
      <p class="doc-p">
        各岗位的试用期时长和金额可能不同，但<strong>表达方式通用</strong>：岗位薪酬标准表加「是否试用期」条件列，
        同一岗位配两行（试用 / 正式）。查询时传当期状态，转正那天任职信息一变，下次算薪自然取正式金额——薪酬定义零改动。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 160px;">项</th><th>通用做法</th><th style="width: 170px;">谁维护</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>试用期时长</strong></td><td>各岗不同，不写死在薪酬侧（属任职信息）</td><td>人事系统 · 见 6.2 各类</td></tr>
          <tr><td><strong>试用期金额</strong></td><td>同岗加「是否试用期」列配两行</td><td>薪酬侧 · 见 6.2 各类</td></tr>
          <tr><td><strong>状态来源</strong></td><td>入职 / 转正异动写入「是否试用期」</td><td>人事系统（任职信息）</td></tr>
          <tr><td><strong>切换时点</strong></td><td>状态变更后的下一个计算周期生效</td><td>系统自动</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么不放一个统一比例：</strong>不设"试用期 = 正式 ×80%"这类全局规则——各岗差异大，配具体金额比套比例更准，也避免转正后还要改比例。
      </div>
    </div>

    <!-- 6.1.7 计算发放与看板 -->
    <div id="hq-61-pay" class="section">
      <div class="section-header">
        <h3>6.1.7 计算、发放与看板预估</h3>
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">环节</th><th>做法</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>算薪时点</strong></td><td>固定金额当月算；绩效次月关账后单独算，并入次月工资条</td></tr>
          <tr><td><strong>发放</strong></td><td>现金项进现金工资条（扣缴组放代扣三项），豆项进常乐豆账户</td></tr>
          <tr><td><strong>看板按天预估</strong></td><td>只预估固定金额——各项月度标准额之和 ÷ 月天数基数 × 已过天数；绩效不进</td></tr>
          <tr><td><strong>月天数基数</strong></td><td>默认 = 当月自然天数 − 双休天数，大小月按当月实际算（见 7.1 待决的节假日口径）</td></tr>
          <tr><td><strong>展示声明</strong></td><td>预估仅供参考，以最终实发为准；现金与豆分两行显示</td></tr>
        </tbody>
      </table>
      <div class="note warn-note">
        <strong>预估 ≠ 发放：</strong>看板取 6.1.3 配置表的标准额摊分，不触发发放、也不取绩效事实。
        原型已有门店岗看板（今日预估 / 本月预估），本节复用其展示形态，口径换成总部岗的"固定金额 + 次月绩效"两套来源。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'hq-61', label: '6.1 通用说明' },
  { id: 'hq-61-boundary', label: '　　6.1.1 一条职责边界' },
  { id: 'hq-61-meta', label: '　　6.1.2 任职信息对象（外部供）' },
  { id: 'hq-61-table', label: '　　6.1.3 通用配置-数据表（薪酬侧配）' },
  { id: 'hq-61-item', label: '　　6.1.4 薪酬项与策略（薪酬侧配）' },
  { id: 'hq-61-object', label: '　　6.1.5 数据对象清单（外部供）' },
  { id: 'hq-61-trial', label: '　　6.1.6 试用期通用机制' },
  { id: 'hq-61-pay', label: '　　6.1.7 计算、发放与看板预估' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/hq-salary' },
  { label: '六、功能详细说明', to: '/docs/hq-salary/features' },
  { label: '6.1 通用说明' }
]
</script>

<style scoped src="./doc-base.css"></style>
