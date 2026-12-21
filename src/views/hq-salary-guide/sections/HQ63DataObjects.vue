<template>
  <DocShell
    :toc-items="tocItems"
    title="6.3 分岗位薪酬项与数据对象"
    subtitle="数据对象设计主章节：按岗位类逐薪酬项——定义 → 计算逻辑 → 数据对象 & 元数据 → 示例公式"
    version="v0.2"
    date="2026-12-15"
    :breadcrumbs="breadcrumbs"
  >
    <!-- 章首 -->
    <div id="hq-63" class="section">
      <div class="section-header">
        <h2>6.3 分岗位薪酬项与数据对象</h2>
        <DocCopyButton section-id="hq-63" />
      </div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>按岗位类<strong>逐薪酬项</strong>写：薪酬项名称 → 定义 → 计算逻辑 → 数据对象 &amp; 元数据 → 示例公式。
        表达范式与业务岗位薪酬项梳理（如推拿师「计件提成」「顶班豆」）保持一致；单价 / 比例的配置来源写在公式下（多为通用配置中心按岗位 / 城市 / 人档配），
        示例公式带分支。本节是逐岗位对齐的主战场。
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">读法</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>元数据名称</strong></td><td>数据对象暴露的取数指标（金额 / 计数），薪酬项公式只引用元数据，不关心对象内部表结构</td></tr>
          <tr><td><strong>默认筛选</strong></td><td>取这条元数据时默认带的查询条件（人员 / 时间 / 状态），系统注入 $当前员工 这类上下文</td></tr>
          <tr><td><strong>关联薪酬项</strong></td><td>这个元数据喂给哪个薪酬项的公式</td></tr>
          <tr><td><strong>示例公式</strong></td><td>带分支：按岗位 / 城市 / 档位写分支 1 / 分支 2，命中哪个分支走哪条单价；单价来源多配在<strong>通用配置中心</strong></td></tr>
          <tr><td><strong>固定起始值</strong></td><td>基础工资 / 保密工资 / 计件标准额 / 豆基数 / 试用期金额，全部走<strong>通用配置-数据表</strong>（见 6.3.1），不走数据对象</td></tr>
        </tbody>
      </table>
    </div>

    <!-- 6.3.1 通用 -->
    <div id="hq-63-common" class="section">
      <div class="section-header">
        <h3>6.3.1 全岗位通用：固定起始值与通用对象</h3>
      </div>
      <div class="h4sub">薪酬项：基础工资 / 保密工资 / 计件工资（按天日程）/ 常乐豆（日程豆）</div>
      <p class="doc-p"><strong>定义：</strong>各岗位的固定起始值（月标准额），全部配在<strong>通用配置-数据表「岗位薪酬标准表」</strong>——条件列：岗位 / 职级 / 是否试用期；取值列：基础工资、计件标准额、保密标准额、常乐豆基数。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 引用 = 「表名.列名 + 查询条件」，条件列留空不约束、特异度降序、全空行为兜底；b. 按天释放 = 标准额 ÷ 月天数基数；c. 试用期加「是否试用期」条件列配两行。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">数据对象</th><th style="width: 90px;">类型</th><th style="width: 140px;">元数据名称</th><th style="width: 200px;">默认筛选</th><th>关联薪酬项</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>岗位薪酬标准表</strong>（通用配置-数据表）</td><td>金额</td><td>基础工资 / 计件标准额 / 保密标准额 / 常乐豆基数</td><td>岗位：$当前员工岗位；职级；是否试用期</td><td>基础工资 / 计件工资 / 保密工资 / 常乐豆</td></tr>
          <tr><td><strong>工作日程</strong></td><td>计数</td><td>日程录入天数</td><td>人员：$当前员工；日期：前一天；录入状态：已录</td><td>按天计件 / 日程豆</td></tr>
          <tr><td><strong>任职信息</strong></td><td>—</td><td>—（只作筛选条件）</td><td>岗位 / 职级 / 是否试用期 / 员工城市 / 在岗状态（人事系统维护）</td><td>各查表条件 / 保密工资发放前提</td></tr>
          <tr><td><strong>系统项</strong></td><td>金额</td><td>社保 / 公积金 / 个税</td><td>人员：$当前员工；月份：当月（福利系统自动算）</td><td>扣缴组</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【公式示例】按天计件 = 岗位薪酬标准表.计件标准额 ÷ 月天数基数（次日 00:00 生成前一天）；保密工资 = 岗位薪酬标准表.保密标准额，每周定时生成 25% 或按天自动。</p>
    </div>

    <!-- 6.3.2 数字化中心 -->
    <div id="hq-63-digital" class="section">
      <div class="section-header">
        <h3>6.3.2 数字化中心（24 人）</h3>
      </div>

      <div class="h4sub">薪酬项：计件工资（验收类）</div>
      <p class="doc-p"><strong>定义：</strong>按周任务验收 / 签收生成 0~25%（架构师为"周三交付文档被接收 0~100%"）。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 产品经理 / 架构师凭 IT 总监下发任务；开发 = 代码 / 文档验收、测试 = 用例验收、数据 = 任务签收、运维 = 周任务确认；b. 特别注意：0~25% 的档位映射财务口径没写（见 7.1.2）。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 190px;">默认筛选</th><th style="width: 90px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>任务验收记录</td><td>计数</td><td>周验收通过数</td><td>当周本人任务验收通过的次数</td><td>人员：$当前员工；周：当周；验收结论：通过</td><td>计件工资</td><td>研发 / 项目管理系统</td></tr>
          <tr><td>任务验收记录</td><td>计数</td><td>周签收数</td><td>当周本人任务被签收的次数（数据序列）</td><td>同上，结论改为签收</td><td>计件工资</td><td>研发 / 项目管理系统</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【公式示例】计件工资 = 任务验收表.周验收通过数 → 档位比例（0~25%，映射待 7.1.2）。</p>

      <div class="h4sub">薪酬项：常乐豆（验收类）</div>
      <p class="doc-p"><strong>定义：</strong>同计件触发，进豆账户——设计岗 = 每周设计被产品经理验收 0~25%。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 190px;">默认筛选</th><th style="width: 90px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>任务验收记录</td><td>计数</td><td>用例 / 设计验收通过数</td><td>当周本人测试用例 / 设计交付验收通过的次数</td><td>人员：$当前员工；周：当周；任务类型：用例 / 设计</td><td>常乐豆</td><td>研发 / 项目管理系统</td></tr>
        </tbody>
      </table>

      <div class="h4sub">薪酬项：超额奖金（无数据对象 · 按调整发放）</div>
      <p class="doc-p"><strong>定义：</strong>IT 总监每周录入，月总金额 ≤（计件工资 ＋ 保密工资 ＋ 常乐豆）× 20%。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 不建数据对象——过渡期经【津贴扣款】人工核定（6.1.1 路径二）；b. 开发 / 测试的核定触发项 = 修复历史遗留、业务逻辑漏洞、离职人员 BUG 并上线通过；c. 封顶校验在核定时做，当月三项合计由系统内部取数，不建外部对象；d. 事件口径已有、验收结果数据未建设——事件源上线后切回路径一按结果计算（见 5.2 建设程度表）。</p>

      <div class="h4sub">薪酬项：年终奖（数据架构师 · 无数据对象 · 按调整发放）</div>
      <p class="doc-p"><strong>定义：</strong>2 万 ÷ 12 ≈ 1666.66 元 / 月；金额固定，不走数据对象。</p>
    </div>

    <!-- 6.3.3 供应链管理 -->
    <div id="hq-63-supply" class="section">
      <div class="section-header">
        <h3>6.3.3 供应链管理（11 人）</h3>
      </div>

      <div class="h4sub">薪酬项：结余提成（供应链总监 / 消耗品采购）</div>
      <p class="doc-p"><strong>定义：</strong>月度采购结余 × 3%。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 总监 =（新店结余 ＋ 采购结余）× 3%，物资采购结余比例按 5.5% 作标准；b. 消耗品采购（贺宇 1 人）=（消耗品布草结余）× 3%，不含工作服成本；c. 特别注意：资产专员 7 人只有日程豆，无结余提成。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 90px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>月度采购结余</td><td>金额</td><td>当月结余金额</td><td>当月（新店 ＋ 采购）或布草消耗品的结余金额</td><td>月份：当月；品类：新店 / 采购 / 布草消耗品</td><td>结余提成</td><td>数仓</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【公式示例】结余提成 =（采购结余表.新店结余 ＋ 采购结余表.采购结余）× 3%。</p>

      <div class="h4sub">薪酬项：装修结余提成（CAD 设计 / 新店采购）</div>
      <p class="doc-p"><strong>定义：</strong>（装修包干价 − 装修成本）× 2%（CAD）/ 3%（新店采购）。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 前提：同时满足装修押金已退回、门店已开业、取得消防证；b. 新店装修成本 = 工程款 / 空调 / 家具 / 自购物资 / 证照办理 / 店招 / 标识标牌 / 工程改造；c. 特别注意：旧物利用不计算成本。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>装修项目</td><td>金额</td><td>装修结余</td><td>装修包干价标准 − 实际装修成本（八项构成）</td><td>门店：$当前项目门店；押金退回：是；开业：是；消防证：是</td><td>装修结余提成</td><td>项目系统 ＋ 数仓</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【公式示例】装修结余提成 =（装修项目表.包干价标准 − 装修项目表.实际成本）× 2%。</p>

      <div class="h4sub">薪酬项：装修工期扣款</div>
      <p class="doc-p"><strong>定义：</strong>装修工期超期天数 × 单价（总监 200 / 新店采购 100 / CAD 50 元每天）。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>装修项目</td><td>计数</td><td>工期超期天数</td><td>实际工期 − 标准工期（超出的天数）</td><td>门店：$当前项目门店；状态：已超期</td><td>工期扣款</td><td>项目系统</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【公式示例】工期扣款 = 装修项目表.超期天数 × 单价；商业计划书逾期另按 500 元 / 次扣。</p>
    </div>

    <!-- 6.3.4 研发 -->
    <div id="hq-63-rd" class="section">
      <div class="section-header">
        <h3>6.3.4 研发（19 人）</h3>
      </div>

      <div class="h4sub">薪酬项：培训计件工资（技术总监 / 技术副总）</div>
      <p class="doc-p"><strong>定义：</strong>月度线下培训场次 × 单价。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 技术总监 9 场 / 月 × 1200 元（李峰、张冬萍 1400 元），开班规则单场 ≥8 人；b. 技术副总 10 场 / 月 × 900 元，1 天算 1 次（时长 ≥7 小时、单次 ≥4 人）；c. 特别注意：保密工资为每周定时生成 25%。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>培训记录</td><td>计数</td><td>月度培训场次</td><td>当月本人完成的线下培训场次</td><td>人员：$当前员工；月份：当月；单场人数：≥8（总监）/ ≥4（副总）</td><td>培训计件工资</td><td>培训系统</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【示例公式】培训计件工资 = $月度培训场次 × 培训单价（单价按人配通用参数：总监 1200，李峰 / 张冬萍 1400；副总 900）。</p>

      <div class="h4sub">薪酬项：回头率提成豆（技术总监 / 技术副总 / 推拿之家总监）</div>
      <p class="doc-p"><strong>定义：</strong>辖下推拿师挂新项目的前 3 个自然月，月项目回头率 ≥30% 的推拿师人数 × 单价（总监 200 / 副总 150（川渝 100）/ 推拿之家总监 100）。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 新项目 = 产品上市不超过 24 个月；b. 排除项目清单 9 项（足疗+采耳、足疗+踩背、整脊踩背、对症推拿、头颈肩痛、腰酸背痛、睡眠调理、肠胃调理、运动排酸）；c. 推拿之家总监另有：以门店为单位、床位人员配置比 ≥0.6 × 60 元。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>门店回头率</td><td>计数</td><td>达标推拿师人数</td><td>当月项目回头率 ≥30% 的辖下推拿师人数</td><td>人员：$当前员工（辖下）；月份：当月；项目：新项目；回头率：≥30%</td><td>回头率提成豆</td><td>数仓</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【示例公式】回头率提成豆：<br>
        分支1: 岗位 = 技术总监　＝ $达标推拿师人数 × 200<br>
        分支2: 岗位 = 技术副总　＝ $达标推拿师人数 × 150（城市 = 川渝 → × 100）<br>
        分支3: 岗位 = 推拿之家总监　＝ $达标推拿师人数 × 100</p>

      <div class="h4sub">薪酬项：新员工达标豆（技术副总）</div>
      <p class="doc-p"><strong>定义：</strong>新员工当月回头率 × 订单数双达标，按三档给豆（1200 / 600 / 0）。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>新员工追踪</td><td>计数</td><td>双达标人数</td><td>当月回头率与订单数同时达标的新员工人数</td><td>人员：$当前员工（辖下）；月份：当月</td><td>新员工达标豆</td><td>数仓</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【示例公式】新员工达标豆：<br>
        分支1: 回头率与订单数双优　＝ $双达标人数 × 1200<br>
        分支2: 单项达标　＝ $双达标人数 × 600<br>
        分支3: 其他　＝ 0（档位条件配通用参数）</p>

      <div class="h4sub">薪酬项：线上课程豆（技术总监）</div>
      <p class="doc-p"><strong>定义：</strong>独立完成线上课程拍摄并上传学习系统，次月一次性 6000 豆；辅助外聘老师完成 3000 豆。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>线上课程</td><td>计数</td><td>完成课程数</td><td>当月拍摄并上传完成的课程数</td><td>人员：$当前员工；完成方式：独立 / 辅助</td><td>线上课程豆</td><td>学习系统</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【示例公式】线上课程豆：<br>
        分支1: 完成方式 = 独立完成　＝ $完成课程数 × 6000<br>
        分支2: 完成方式 = 辅助完成　＝ $完成课程数 × 3000</p>

      <div class="h4sub">薪酬项：标签扣款（技术总监 / 技术副总）</div>
      <p class="doc-p"><strong>定义：</strong>推拿师新增标签第 3 个自然月回头率不达标人数 ×（−50 元）。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>新增标签追踪</td><td>计数</td><td>不达标人数</td><td>新增标签第 3 个自然月回头率不达标的人数</td><td>人员：$当前员工（经手）；月份：当月</td><td>标签扣款</td><td>数仓</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【公式示例】标签扣款 = 标签追踪表.不达标人数 ×（−50）。</p>

      <div class="h4sub">薪酬项：培训支出扣款（推拿之家总监）</div>
      <p class="doc-p"><strong>定义：</strong>研发、培训支出总额超额 × 0.5%，按季度考核。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>研发培训支出</td><td>金额</td><td>季度支出超额</td><td>支出总额 − 预算额（超出部分）</td><td>季度：当季</td><td>培训支出扣款</td><td>财务</td></tr>
        </tbody>
      </table>

      <div class="h4sub">薪酬项：保底豆（总监 / 副总 · 系统内计算）</div>
      <p class="doc-p"><strong>定义：</strong>当月豆累计低于人档保底则补足——技术总监 4000（李峰 / 张冬萍）/ 3800（陈阳 / 陈雪晴）；技术副总四档 2750 / 3750 / 5750 / 7750（姜丹 7750 = 月总收入保底 18000）。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 人档保底配<strong>通用配置-数据表</strong>（条件列：人员；取值列：保底豆数）；b. 系统内取当月豆累计比对补足，不建外部对象。</p>
    </div>

    <!-- 6.3.5 招聘 -->
    <div id="hq-63-hr" class="section">
      <div class="section-header">
        <h3>6.3.5 招聘（6 人）</h3>
      </div>

      <div class="h4sub">薪酬项：招生计件（新媒体运营 / 招生老师）</div>
      <p class="doc-p"><strong>定义：</strong>按当月招生人数走阶梯，每增一档计件工资 +500 元 / 月。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 新媒体阶梯 28 / 32 / 36 / 50 人，招生老师 14 / 16 / 18 / 25 人；b. 1 / 2 / 12 月按统一 18 人算；c. 每月招生人数 = 当月办理入职的推拿师和客户经理；d. 每月 24 人（新媒体）/ 12 人（招生老师）以下的基本工资 4250 / 3500 / 3000 按人（拆解至计件、保密、单位公积金）；e. 特别注意：招生老师 3 人每人一格，叶晴走"内部介绍"口径（实习综合收入 6400 ＋ 内部介绍回头客 × 3 元）。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>月度入职人数</td><td>计数</td><td>当月入职数</td><td>当月办理入职的推拿师和客户经理数（离职 ≥90 天视为首次入职）</td><td>月份：当月；岗位类型：推拿师 / 客户经理</td><td>招生计件</td><td>数仓</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【公式示例】招生计件 = 入职表.当月入职数 → 招生阶梯表.档位额（通用配置-数据表）。</p>

      <div class="h4sub">薪酬项：剪辑计件豆（人才库运营）</div>
      <p class="doc-p"><strong>定义：</strong>拍摄剪辑视频时长 × 10 元 / 分钟。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>剪辑记录</td><td>金额</td><td>剪辑时长</td><td>当月拍摄剪辑视频的时长（分钟）</td><td>人员：$当前员工；月份：当月</td><td>剪辑计件豆</td><td>业务系统</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【公式示例】剪辑计件豆 = 剪辑表.时长 × 10。</p>

      <div class="h4sub">薪酬项：招聘经理豆</div>
      <p class="doc-p"><strong>定义：</strong>推拿师 100 天内回头客 × 0.8 ＋ 招聘客户经理出勤 ≥90 天 × 50。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>100 天回头客</td><td>计数</td><td>100 天回头客数</td><td>本人招聘入职推拿师 100 天内（按出勤）的回头客数量</td><td>人员：$当前员工（经手）</td><td>招聘经理豆</td><td>数仓</td></tr>
          <tr><td>客经出勤</td><td>计数</td><td>达标月数</td><td>招聘的客户经理出勤 ≥90 天的月数</td><td>人员：$当前员工（经手）；月份：累计</td><td>招聘经理豆</td><td>数仓</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【公式示例】招聘经理豆 = 求和（$100 天回头客数 × 0.8）＋ $达标月数 × 50。</p>

      <div class="h4sub">薪酬项：新媒体指定豆（新媒体运营 · 常乐豆部分）</div>
      <p class="doc-p"><strong>定义：</strong>指定两人（陈国凤、伍冬非）回头客合计 × 1.2。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>指定人员回头客</td><td>计数</td><td>指定两人回头客合计</td><td>当月指定两名推拿师的回头客合计</td><td>人员：指定名单；月份：当月</td><td>新媒体豆</td><td>数仓</td></tr>
        </tbody>
      </table>

      <div class="h4sub">薪酬项：招聘成本扣款（招聘经理）</div>
      <p class="doc-p"><strong>定义：</strong>招聘单位成本超 1200 元 → 扣 0.5%。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>招聘成本</td><td>金额</td><td>单位招聘成本</td><td>当月招聘支出 ÷ 当月入职数</td><td>月份：当月</td><td>成本扣款</td><td>数仓</td></tr>
        </tbody>
      </table>
    </div>

    <!-- 6.3.6 人事 -->
    <div id="hq-63-personnel" class="section">
      <div class="section-header">
        <h3>6.3.6 人事（4 人）</h3>
      </div>

      <div class="h4sub">薪酬项：门店人事豆（门店人事）</div>
      <p class="doc-p"><strong>定义：</strong>床位人员配置比 ≥0.6 的门店数量 × 单价（非全计算 1 人次）。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 配置比 = 推拿师在岗人数 ÷ 床位数；b. 特别注意：单价原文为 XX 元，未给——挂 7.1.10。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>门店床位配置比</td><td>计数</td><td>达标门店数</td><td>辖区当月配置比 ≥0.6 的门店数</td><td>辖区：$当前员工辖区；月份：当月；配置比：≥0.6</td><td>门店人事豆</td><td>数仓</td></tr>
        </tbody>
      </table>

      <div class="h4sub">薪酬项：保底扣款（门店人事）</div>
      <p class="doc-p"><strong>定义：</strong>所有推拿师月保底薪资 ×（−3%）。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>推拿师保底薪资</td><td>金额</td><td>月保底薪资总额</td><td>当月全部推拿师保底薪资合计</td><td>月份：当月</td><td>保底扣款</td><td>数仓</td></tr>
        </tbody>
      </table>

      <div class="h4sub">薪酬项：客经成本扣款（门店人事）</div>
      <p class="doc-p"><strong>定义：</strong>按门店客户经理成本占比 ＞7.5%，每家店扣 5 元。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>客经成本占比</td><td>计数</td><td>超标门店数</td><td>当月客户经理成本占比 ＞7.5% 的门店数</td><td>辖区：$当前员工辖区；月份：当月；占比：＞7.5%</td><td>成本扣款</td><td>数仓</td></tr>
        </tbody>
      </table>
    </div>

    <!-- 6.3.7 用户中心 -->
    <div id="hq-63-user" class="section">
      <div class="section-header">
        <h3>6.3.7 用户中心（18 人）</h3>
      </div>

      <div class="h4sub">薪酬项：城市总豆（拓店提成 ＋ 利润提成 ＋ 住宿豆）</div>
      <p class="doc-p"><strong>定义：</strong>新店开拓提成 ＋ 季度利润提成 ＋ 川渝外住宿豆。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 拓店提成按城市店量阶梯：≤15 家 50000 元 / 店、16~40 家 40000 元 / 店、41 家及以上 30000 元 / 店（考核规则见《单店现金流模型》）；b. 利润提成：开拓者 / 接任者分档——接任者按城市店量 ≤15 家 5%、16~40 家 2%、＞40 家 0.5%；冯海霞 0.8%，重庆 2%、其他 5%；c. 住宿豆：川渝外每月 3000 豆，每周录入日程生成 25%。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>新店开业</td><td>计数</td><td>当月开业数 / 城市累计店量</td><td>当月新开门店数与城市累计门店数</td><td>城市：$当前员工城市；月份：当月</td><td>城市总豆 · 拓店提成</td><td>数仓</td></tr>
          <tr><td>城市季度利润</td><td>金额</td><td>季度净利润</td><td>当季城市净利润</td><td>城市：$当前员工城市；季度：当季</td><td>城市总豆 · 利润提成</td><td>数仓</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【示例公式】拓店提成：<br>
        分支1: 城市累计店量 ≤ 15 家　＝ $当月开业数 × 50000<br>
        分支2: 城市累计店量 16~40 家　＝ $当月开业数 × 40000<br>
        分支3: 城市累计店量 ≥ 41 家　＝ $当月开业数 × 30000<br>
        利润提成 = $季度净利润 × 分配比例（开拓者 / 接任者，按人 / 按店量配通用参数：冯海霞 0.8%，重庆 2%、其他 5%）。</p>

      <div class="h4sub">薪酬项：助理评价率豆（何彦 / 谭淋方）</div>
      <p class="doc-p"><strong>定义：</strong>辖区月会员评价率达标门店数 × 140，月保底 3000 豆。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 8 月起评价率 ≥70%、9 月起 ≥60%；b. 达标行取各店评价率，保底 3000 由系统内比对补足。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>会员评价率</td><td>计数</td><td>达标门店数</td><td>辖区当月评价率 ≥70%（9 月起 ≥60%）的门店数</td><td>辖区：$当前员工辖区；月份：当月；评价率：≥70% / ≥60%</td><td>助理评价率豆</td><td>数仓</td></tr>
        </tbody>
      </table>

      <div class="h4sub">薪酬项：刘思琪豆（城市总助理 · 单人标准）</div>
      <p class="doc-p"><strong>定义：</strong>7 月起达标门店数 × 200（30 店以内 / 大于 30 店 180），无保底；11 月起 × 250 / 180。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 数据对象同上（会员评价率）；b. 单价与档位按人单独配通用参数。</p>
      <p class="doc-p">【示例公式】刘思琪豆：<br>
        分支1: 月份 = 7~10 月 ∧ 辖区门店 ≤ 30 店　＝ $达标门店数 × 200<br>
        分支2: 月份 = 7~10 月 ∧ 辖区门店 ＞ 30 店　＝ $达标门店数 × 180<br>
        分支3: 月份 ≥ 11 月　＝ $达标门店数 × 250 / 180（同档位），无保底</p>

      <div class="h4sub">薪酬项：房美 / 刘庆豆（城市总助理 · 单店差额）</div>
      <p class="doc-p"><strong>定义：</strong>单店（实际营业额 − 目标营业额）× 5%。</p>
      <p class="doc-p"><strong>计算逻辑：</strong>a. 目标营业额配<strong>通用配置-数据表</strong>：汉城店 11.5 万、旗舰店 21.5 万、国际店 17 万、绵阳凯德 10 万。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>门店营业额</td><td>金额</td><td>实际营业额</td><td>当月单店实际营业额</td><td>门店：$当前员工负责门店；月份：当月</td><td>单店差额豆</td><td>数仓</td></tr>
        </tbody>
      </table>
      <p class="doc-p">【公式示例】单店差额豆 =（营业额表.实际营业额 − 目标营业额表.目标）× 5%，按店取多列相加。</p>

      <div class="h4sub">薪酬项：巡店扣豆（城市总 / 城市总助理）</div>
      <p class="doc-p"><strong>定义：</strong>巡店区域未完成的门店数 × 100（城市总 2026 年 7 月起执行、助理 6 月起）。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>巡店完成</td><td>计数</td><td>未完成门店数</td><td>当月巡店计划中未完成的门店数</td><td>人员：$当前员工；月份：当月；状态：未完成</td><td>巡店扣豆</td><td>业务系统</td></tr>
        </tbody>
      </table>

      <div class="h4sub">薪酬项：现金流扣款（何彦 / 刘思琪 / 谭淋方）</div>
      <p class="doc-p"><strong>定义：</strong>新店爬坡期结束的第 2 个自然季度开始，自然季度现金流 ＜−2 万，承担金额 = 季度现金流亏损总额 × 5%。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>城市季度利润</td><td>金额</td><td>季度现金流</td><td>当季城市现金流（含亏损额）</td><td>城市：$当前员工城市；季度：当季；状态：爬坡期已结束</td><td>现金流扣款</td><td>数仓</td></tr>
        </tbody>
      </table>

      <div class="h4sub">薪酬项：留存率扣款（品质主管）</div>
      <p class="doc-p"><strong>定义：</strong>投诉客户留存率 ＜50% → 扣 50 元。</p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 120px;">对象</th><th style="width: 70px;">类型</th><th style="width: 130px;">元数据名称</th><th style="width: 190px;">元数据定义</th><th style="width: 170px;">默认筛选</th><th style="width: 100px;">关联薪酬项</th><th>数仓</th></tr>
        </thead>
        <tbody>
          <tr><td>投诉留存率</td><td>金额</td><td>投诉留存率</td><td>当月投诉客户的留存率</td><td>月份：当月；人员：$当前员工（片区）</td><td>留存率扣款</td><td>数仓</td></tr>
        </tbody>
      </table>
    </div>

    <!-- 6.3.8 总裁办与财务 -->
    <div id="hq-63-exec" class="section">
      <div class="section-header">
        <h3>6.3.8 总裁办与财务（7 人）</h3>
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">岗位</th><th>数据对象 / 配置</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>A 组（董事长 / 总经理 / 运营副总裁）</strong></td><td>无外部数据对象——按天自动生成，计件 = 岗位薪酬标准表.计件标准额 ÷ 月天数基数；年终奖走调整发放（无对象）</td></tr>
          <tr><td><strong>B 组（首席信息官 / 财务三人）</strong></td><td>通用数据对象：工作日程（按天录入，次日 00:00 生成前一天），公式同 A 组</td></tr>
        </tbody>
      </table>
    </div>

    <!-- 事件指标口径 -->
    <div id="hq-63-gcol" class="section">
      <div class="section-header">
        <h3>G 列事件指标的算薪边界</h3>
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">类型</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>任职指标</strong></td><td>不胜任判定（连续 4 周产品方案未评审、单床位成本 ＞5 万、报修响应 ＞48h 等）——归人事考核，<strong>不进算薪、不建数据对象</strong></td></tr>
          <tr><td><strong>处罚指标</strong></td><td>有事实源＋单价的（超期天数 / 成本占比 / 留存率 / 巡店 / 标签）按数据对象算，进扣款或扣豆；纯人工核定的（税务滞纳金 100% 承担）按调整发放</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>对齐声明：</strong>本节为数据对象设计的逐薪酬项底账，表达范式与业务岗位薪酬项梳理一致——单价 / 比例来源写在示例公式下（配通用配置中心），示例公式带分支；
        待逐岗位对齐后更新。单价未给出的（门店人事豆单价）原文即为 XX 元，挂 7.1.10。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'hq-63', label: '6.3 分岗位薪酬项与数据对象' },
  { id: 'hq-63-common', label: '　　6.3.1 全岗位通用：固定起始值与通用对象' },
  { id: 'hq-63-digital', label: '　　6.3.2 数字化中心（24 人）' },
  { id: 'hq-63-supply', label: '　　6.3.3 供应链管理（11 人）' },
  { id: 'hq-63-rd', label: '　　6.3.4 研发（19 人）' },
  { id: 'hq-63-hr', label: '　　6.3.5 招聘（6 人）' },
  { id: 'hq-63-personnel', label: '　　6.3.6 人事（4 人）' },
  { id: 'hq-63-user', label: '　　6.3.7 用户中心（18 人）' },
  { id: 'hq-63-exec', label: '　　6.3.8 总裁办与财务（7 人）' },
  { id: 'hq-63-gcol', label: '　　G 列事件指标的算薪边界' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/hq-salary' },
  { label: '六、功能详细说明', to: '/docs/hq-salary/features' },
  { label: '6.3 分岗位薪酬项与数据对象' }
]
</script>

<style scoped src="./doc-base.css"></style>
