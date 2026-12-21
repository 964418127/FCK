/**
 * 「总部岗位薪酬」文档模块的章节元数据（单一数据源）。
 *
 * 挂在【模块化薪酬】分组下。同时供：文档中心左侧菜单（menu.js）+ 路由（routes.js）
 * + 索引页章节卡片（HqSalaryGuide.vue）。
 *
 * 核心命题：把财务线下预算口径（一张费用预算表里的人话规则）翻译成模块化薪酬——
 *   第五章讲设计架构：四层全景 + 一套通用计算逻辑 + 一条职责边界；
 *   讲清楚「薪酬侧配算」与「外部系统供数（元数据 / 事实数据）」的分工；
 *   第六章按这条边界组织：6.1 通用说明（所有岗位共用机制）+ 6.2 分岗位专属说明（逐类差异）。
 *
 * 章节按公司 PRD 模板编号：一、版本信息 / 二、变更日志 / 三、文档说明 / 四、需求背景 /
 * 五、需求范围（设计架构） / 六、功能详细说明（6.1 通用说明 / 6.2 分岗位专属说明） / 七、附录。
 */
export const hqSalaryChapters = [
  {
    id: 'version',
    order: '一',
    title: '版本信息',
    nav: '版本信息',
    subtitle: '文档身份、负责人与适用范围',
    routeName: 'doc-hq-salary-version',
    path: '/docs/hq-salary/version',
    file: 'sections/HQ01Version.vue'
  },
  {
    id: 'changelog',
    order: '二',
    title: '变更日志',
    nav: '变更日志',
    subtitle: '本轮成文只留一条日志，之后同轮修订就地更新',
    routeName: 'doc-hq-salary-changelog',
    path: '/docs/hq-salary/changelog',
    file: 'sections/HQ02Changelog.vue'
  },
  {
    id: 'notes',
    order: '三',
    title: '文档说明',
    nav: '文档说明',
    subtitle: '跨章节共用的名词口径，先在这里定死',
    routeName: 'doc-hq-salary-notes',
    path: '/docs/hq-salary/notes',
    file: 'sections/HQ03Notes.vue'
  },
  {
    id: 'background',
    order: '四',
    title: '需求背景',
    nav: '需求背景',
    subtitle: '总部岗位薪酬还停在财务线下的预算表里，没进模块化薪酬',
    routeName: 'doc-hq-salary-background',
    path: '/docs/hq-salary/background',
    file: 'sections/HQ04Background.vue'
  },
  {
    id: 'scope',
    order: '五',
    title: '需求范围',
    nav: '需求范围',
    subtitle: '设计架构：四层全景 + 通用计算逻辑 + 职责边界',
    routeName: 'doc-hq-salary-scope',
    path: '/docs/hq-salary/scope',
    file: 'sections/HQ05Scope.vue'
  },
  {
    id: 'features',
    order: '六',
    title: '功能详细说明',
    nav: '功能详细说明',
    subtitle: '按职责边界组织：6.1 通用说明 · 6.2 分岗位专属说明',
    routeName: 'doc-hq-salary-features',
    path: '/docs/hq-salary/features',
    file: 'HqSalaryFeatures.vue'
  },
  {
    id: 'appendix',
    order: '七',
    title: '附录',
    nav: '附录',
    subtitle: '7.1 待决事项 · 7.2 总部岗位与薪酬构成对照',
    routeName: 'doc-hq-salary-appendix',
    path: '/docs/hq-salary/appendix',
    file: 'sections/HQ07Appendix.vue'
  }
]

/**
 * 第六章「功能详细说明」下的功能章节。
 * 编号 6.x 只在第六章内部使用。分两节：
 *   6.1 通用说明——所有岗位共用的一套机制，按职责边界组织（薪酬侧配算 vs 外部供数）；
 *   6.2 分岗位专属说明——按岗位类逐类说明各自的金额配置、数据对象、试用期与释放节奏。
 */
export const hqSalaryFeatureChapters = [
  {
    id: '6-1',
    no: '6.1',
    title: '通用说明',
    nav: '通用说明',
    subtitle: '一条职责边界 + 任职信息 / 数据对象 + 通用配置 + 薪酬项策略 + 计算发放与看板 + 试用期机制',
    routeName: 'doc-hq-salary-6-1',
    path: '/docs/hq-salary/6-1',
    file: 'sections/HQ61General.vue'
  },
  {
    id: '6-2',
    no: '6.2',
    title: '分岗位专属说明',
    nav: '分岗位专属',
    subtitle: '按岗位类逐类概览：挂哪些薪酬项、金额怎么配、要哪些数据对象、试用期口径、释放节奏',
    routeName: 'doc-hq-salary-6-2',
    path: '/docs/hq-salary/6-2',
    file: 'sections/HQ62ByPosition.vue'
  },
  {
    id: '6-3',
    no: '6.3',
    title: '分岗位薪酬项与数据对象',
    nav: '薪酬项与数据对象',
    subtitle: '数据对象设计主章节：按岗位类逐薪酬项——定义 → 计算逻辑 → 数据对象 & 元数据 → 公式示例',
    routeName: 'doc-hq-salary-6-3',
    path: '/docs/hq-salary/6-3',
    file: 'sections/HQ63DataObjects.vue'
  }
]
