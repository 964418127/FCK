<template>
  <DocShell
    :toc-items="tocItems"
    title="五、需求范围"
    subtitle="设计架构：一张全景图 + 一条职责边界 + 一套通用计算逻辑 + 一条触发时序 + 做与不做"
    version="v0.2"
    date="2026-12-16"
    :breadcrumbs="breadcrumbs"
  >
    <div id="cs-scope-lead" class="section">
      <div class="section-header">
        <h2>五、需求范围</h2>
        <DocCopyButton section-id="cs-scope-lead" />
      </div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>发放策略按<strong>策略类型</strong>（内部枚举：工资 / 常乐豆 / 补偿金）只配本类单据 ——
        本轮是把发放策略升级成「类型化」：一条策略只属一类、只挂本类单据，详情页只呈现本类映射区。
        <strong>补偿金</strong>是新增的第三类：从数仓两个数据对象接住，配薪酬项 / 扣减项（按条件取值）→ 发放策略（补偿金类型）配计算与发放 → 引擎按条件取值算钱 → 产出补偿金单。
        本章只讲宏观设计与结构升级；配置明细在 6.2 / 6.3，计算与个税在 6.4，产出在 6.5。
      </div>
    </div>

    <div id="cs-scope-arch" class="section">
      <div class="section-header">
        <h2>5.1 一张图看全局：发放策略按类型拆开，补偿金按这条链接入</h2>
        <DocCopyButton section-id="cs-scope-arch" />
      </div>
      <p class="doc-p">
        左上是<strong>本轮的结构升级</strong>：发放策略加【策略类型】内部枚举（工资 / 常乐豆 / 补偿金），一条策略只属一类、只挂本类单据，详情页只呈现本类映射区。
        下面这条线是<strong>补偿金类型的接入链</strong>：上游两个数据对象进来，走薪酬侧的配置与计算四层，产出补偿金单后交给下游。
        只有这条链归本文档，薪酬侧的边界止于「单据产出」。
      </p>
      <svg viewBox="0 0 680 572" class="doc-svg" role="img" aria-label="全局图：发放策略升级为策略类型枚举（工资/常乐豆/补偿金，一条策略只挂一类单据、详情只呈现本类映射）；补偿金类型沿接入链：上游两个数据对象（协商的一次性现金、走补偿金通道的常乐豆余额）→ 配薪酬项与扣减项 → 按条件取值 → 发放策略（补偿金类型）配计算与发放 → 计算引擎产金额组单 → 产出补偿金单 → 下游报税与付款">
        <title>发放策略结构升级（类型枚举）与补偿金接入链</title>
        <defs>
          <marker id="csScopeArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#8c8c8c" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </marker>
        </defs>

        <!-- ═══ 顶部：结构升级说明 ═══ -->
        <rect x="30" y="10" width="620" height="92" rx="8" fill="#FBEAF0" stroke="#D4537E" stroke-width="0.8" />
        <text x="46" y="30" font-size="11.5" font-weight="600" fill="#72243E">本轮结构升级：发放策略加【策略类型】（内部枚举，运营不可任意新增）</text>
        <text x="46" y="46" font-size="10" fill="#9B3352">一条策略只属一类、只挂本类单据；详情页只呈现本类映射区（去掉工资 / 常乐豆 / 补偿金三页签并列）</text>
        <rect x="46" y="56" width="180" height="34" rx="6" fill="#FFFFFF" stroke="#378ADD" stroke-width="0.8" />
        <text x="136" y="71" text-anchor="middle" font-size="10.5" font-weight="600" fill="#042C53">工资类型</text>
        <text x="136" y="84" text-anchor="middle" font-size="9" fill="#185FA5">只挂 payrollSlips · 工资单映射</text>
        <rect x="242" y="56" width="180" height="34" rx="6" fill="#FFFFFF" stroke="#1D9E75" stroke-width="0.8" />
        <text x="332" y="71" text-anchor="middle" font-size="10.5" font-weight="600" fill="#085041">常乐豆类型</text>
        <text x="332" y="84" text-anchor="middle" font-size="9" fill="#1D9E75">只挂 beanSlips · 常乐豆映射</text>
        <rect x="438" y="56" width="198" height="34" rx="6" fill="#FFFFFF" stroke="#D4537E" stroke-width="0.8" />
        <text x="537" y="71" text-anchor="middle" font-size="10.5" font-weight="600" fill="#72243E">补偿金类型（新增）</text>
        <text x="537" y="84" text-anchor="middle" font-size="9" fill="#B03A63">只挂 compSlips · 补偿金映射</text>

        <!-- ═══ 下半：补偿金接入链 ═══ -->
        <text x="30" y="122" font-size="11" font-weight="600" fill="#5F5E5A">补偿金接入链（本文档主线）</text>

        <rect x="30" y="132" width="620" height="42" rx="7" fill="#F1EFE8" stroke="#B4B2A9" stroke-width="0.5" />
        <text x="48" y="150" font-size="11.5" font-weight="600" fill="#3a3a3a">上游交付（离职侧 · 不在本文档）：数仓落两个数据对象</text>
        <text x="48" y="166" font-size="10" fill="#6a6a6a">① 协商的一次性现金　② 走补偿金通道的常乐豆余额（5 日冻结值）</text>

        <line x1="340" y1="174" x2="340" y2="188" stroke="#8c8c8c" stroke-width="1" marker-end="url(#csScopeArr)" />
        <text x="352" y="185" font-size="10" fill="#8c8c8c">薪酬侧从这里接住</text>

        <rect x="30" y="192" width="620" height="20" rx="5" fill="#FBEAF0" stroke="#D4537E" stroke-width="0.5" />
        <text x="340" y="206" text-anchor="middle" font-size="11" font-weight="600" fill="#72243E">薪酬侧 · 模块化薪酬（本文档全部内容）</text>

        <rect x="60" y="220" width="560" height="38" rx="7" fill="#E6F1FB" stroke="#378ADD" stroke-width="0.5" />
        <text x="340" y="236" text-anchor="middle" font-size="12" font-weight="600" fill="#042C53">① 配薪酬项 / 扣减项</text>
        <text x="340" y="250" text-anchor="middle" font-size="10" fill="#185FA5">协商一次性现金 → 薪酬项　|　常乐豆结转 → 薪酬项　|　补偿金个税 → 系统项（新增）</text>

        <line x1="340" y1="258" x2="340" y2="270" stroke="#8c8c8c" stroke-width="1" marker-end="url(#csScopeArr)" />
        <rect x="60" y="274" width="560" height="38" rx="7" fill="#E6F1FB" stroke="#378ADD" stroke-width="0.5" />
        <text x="340" y="290" text-anchor="middle" font-size="12" font-weight="600" fill="#042C53">② 按条件取值</text>
        <text x="340" y="304" text-anchor="middle" font-size="10" fill="#185FA5">公式写「表名.列名」+ 条件（工号 / 实际离职日期 / 豆出口），特异度降序、留空兜底</text>

        <line x1="340" y1="312" x2="340" y2="324" stroke="#8c8c8c" stroke-width="1" marker-end="url(#csScopeArr)" />
        <rect x="60" y="328" width="560" height="38" rx="7" fill="#E1F5EE" stroke="#1D9E75" stroke-width="0.5" />
        <text x="340" y="344" text-anchor="middle" font-size="12" font-weight="600" fill="#085041">③ 发放策略（补偿金类型）配计算与发放</text>
        <text x="340" y="358" text-anchor="middle" font-size="10" fill="#1D9E75">只挂本类单据；基础配置 + 分组映射 + 发放配置；触发挂在「余额冻结后」</text>

        <line x1="340" y1="366" x2="340" y2="378" stroke="#8c8c8c" stroke-width="1" marker-end="url(#csScopeArr)" />
        <rect x="60" y="382" width="560" height="38" rx="7" fill="#E1F5EE" stroke="#1D9E75" stroke-width="0.5" />
        <text x="340" y="398" text-anchor="middle" font-size="12" font-weight="600" fill="#085041">④ 计算引擎产金额 → 组单</text>
        <text x="340" y="412" text-anchor="middle" font-size="10" fill="#1D9E75">两数按条件取值相加 → 减【补偿金个税】→ 组装成分类为「补偿金单」的单据</text>

        <line x1="340" y1="420" x2="340" y2="434" stroke="#8c8c8c" stroke-width="1" marker-end="url(#csScopeArr)" />
        <rect x="140" y="438" width="400" height="40" rx="7" fill="#CECBF6" stroke="#534AB7" stroke-width="0.5" />
        <text x="340" y="455" text-anchor="middle" font-size="12" font-weight="600" fill="#26215C">产出：补偿金单（发放策略 · 补偿金类型）</text>
        <text x="340" y="470" text-anchor="middle" font-size="10" fill="#534AB7">人员薪酬明细按单据类型拆行可见，独立一行、不并入收入合计</text>

        <line x1="340" y1="478" x2="340" y2="492" stroke="#8c8c8c" stroke-width="1" marker-end="url(#csScopeArr)" />
        <rect x="140" y="496" width="400" height="38" rx="7" fill="#F1EFE8" stroke="#B4B2A9" stroke-width="0.5" stroke-dasharray="4 3" />
        <text x="340" y="519" text-anchor="middle" font-size="11" fill="#5F5E5A">下游（财税 / 资金 · 不在本文档）：报税 → 付款单 → 打款 → 计提</text>
      </svg>
      <p class="arch-cap">图注：上半粉框是发放策略的结构升级（类型三选一、一类一映射）；下半链是补偿金类型的接入路径，从两个数据对象进来、产出补偿金单后交给下游，薪酬侧边界止于单据产出。</p>
    </div>

    <div id="cs-scope-boundary" class="section">
      <div class="section-header">
        <h2>5.2 一条职责边界：谁供数、谁配算、谁收单</h2>
        <DocCopyButton section-id="cs-scope-boundary" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">环节</th><th style="width: 180px;">归属</th><th>薪酬侧做什么 / 不做什么</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>两个数据对象</strong></td><td>离职侧 / 数仓供</td><td>薪酬侧不重算金额、不手工录数，只按条件取值读进来</td></tr>
          <tr><td><strong>配薪酬项 / 扣减项</strong></td><td>薪酬侧配</td><td>配「表名.列名」公式 + 条件；新增【补偿金个税】系统项</td></tr>
          <tr><td><strong>发放策略（按类型）</strong></td><td>薪酬侧配</td><td>策略类型枚举（工资 / 常乐豆 / 补偿金）三类通用；补偿金类型配基础配置、分组映射、发放配置、计算触发入口</td></tr>
          <tr><td><strong>计算引擎</strong></td><td>薪酬侧算</td><td>按条件取值 → 相加 → 减个税 → 组单；取不到值不静默按零</td></tr>
          <tr><td><strong>补偿金单</strong></td><td>薪酬侧产出</td><td>单据类型「补偿金单」，与工资单 / 常乐豆单在人员薪酬明细按单据类型拆行并列</td></tr>
          <tr><td><strong>报税 / 付款 / 计提</strong></td><td>财税 / 资金</td><td>薪酬侧交付单据即为止，下游怎么做不进本文档</td></tr>
        </tbody>
      </table>
      <div class="note warn-note">
        <strong>边界不能破：</strong>薪酬侧的表存<strong>规则</strong>（配哪些项、按什么条件取值、怎么算），上游的表存<strong>事实</strong>（协商了多少、豆余额多少）。
        事实不落薪酬侧、规则不落上游 —— 这样上游金额变了薪酬侧配置不用动。
      </div>
    </div>

    <div id="cs-scope-formula" class="section">
      <div class="section-header">
        <h2>5.3 一套通用计算逻辑</h2>
        <DocCopyButton section-id="cs-scope-formula" />
      </div>
      <p class="doc-p">补偿金单的组成固定，计算只有三块 —— 两项收入相加、减一个系统项，不取高、不套模板公式。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">计算块</th><th>公式</th><th style="width: 190px;">金额 / 数据来源</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>协商一次性现金</strong></td><td>读数据对象①的金额</td><td>薪酬项，按条件取值；默认 0、不许为负</td></tr>
          <tr><td><strong>常乐豆结转补偿金</strong></td><td>读数据对象②的冻结后余额</td><td>薪酬项，仅「豆出口 = 并入一次性补偿金」时生成</td></tr>
          <tr><td><strong>补偿金个税</strong></td><td>按独立计税规则算</td><td>系统项，非 HR 配公式，走单独申报科目</td></tr>
          <tr><td><strong>补偿金实发</strong></td><td>现金 + 豆结转 − 补偿金个税</td><td>进补偿金单，不进「应发之和」等式</td></tr>
        </tbody>
      </table>
      <div class="note decision-note">
        <strong>三个约定：</strong>① 两项收入<strong>相加不取高</strong>；② 组成<strong>固定两项 + 一个系统项</strong>，不从薪酬模板公式算；
        ③ 补偿金单<strong>不进「应发之和 = 总净工资」</strong>等式，属独立申报科目。详见 6.4。
      </div>
    </div>

    <div id="cs-scope-trigger" class="section">
      <div class="section-header">
        <h2>5.4 一条触发时序</h2>
        <DocCopyButton section-id="cs-scope-trigger" />
      </div>
      <p class="doc-p">
        补偿金计算挂在薪酬侧既有月度节奏上，<strong>触发不写死日期</strong> —— 挂在「常乐豆余额冻结完成」事件上，取「上月内离职的人」。
        以 10 月离职为例：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">时点</th><th>薪酬侧发生什么</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>离职当月（10 月）</strong></td><td>金额在离职侧协商定；薪酬侧不动</td></tr>
          <tr><td><strong>次月 4 日晚</strong></td><td>抵扣后的豆余额充值进账户，此时余额已准确，但薪酬侧此时不取数</td></tr>
          <tr><td><strong>次月 5 日 · 冻结</strong></td><td>上游按流程冻结离职员工豆余额（这是薪酬侧计算的触发前提，冻结动作不在本文档）</td></tr>
          <tr><td><strong>冻结完成后 · 跑批</strong></td><td>发放策略启动计算，取「上月内离职的人」，按条件取值 → 计税 → 组单 → 得申报前的计算值</td></tr>
          <tr><td><strong>次月 6 日</strong></td><td>报税（下游）；税局返回后个税回写单据，数据完善</td></tr>
          <tr><td><strong>次月 9 日</strong></td><td>付款单到账（下游）；薪酬侧到此交付完成</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>关键点：</strong>计算挂在<strong>余额冻结之后</strong> —— 冻结把数锁住，才敢拿去计税、出单。
        这是本场景唯一一个「由他人时点驱动的计算触发」；该冻结而未冻结、或冻结后余额仍变动的，进异常清单等补跑，不静默漏算。
      </div>
    </div>

    <div id="cs-scope-do" class="section">
      <div class="section-header">
        <h2>5.5 做与不做</h2>
        <DocCopyButton section-id="cs-scope-do" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 230px;">做</th><th>口径详见</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>两个数据对象配薪酬项 / 扣减项</strong></td><td>按条件取值，公式写「表名.列名」（6.2）</td></tr>
          <tr><td><strong>新增【补偿金个税】系统项</strong></td><td>独立计税规则、独立申报科目（6.2 / 6.4）</td></tr>
          <tr><td><strong>发放策略加「策略类型」枚举（工资 / 常乐豆 / 补偿金）</strong></td><td>列表加类型列、按类型新增；一条策略只属一类、只挂本类单据，详情只渲染本类映射区（6.3）</td></tr>
          <tr><td><strong>人员薪酬明细按单据类型拆行</strong></td><td>同员工同月多类单据拆多行；【单据】列承载补偿金金额，删补偿金 / 补偿金小计列（6.5）</td></tr>
          <tr><td><strong>余额冻结后启动计算</strong></td><td>事件驱动、取上月内离职的人（6.4）</td></tr>
          <tr><td><strong>产出补偿金单并在明细可见</strong></td><td>与工资单 / 常乐豆单并列（6.5）</td></tr>
        </tbody>
      </table>
      <table class="data-table" style="margin-top: 16px;">
        <thead>
          <tr><th style="width: 230px;">不做</th><th>原因</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>重算 / 协商离职金额</strong></td><td>金额在离职侧定，薪酬侧只按条件取值读进来 —— 重算就产生两本账</td></tr>
          <tr><td><strong>把补偿金做成薪酬项模板的一项</strong></td><td>个案金额、无公式、一次性，会撞坏固定项 / 动态项二分法与应发等式（4.3）</td></tr>
          <tr><td><strong>离职流程的办理步骤</strong></td><td>归业务侧《离职流程》文档，本文档从数据对象接住（4.1）</td></tr>
          <tr><td><strong>报税 / 付款单 / 打款 / 计提</strong></td><td>属财税 / 资金下游，薪酬侧产出单据即为止</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>「不做」的共同理由：</strong>要么规则 / 事实已在别处存在（离职金额、下游发放），
        要么做出来必然产生两本账（薪酬侧重算）。设计的第一原则不是"都能做"，是<strong>不做会打架的事</strong>。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'cs-scope-lead', label: '五、需求范围' },
  { id: 'cs-scope-arch', label: '5.1 一张图看全局' },
  { id: 'cs-scope-boundary', label: '5.2 一条职责边界' },
  { id: 'cs-scope-formula', label: '5.3 一套通用计算逻辑' },
  { id: 'cs-scope-trigger', label: '5.4 一条触发时序' },
  { id: 'cs-scope-do', label: '5.5 做与不做' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/compensation-strategy' },
  { label: '五、需求范围' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
.doc-svg { width: 100%; height: auto; display: block; margin: 4px 0 8px; }
.arch-cap { font-size: 12px; color: #6a6a75; margin: 4px 0 8px; line-height: 1.6; }
</style>
