/**
 * 「人事服务 Agent2」文档模块的章节元数据（单一数据源）。
 *
 * 同时供：文档中心左侧菜单（menu.js）+ 路由（routes.js）+ 索引页章节卡片。
 * 改一处，三处自动同步。
 *
 * 章节按公司 PRD 模板编号：一、版本信息 / 二、变更日志 / 三、文档说明 / 四、需求背景 /
 * 五、需求范围 / 六、功能详细说明（6.1–6.10 见 hrServiceAgentChapters）/ 七、附录。
 *
 * 组织原则（与旧版人事服务 Agent 文档的区别）：
 *   **五类场景平级** —— 薪酬不再独占结构，请假 / 调班顶班 / 离职 / 特殊联系各成一章；
 *   薪酬因最复杂而篇幅最长，但不因此压掉其他四类的规则位置。
 *
 * 章序即一次提问的行走路径：总链路 → 域判定 → 五类各自的走位 → 共用规则 → 争议升级 → 界面。
 *
 * 薪酬既有资产完整保留：原 6.1 取数范围 → 6.3.1；原 6.2 围墙 → 6.3.2 + 6.8；
 * 原 6.3 分层 → 6.3.3 + 6.8；原 6.4 求证链 → 6.3.4；原 6.6 争议升级 → 6.3.5 + 6.9。
 */
export const hrServiceAgentChapters = [
  {
    id: 'version',
    order: '一',
    title: '版本信息',
    nav: '版本信息',
    subtitle: '文档身份、负责人与适用范围',
    routeName: 'doc-hr-service-agent-version',
    path: '/docs/hr-service-agent/version',
    file: 'sections/HA01Version.vue'
  },
  {
    id: 'changelog',
    order: '二',
    title: '变更日志',
    nav: '变更日志',
    subtitle: '本版为重构首版，之后同一轮修订就地更新',
    routeName: 'doc-hr-service-agent-changelog',
    path: '/docs/hr-service-agent/changelog',
    file: 'sections/HA02Changelog.vue'
  },
  {
    id: 'notes',
    order: '三',
    title: '文档说明',
    nav: '文档说明',
    subtitle: '跨章节共用名词口径，先在这里定死',
    routeName: 'doc-hr-service-agent-notes',
    path: '/docs/hr-service-agent/notes',
    file: 'sections/HA03Notes.vue'
  },
  {
    id: 'background',
    order: '四',
    title: '需求背景',
    nav: '需求背景',
    subtitle: '员工找人事原本只有一条路：直接问人',
    routeName: 'doc-hr-service-agent-background',
    path: '/docs/hr-service-agent/background',
    file: 'sections/HA04Background.vue'
  },
  {
    id: 'scope',
    order: '五',
    title: '需求范围',
    nav: '需求范围',
    subtitle: '五类场景平级接入；三个岗位可查；两段式减量',
    routeName: 'doc-hr-service-agent-scope',
    path: '/docs/hr-service-agent/scope',
    file: 'sections/HA05Scope.vue'
  },
  {
    id: 'features',
    order: '六',
    title: '功能详细说明',
    nav: '功能详细说明',
    subtitle: '6.1 总链路 + 6.2 域判定 + 6.3 薪酬 + 6.4 请假 + 6.5 调班顶班 + 6.6 离职 + 6.7 特殊联系 + 6.8 共用规则 + 6.9 争议升级 + 6.10 界面',
    routeName: 'doc-hr-service-agent-features',
    path: '/docs/hr-service-agent/features',
    file: 'HrServiceAgentFeatures.vue'
  },
  {
    id: 'appendix',
    order: '七',
    title: '附录：已拍板与待决',
    nav: '附录',
    subtitle: '已拍板口径 + 六条挂起事项（归属方 + 卡在哪）+ 三岗位薪酬项底账',
    routeName: 'doc-hr-service-agent-appendix',
    path: '/docs/hr-service-agent/appendix',
    file: 'sections/HA07Appendix.vue'
  }
]

/**
 * 第六章「功能详细说明」下的功能章节（6.1–6.10）。
 *
 * 章序 = 一次提问的行走路径：
 *   6.1 总链路（一张图看全貌）→ 6.2 域判定（分到五条路）→ 6.3–6.7 五类各自走位
 *   → 6.8 共用规则（围墙 / 分层 / 通道 / 会话）→ 6.9 争议升级 → 6.10 界面。
 *
 * 编号 6.x 只在第六章内部使用。
 */
export const hrServiceAgentFeatureChapters = [
  {
    id: '6-1',
    no: '6.1',
    title: '总链路',
    nav: '总链路',
    subtitle: '一次提问怎么走完：入口 → 域判定 → 五条路 → 出口，一张图看全貌',
    routeName: 'doc-hr-service-agent-6-1',
    path: '/docs/hr-service-agent/6-1',
    file: 'sections/HA61Pipeline.vue'
  },
  {
    id: '6-2',
    no: '6.2',
    title: '域判定',
    nav: '域判定',
    subtitle: '一句话分到五条路之一：按岗位底账判定，硬规则不靠模型猜',
    routeName: 'doc-hr-service-agent-6-2',
    path: '/docs/hr-service-agent/6-2',
    file: 'sections/HA62Routing.vue'
  },
  {
    id: '6-3',
    no: '6.3',
    title: '薪酬：查与证',
    nav: '薪酬',
    subtitle: '能查什么 → 不能说什么 → 答到多深 → 怎么证明 → 不服怎么办（五节）',
    routeName: 'doc-hr-service-agent-6-3',
    path: '/docs/hr-service-agent/6-3',
    file: 'sections/HA63Salary.vue'
  },
  {
    id: '6-4',
    no: '6.4',
    title: '请假',
    nav: '请假',
    subtitle: '唯一能自动就不找人事的一类：先看余额，标准内直接过，超出转审核',
    routeName: 'doc-hr-service-agent-6-4',
    path: '/docs/hr-service-agent/6-4',
    file: 'sections/HA64Leave.vue'
  },
  {
    id: '6-5',
    no: '6.5',
    title: '调班顶班',
    nav: '调班顶班',
    subtitle: '人事协调排班：要素收齐转人事，不判断可行性',
    routeName: 'doc-hr-service-agent-6-5',
    path: '/docs/hr-service-agent/6-5',
    file: 'sections/HA65Shift.vue'
  },
  {
    id: '6-6',
    no: '6.6',
    title: '离职',
    nav: '离职',
    subtitle: '只交付事实与实际离职日期；需办理的转人事',
    routeName: 'doc-hr-service-agent-6-6',
    path: '/docs/hr-service-agent/6-6',
    file: 'sections/HA66Resign.vue'
  },
  {
    id: '6-7',
    no: '6.7',
    title: '特殊联系',
    nav: '特殊联系',
    subtitle: '唯一可自由描述的通道：月限 1 次，只做收件与转交',
    routeName: 'doc-hr-service-agent-6-7',
    path: '/docs/hr-service-agent/6-7',
    file: 'sections/HA67Special.vue'
  },
  {
    id: '6-8',
    no: '6.8',
    title: '五类共用规则',
    nav: '共用规则',
    subtitle: '三道通用围墙 · 四层作答深度 · 通道与额度 · 会话生命周期',
    routeName: 'doc-hr-service-agent-6-8',
    path: '/docs/hr-service-agent/6-8',
    file: 'sections/HA68Common.vue'
  },
  {
    id: '6-9',
    no: '6.9',
    title: '争议升级与工单',
    nav: '争议升级',
    subtitle: '只薪酬有：归因 → 取证 → 复核闸门 → 成单 → 预核查与优先级 → 人事处理',
    routeName: 'doc-hr-service-agent-6-9',
    path: '/docs/hr-service-agent/6-9',
    file: 'sections/HA69Escalate.vue'
  },
  {
    id: '6-10',
    no: '6.10',
    title: '移动端界面与人事侧',
    nav: '界面',
    subtitle: '员工侧三个模块 + 人事侧两个模块，各自的界面与走位',
    routeName: 'doc-hr-service-agent-6-10',
    path: '/docs/hr-service-agent/6-10',
    file: 'sections/HA610Mobile.vue'
  }
]
