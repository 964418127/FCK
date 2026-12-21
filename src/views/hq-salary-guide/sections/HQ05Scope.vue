<template>
  <DocShell
    :toc-items="tocItems"
    title="五、需求范围"
    subtitle="设计架构：一张全局图 + 两条落地路径 + 一套通用计算逻辑 + 一条职责边界 + 做与不做"
    version="v0.2"
    date="2026-12-15"
    :breadcrumbs="breadcrumbs"
  >
    <!-- 章首 -->
    <div id="hq-scope-lead" class="section">
      <div class="section-header">
        <h2>五、需求范围</h2>
        <DocCopyButton section-id="hq-scope-lead" />
      </div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>把财务线下预算口径（一张费用预算表里的人话规则）翻译成模块化薪酬。
        翻译的核心动作只有一个：<strong>判断一条钱走哪条落地路径</strong>——
        金额随业务量变的走「按数据对象算」，人工核定、偶发的走「按调整发放」。两条路殊途同归：都落到工资条或常乐豆账户。
        <br /><br />
        本章只讲<strong>宏观设计</strong>：一张全局图、两条路径的判断标准、一套通用计算逻辑、一条职责边界、做与不做。
        机制明细在 <strong>6.1</strong>，岗位类概览在 <strong>6.2</strong>，逐薪酬项的数据对象与示例公式在 <strong>6.3</strong> —— 明细不在这里堆。
      </div>
    </div>

    <!-- 5.1 一张图看全局 -->
    <div id="hq-scope-arch" class="section">
      <div class="section-header">
        <h2>5.1 一张图看全局：从预算口径到工资条</h2>
        <DocCopyButton section-id="hq-scope-arch" />
      </div>
      <p class="doc-p">
        上端是<strong>唯一输入源</strong>：财务预算表的 K 列原话。翻译时先分流——
        <strong>路径一</strong>（蓝色）走四层：数据对象供原料、通用配置定金额、薪酬项与策略定怎么算、计算引擎产出金额；
        <strong>路径二</strong>（橙色）是事件源未建设时的<strong>过渡承载</strong>：特例 / 偶然项经【津贴扣款】加入（薪酬项类型「补贴 / 奖金 / 扣款」＋ 核定录入）；
        目标态与路径一同构——<strong>有事件、有完成结果、据以定义薪酬项</strong>，事件源建设后归位。
        两路在<strong>发放</strong>汇合——现金进工资条，豆进常乐豆账户。旁路是<strong>薪酬看板按天预估</strong>，只取配置、不取事实。
      </p>
      <svg viewBox="0 0 680 516" class="doc-svg" role="img" aria-label="全局图：财务预算口径唯一输入，翻译为两条落地路径——路径一按数据对象算（数据对象层、通用配置层、薪酬项与策略、计算引擎四层），路径二按调整发放（过渡承载：津贴扣款核定录入；目标态：事件加完成结果定义薪酬项，事件源未建设），两路汇合到现金工资条与常乐豆账户，旁路为薪酬看板按天预估">
        <title>总部岗位薪酬全局：预算口径、两条落地路径、发放与看板旁路</title>
        <defs>
          <marker id="hqScopeArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#8c8c8c" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </marker>
        </defs>

        <text x="40" y="20" font-size="11" font-weight="600" fill="#a40035">财务线下预算口径 · 唯一输入源</text>
        <rect x="40" y="30" width="600" height="46" rx="7" fill="#FBEAF0" stroke="#D4537E" stroke-width="0.5" />
        <text x="340" y="50" text-anchor="middle" font-size="12" font-weight="600" fill="#72243E">《预算指标拆解-费用预算》· K 列薪酬计算规则（原话）</text>
        <text x="340" y="67" text-anchor="middle" font-size="10" fill="#993556">生成 0~25% · 培训场次×单价 · 结余×3% · 保底豆 · 工期扣款 · 超额奖金 ……</text>

        <line x1="340" y1="76" x2="340" y2="92" stroke="#8c8c8c" stroke-width="1" marker-end="url(#hqScopeArr)" />
        <text x="352" y="88" font-size="10" fill="#8c8c8c">翻译：一条钱走两条路之一</text>

        <rect x="40" y="96" width="380" height="56" rx="7" fill="#E6F1FB" stroke="#378ADD" stroke-width="0.5" />
        <text x="230" y="118" text-anchor="middle" font-size="12" font-weight="600" fill="#042C53">路径一 · 按数据对象算</text>
        <text x="230" y="137" text-anchor="middle" font-size="10" fill="#185FA5">金额随业务量变、有稳定事实源 —— 计件 / 绩效 / 日程豆</text>

        <rect x="450" y="96" width="190" height="56" rx="7" fill="#FAEEDA" stroke="#BA7517" stroke-width="0.5" />
        <text x="545" y="118" text-anchor="middle" font-size="12" font-weight="600" fill="#412402">路径二 · 按调整发放</text>
        <text x="545" y="137" text-anchor="middle" font-size="10" fill="#854F0B">特例 / 偶然项 · 经【津贴扣款】加入</text>

        <line x1="230" y1="152" x2="230" y2="168" stroke="#8c8c8c" stroke-width="1" marker-end="url(#hqScopeArr)" />
        <line x1="545" y1="152" x2="545" y2="168" stroke="#8c8c8c" stroke-width="1" marker-end="url(#hqScopeArr)" />

        <rect x="40" y="172" width="380" height="34" rx="6" fill="#E1F5EE" stroke="#1D9E75" stroke-width="0.5" />
        <text x="230" y="193" text-anchor="middle" font-size="11" font-weight="600" fill="#085041">数据对象：任职信息 · 触发事实 · 绩效事实 · 系统项（外部供）</text>

        <rect x="40" y="222" width="380" height="34" rx="6" fill="#E6F1FB" stroke="#378ADD" stroke-width="0.5" />
        <text x="230" y="243" text-anchor="middle" font-size="11" font-weight="600" fill="#042C53">通用配置-数据表：岗位薪酬标准表（条件列 + 取值列）· 单价 / 档位</text>

        <rect x="40" y="272" width="380" height="34" rx="6" fill="#E6F1FB" stroke="#378ADD" stroke-width="0.5" />
        <text x="230" y="293" text-anchor="middle" font-size="11" font-weight="600" fill="#042C53">薪酬项（引用「表名.列名」）＋ 策略（频率 · 节点 · 释放）</text>

        <rect x="40" y="322" width="380" height="30" rx="6" fill="#E6F1FB" stroke="#378ADD" stroke-width="0.5" />
        <text x="230" y="341" text-anchor="middle" font-size="11" font-weight="600" fill="#042C53">计算引擎 —— 按策略生成金额</text>

        <line x1="230" y1="206" x2="230" y2="220" stroke="#8c8c8c" stroke-width="1" marker-end="url(#hqScopeArr)" />
        <line x1="230" y1="256" x2="230" y2="270" stroke="#8c8c8c" stroke-width="1" marker-end="url(#hqScopeArr)" />
        <line x1="230" y1="306" x2="230" y2="320" stroke="#8c8c8c" stroke-width="1" marker-end="url(#hqScopeArr)" />

        <rect x="450" y="172" width="190" height="34" rx="6" fill="#FAEEDA" stroke="#BA7517" stroke-width="0.5" />
        <text x="545" y="193" text-anchor="middle" font-size="11" font-weight="600" fill="#412402">薪酬项类型：补贴 / 奖金 / 扣款</text>

        <rect x="450" y="222" width="190" height="34" rx="6" fill="#FAEEDA" stroke="#BA7517" stroke-width="0.5" />
        <text x="545" y="243" text-anchor="middle" font-size="11" font-weight="600" fill="#412402">过渡：【津贴扣款】核定录入</text>

        <rect x="450" y="272" width="190" height="34" rx="6" fill="#FFF7E8" stroke="#BA7517" stroke-width="0.5" stroke-dasharray="4 3" />
        <text x="545" y="287" text-anchor="middle" font-size="10.5" font-weight="600" fill="#412402">目标态：事件 + 完成结果</text>
        <text x="545" y="300" text-anchor="middle" font-size="10" fill="#854F0B">据以定义薪酬项（事件源未建设）</text>

        <line x1="545" y1="206" x2="545" y2="220" stroke="#8c8c8c" stroke-width="1" marker-end="url(#hqScopeArr)" />
        <line x1="545" y1="256" x2="545" y2="270" stroke="#8c8c8c" stroke-width="1" marker-end="url(#hqScopeArr)" />

        <line x1="230" y1="352" x2="230" y2="366" stroke="#8c8c8c" stroke-width="1" marker-end="url(#hqScopeArr)" />
        <line x1="545" y1="306" x2="545" y2="366" stroke="#8c8c8c" stroke-width="1" marker-end="url(#hqScopeArr)" />

        <rect x="176" y="370" width="328" height="40" rx="7" fill="#CECBF6" stroke="#534AB7" stroke-width="0.5" />
        <text x="340" y="388" text-anchor="middle" font-size="12" font-weight="600" fill="#26215C">发放：现金工资条 · 常乐豆账户</text>
        <text x="340" y="403" text-anchor="middle" font-size="10" fill="#534AB7">代扣三项（社保 / 公积金 / 个税）随现金条走扣缴组</text>

        <rect x="40" y="428" width="600" height="38" rx="7" fill="#F1EFE8" stroke="#B4B2A9" stroke-width="0.5" stroke-dasharray="4 3" />
        <text x="56" y="446" font-size="11" font-weight="600" fill="#5F5E5A">旁路 · 薪酬看板按天预估</text>
        <text x="56" y="459" font-size="10" fill="#888780">只取通用配置的标准额摊分，不取绩效事实 —— 预估 ≠ 发放</text>

        <text x="40" y="486" font-size="10.5" fill="#888780">两条路的分工：路径一保证"业务量变、钱跟着变"——事实在外部、规则在薪酬侧；</text>
        <text x="40" y="502" font-size="10.5" fill="#888780">路径二当前经【津贴扣款】过渡承载；目标态与路径一同构——有事件、有完成结果、据以定义薪酬项，事件源建设后归位。</text>
      </svg>
      <p class="arch-cap">图注：预算口径在上、两条路径居中（蓝色四层 / 橙色三步）、发放收口在下、看板旁路在底。任何一条钱都能在这张图上找到自己的走法。</p>
    </div>

    <!-- 5.2 两条落地路径 -->
    <div id="hq-scope-paths" class="section">
      <div class="section-header">
        <h2>5.2 两条落地路径：怎么判断一条钱走哪条</h2>
        <DocCopyButton section-id="hq-scope-paths" />
      </div>
      <p class="doc-p">
        判断标准只有一条：<strong>金额怎么来</strong>。有稳定事实源、随业务量变的，配数据对象让系统算；
        特例 / 偶然项，现实里通过<strong>【津贴扣款】</strong>加入——但这是<strong>过渡承载，不是终点</strong>。
        从"事事有依据"的角度，完整逻辑是<strong>有事件、有完成结果、据以定义薪酬项</strong>——与路径一同构，
        只是这类钱的事件源目前未建设。所以路径二的每一项都要表达两件事：<strong>建设程度</strong>（事件口径有没有、结果数据有没有）和
        <strong>解决方案</strong>（过渡期怎么落、建设后怎么归位）。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">落地路径</th><th style="width: 220px;">什么时候走这条</th><th>怎么落 / 举例</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>按数据对象算</strong></td>
            <td>金额随业务量变、有稳定事实源（验收 / 日程 / 结余 / 场次 / 回头客）</td>
            <td>数据表定规则 + 薪酬项引用「表名.列名」+ 策略按事实算。<br>例：培训计件 = 月度场次 × 单价；结余提成 =（新店结余 + 采购结余）× 3%</td>
          </tr>
          <tr>
            <td><strong>按调整发放</strong></td>
            <td>特例 / 偶然项，事件源未建设（有事件口径、无完成结果数据）</td>
            <td>过渡期：薪酬项类型「补贴 / 奖金 / 扣款」经【津贴扣款】核定录入。<br>例：超额奖金 —— 事件（修复历史遗留 / 业务逻辑漏洞 / 离职人员 BUG 并上线通过）口径已有，验收结果数据未建设</td>
          </tr>
        </tbody>
      </table>
      <div class="h4sub">建设程度与解决方案（以超额奖金为例）</div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">环节</th><th style="width: 110px;">建设程度</th><th>口径 / 方案</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>事件</strong></td><td>口径已有</td><td>修复历史遗留、业务逻辑漏洞、离职人员 BUG 并上线通过（预算表原文）</td></tr>
          <tr><td><strong>完成结果</strong></td><td>未建设</td><td>谁修的、是否上线通过——无系统数据，靠 IT 总监周报核定</td></tr>
          <tr><td><strong>当前承载</strong></td><td>已可落地</td><td>【津贴扣款】承载：薪酬项类型「奖金」＋ 核定录入 ＋ 20% 封顶校验</td></tr>
          <tr><td><strong>建设后归位</strong></td><td>待排期</td><td>事件源上线（验收 / 上线结果进数仓）→ 补数据对象与默认筛选 → 切回路径一按结果计算，人工核定退场</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么不"统一"走数据对象：</strong>没有事实源的钱建事实表，等于每月手工录一条数——既滞后又易错。
        也不把"人工核定"当终点：每项过渡承载都留了事件口径，事件源建设后按结果计算、归位路径一——
        就像基础工资这类固定起始值找到通用配置-数据表承载一样，<strong>每类钱都要找到合适的功能来接，而不是把线下操作照搬成设计</strong>。
        判断细则与原型落点见 <strong>6.1.1 / 6.1.4</strong>。
      </div>
    </div>

    <!-- 5.3 通用计算逻辑 -->
    <div id="hq-scope-formula" class="section">
      <div class="section-header">
        <h2>5.3 一套通用计算逻辑</h2>
        <DocCopyButton section-id="hq-scope-formula" />
      </div>
      <p class="doc-p">
        不论哪个总部岗位，钱都按同一套公式算——差异只在两个地方：<strong>金额配多少</strong>（通用配置层）、
        <strong>挂哪些数据对象</strong>（数据对象层）。岗位专属的部分放到 6.2 / 6.3，这里只给通用骨架。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">计算块</th><th>公式</th><th style="width: 170px;">金额 / 数据来源</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>现金应发</strong></td><td>基础工资 ＋ 计件工资 ＋ 保密工资 ＋ 绩效工资</td><td>前三项配出来，绩效次月算出来</td></tr>
          <tr><td><strong>常乐豆</strong></td><td>常乐豆基数 ＋ 豆类绩效</td><td>基数配出来，豆绩效按业务量算</td></tr>
          <tr><td><strong>代扣</strong></td><td>社保 ＋ 公积金 ＋ 个税</td><td>系统项，按当月应发收入自动算</td></tr>
          <tr><td><strong>现金实发</strong></td><td>现金应发 − 代扣</td><td>进现金工资条</td></tr>
        </tbody>
      </table>
      <div class="note decision-note">
        <strong>这套公式的三个约定：</strong>① 收入项相加不取高，绩效是"一组"不是"一项"；
        ② 试用期只改金额（同一公式取试用档金额），不改公式本身；
        ③ 绩效次月才算，不进当月的看板预估。逐项展开见第六章。
      </div>
    </div>

    <!-- 5.4 职责边界 -->
    <div id="hq-scope-boundary" class="section">
      <div class="section-header">
        <h2>5.4 职责边界：谁配算、谁供数</h2>
        <DocCopyButton section-id="hq-scope-boundary" />
      </div>
      <p class="doc-p">
        这是整份文档要讲清楚的核心。走「按数据对象算」的钱，拆到底都落到下面两列之一——
        <strong>薪酬侧配算</strong>（配数据表、配薪酬项、配策略、算金额），
        <strong>外部供数</strong>（业务系统 / 数仓 / 福利系统提供任职信息或事实数据对象）；
        走「按调整发放」的钱没有第二列——金额人工核定，不经过数据对象。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 160px;">对象</th><th style="width: 240px;">薪酬侧配算（做完即生效）</th><th>外部系统供数（任职信息 / 事实数据）</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>基础工资</strong></td><td>岗位薪酬标准表配月固定额</td><td>任职信息：岗位 / 职级（人事系统）</td></tr>
          <tr><td><strong>计件工资</strong></td><td>标准额 × 档位比例配表</td><td>触发事实：验收通过 / 日程录入 / 签收</td></tr>
          <tr><td><strong>保密工资</strong></td><td>固定额 / 每周固定份额配表</td><td>任职信息：在岗状态（人事系统）</td></tr>
          <tr><td><strong>常乐豆基数</strong></td><td>基数配表，发豆还是发现金是发放形式</td><td>豆类绩效：达标人数 / 回头客等业务量</td></tr>
          <tr><td><strong>试用期金额</strong></td><td>同岗加「是否试用期」条件列配两行</td><td>任职信息：试用期状态（人事异动写入）</td></tr>
          <tr><td><strong>绩效工资</strong></td><td>单价 / 比例 / 封顶规则配表</td><td>绩效事实：结余 / 场次 / 利润 / KPI（数仓，次月）</td></tr>
          <tr><td><strong>代扣三项</strong></td><td>模板里配「自动获取」，不填死金额</td><td>系统项：社保 / 公积金 / 个税（福利系统）</td></tr>
          <tr><td><strong>超额奖金 / 年终奖</strong></td><td>薪酬项类型选「奖金」，金额核定后录入；超额奖金另配 20% 封顶规则</td><td>—（按调整发放，人工核定，不需要外部供数）</td></tr>
          <tr><td><strong>KPI 扣款</strong></td><td>薪酬项类型选「扣款」，按考核结果核定扣款额录入</td><td>—（按调整发放，人工核定，不需要外部供数）</td></tr>
          <tr><td><strong>看板预估</strong></td><td>摊分公式 + 月天数基数</td><td>只取通用配置，不取绩效事实</td></tr>
        </tbody>
      </table>
      <div class="note warn-note">
        <strong>边界不能破：</strong>"按数据对象算"这条路上，外部系统供的数薪酬侧不手工录（绩效值每月变、来自多个系统，手录既滞后又易错）；
        薪酬侧配的金额，外部系统不直接改。数据对象只提供"事实"，金额规则始终在薪酬侧——这样改规则不用动数仓表。
        <strong>但"按调整发放"是明确例外：</strong>超额奖金 / 年终奖 / KPI 扣款本就人工核定，金额直接录进薪酬项、不经过数据对象——
        这不是"手工录事实"破坏边界，而是这类钱压根没有可穿透的事实源。
      </div>
    </div>

    <!-- 5.5 做与不做 -->
    <div id="hq-scope-do" class="section">
      <div class="section-header">
        <h2>5.5 做与不做</h2>
        <DocCopyButton section-id="hq-scope-do" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 210px;">做</th><th>口径详见</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>岗位薪酬标准表（通用配置-数据表）</strong></td><td>基础 / 保密 / 计件标准额 / 豆基数 / 试用期金额全部走数据表：条件列岗位 / 职级 / 是否试用期，取值列各标准额；留空不约束、兜底行、带试算（6.1.3 / 6.3.1）</td></tr>
          <tr><td><strong>逐薪酬项接入数据对象</strong></td><td>每类岗位的专属薪酬项逐条接：对象 / 元数据名称 / 默认筛选 / 示例公式（6.3 全节，逐岗位对齐的底账）</td></tr>
          <tr><td><strong>调整发放薪酬项</strong></td><td>超额奖金 / 年终奖 / KPI 扣款用薪酬项类型「补贴 / 奖金 / 扣款」直接录金额，封顶校验在核定时做（6.1.4 路径二）</td></tr>
          <tr><td><strong>G 列处罚指标进算薪</strong></td><td>有事实源＋单价的（工期超期 / 成本占比 / 留存率 / 巡店 / 标签）按数据对象算扣款或扣豆；纯人工核定的走调整发放（6.3 末节）</td></tr>
          <tr><td><strong>薪酬看板按天预估</strong></td><td>固定金额按月天数基数摊分，绩效不进（6.1.7）</td></tr>
          <tr><td><strong>绩效事实次月关账后算</strong></td><td>结余 / 场次 / 利润 / KPI 来自数仓，次月并入工资条（6.1.5 / 7.1.8）</td></tr>
        </tbody>
      </table>
      <table class="data-table" style="margin-top: 16px;">
        <thead>
          <tr><th style="width: 210px;">不做</th><th>原因</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>为任职指标建数据对象</strong></td><td>任职指标（连续 4 周未评审、单床位成本＞5 万）是不胜任判定，归人事考核流程，不产生算薪金额——建了也没人引用</td></tr>
          <tr><td><strong>人工录入绩效事实</strong></td><td>绩效值每月变、来自多个系统，手录既滞后又易错——数仓供数，薪酬侧不录（5.4 边界）</td></tr>
          <tr><td><strong>为小概率事件建事实表</strong></td><td>没有稳定事实源的钱（超额奖金 / 年终奖）走调整发放，硬建表等于每月手录</td></tr>
          <tr><td><strong>薪酬侧存事实副本</strong></td><td>规则不落外部、事实不落薪酬侧——两本账必然打架（5.4 边界）</td></tr>
          <tr><td><strong>重建社保 / 公积金 / 个税计算</strong></td><td>代扣三项口径在《员工福利保障产品需求说明》v2.0 已定死，本产品只配「自动获取」引用（5.6）</td></tr>
          <tr><td><strong>门店一线业务岗</strong></td><td>推拿师 / 客户经理 / 非全已在《产品需求 v2（阶段 1）》与《非全客户经理》覆盖，本文档不重复（5.6）</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>「不做」的共同理由：</strong>要么规则已在别处存在（社保公积金、门店岗），要么做出来没有引用方（任职指标）、
        要么做出来必然产生两本账（手工录事实）。设计的第一原则不是"都能做"，是<strong>不做会打架的事</strong>。
      </div>
    </div>

    <!-- 5.6 覆盖岗位 -->
    <div id="hq-scope-cover" class="section">
      <div class="section-header">
        <h2>5.6 覆盖哪些岗位</h2>
        <DocCopyButton section-id="hq-scope-cover" />
      </div>
      <p class="doc-p">
        覆盖财务预算表全部 89 人（总部各岗位，非门店一线业务岗）。本版按<strong>岗位类</strong>组织：
        6.2 给每类的概览，6.3 逐薪酬项展开数据对象与示例公式；通用的配置和计算规则在 6.1 一次讲清、各类共用。
        按部门排的岗位底账见 <strong>7.2</strong>。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">岗位类（财务表事件）</th><th style="width: 90px;">人数</th><th>专属要点（详见 6.2 / 6.3）</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>数字化中心</strong></td><td>24</td><td>周任务验收档位、超额奖金封顶、数据架构师年终奖</td></tr>
          <tr><td><strong>供应链管理</strong></td><td>11</td><td>采购 / 装修结余提成、装修工期 KPI 扣款</td></tr>
          <tr><td><strong>研发</strong></td><td>19</td><td>培训场次、回头率达标人数、保底豆</td></tr>
          <tr><td><strong>招聘</strong></td><td>6</td><td>阶梯招生、剪辑时长、回头客计件</td></tr>
          <tr><td><strong>人事</strong></td><td>4</td><td>配置比达标门店数、保底薪资 KPI 扣款</td></tr>
          <tr><td><strong>用户中心</strong></td><td>18</td><td>拓店 / 利润提成、会员评价达标、投诉留存率 KPI</td></tr>
          <tr><td><strong>总裁办 / 财务</strong></td><td>7</td><td>按天摊 / 凭日程、董事长等三人年终奖</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>纳入规则一句话：先口径、后建对象。</strong>每个薪酬项进系统前必须完成两件事——6.2 的金额配置口径、6.3 的数据对象与公式；
        没对齐的（如门店人事豆单价 XX 元）挂 7.1 待决，不预编造。
        <br /><strong>不含：</strong>门店一线业务岗已在《产品需求 v2（阶段 1）》与《非全客户经理》覆盖；
        代扣三项计算口径见《员工福利保障产品需求说明》v2.0，本文档只说它在薪酬侧怎么引用。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'hq-scope-lead', label: '五、需求范围' },
  { id: 'hq-scope-arch', label: '5.1 一张图看全局' },
  { id: 'hq-scope-paths', label: '5.2 两条落地路径' },
  { id: 'hq-scope-formula', label: '5.3 一套通用计算逻辑' },
  { id: 'hq-scope-boundary', label: '5.4 职责边界' },
  { id: 'hq-scope-do', label: '5.5 做与不做' },
  { id: 'hq-scope-cover', label: '5.6 覆盖哪些岗位' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/hq-salary' },
  { label: '五、需求范围' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
.doc-svg { width: 100%; height: auto; display: block; margin: 4px 0 8px; }
.arch-cap { font-size: 12px; color: #6a6a75; margin: 4px 0 8px; line-height: 1.6; }
</style>
