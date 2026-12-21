/**
 * 「发放策略」文档模块的章节元数据（单一数据源，原地升级自「补偿金发放策略」）。
 *
 * 挂在【模块化薪酬】分组下。同时供：文档中心左侧菜单（menu.js）+ 路由（routes.js）
 * + 索引页章节卡片（CompensationStrategyGuide.vue）。
 *
 * 核心命题：发放策略带「策略类型」（工资 / 常乐豆 / 补偿金，内部枚举），一条策略只属一类、
 *   只携带本类单据，详情页只呈现本类映射区。本文档以补偿金类型为主线（分工调整后薪酬侧如何接住补偿金），
 *   同时讲清类型枚举下三类策略的列表 / 详情呈现与人员薪酬明细的按单据类型拆行。
 *   报税 / 付款单 / 打款 / 计提属下游，本文档不写。
 *
 * 章节按公司 PRD 模板编号：一、版本信息 / 二、变更日志 / 三、文档说明 / 四、需求背景 /
 * 五、需求范围（设计架构） / 六、功能详细说明（6.1~6.5） / 七、附录。
 */
export const compensationStrategyChapters = [
  {
    id: 'version',
    order: '一',
    title: '版本信息',
    nav: '版本信息',
    subtitle: '文档身份、负责人与适用范围',
    routeName: 'doc-compensation-strategy-version',
    path: '/docs/compensation-strategy/version',
    file: 'sections/CS01Version.vue'
  },
  {
    id: 'changelog',
    order: '二',
    title: '变更日志',
    nav: '变更日志',
    subtitle: '本轮成文只留一条日志，之后同轮修订就地更新',
    routeName: 'doc-compensation-strategy-changelog',
    path: '/docs/compensation-strategy/changelog',
    file: 'sections/CS02Changelog.vue'
  },
  {
    id: 'notes',
    order: '三',
    title: '文档说明',
    nav: '文档说明',
    subtitle: '跨章节共用的名词口径，先在这里定死',
    routeName: 'doc-compensation-strategy-notes',
    path: '/docs/compensation-strategy/notes',
    file: 'sections/CS03Notes.vue'
  },
  {
    id: 'background',
    order: '四',
    title: '需求背景',
    nav: '需求背景',
    subtitle: '分工调整：离职侧归业务，薪酬侧只需接住补偿金',
    routeName: 'doc-compensation-strategy-background',
    path: '/docs/compensation-strategy/background',
    file: 'sections/CS04Background.vue'
  },
  {
    id: 'scope',
    order: '五',
    title: '需求范围',
    nav: '需求范围',
    subtitle: '设计架构：一张全景图 + 一条职责边界 + 一套通用计算逻辑 + 做与不做',
    routeName: 'doc-compensation-strategy-scope',
    path: '/docs/compensation-strategy/scope',
    file: 'sections/CS05Scope.vue'
  },
  {
    id: 'features',
    order: '六',
    title: '功能详细说明',
    nav: '功能详细说明',
    subtitle: '按薪酬侧职责组织：接住数据对象 → 配薪酬项/扣减项 → 发放策略 → 计算与个税 → 产出单据',
    routeName: 'doc-compensation-strategy-features',
    path: '/docs/compensation-strategy/features',
    file: 'CompensationStrategyFeatures.vue'
  },
  {
    id: 'appendix',
    order: '七',
    title: '附录',
    nav: '附录',
    subtitle: '7.1 名词与字段字典 · 7.2 与离职流程文档的边界 · 7.3 待决事项',
    routeName: 'doc-compensation-strategy-appendix',
    path: '/docs/compensation-strategy/appendix',
    file: 'sections/CS07Appendix.vue'
  }
]

/**
 * 第六章「功能详细说明」下的功能章节。
 * 编号 6.x 只在第六章内部使用 —— 沿薪酬侧接住补偿金的动作顺序展开。
 */
export const compensationStrategyFeatureChapters = [
  {
    id: '6-1',
    no: '6.1',
    title: '接住什么：两个数据对象与一条边界',
    nav: '接住什么',
    subtitle: '上游交出两个数（协商现金 / 走补偿金通道的豆余额），薪酬侧只接数、不重算金额',
    routeName: 'doc-compensation-strategy-6-1',
    path: '/docs/compensation-strategy/6-1',
    file: 'sections/CS61Intake.vue'
  },
  {
    id: '6-2',
    no: '6.2',
    title: '配薪酬项与扣减项：按条件取值',
    nav: '配薪酬项与扣减项',
    subtitle: '两个数各配一个薪酬项 / 扣减项，公式写「表名.列名」按条件取值；新增【补偿金个税】系统项',
    routeName: 'doc-compensation-strategy-6-2',
    path: '/docs/compensation-strategy/6-2',
    file: 'sections/CS62Items.vue'
  },
  {
    id: '6-3',
    no: '6.3',
    title: '发放策略配置：按策略类型配本类映射',
    nav: '发放策略配置',
    subtitle: '策略类型为内部枚举（工资 / 常乐豆 / 补偿金）；一条策略只属一类、只挂本类单据，详情只呈现本类映射区（无页签）',
    routeName: 'doc-compensation-strategy-6-3',
    path: '/docs/compensation-strategy/6-3',
    file: 'sections/CS63Strategy.vue'
  },
  {
    id: '6-4',
    no: '6.4',
    title: '取值计算与补偿金个税',
    nav: '取值计算与个税',
    subtitle: '余额冻结后启动，取上月内离职的人；两个数据对象按条件取值相加，减补偿金个税',
    routeName: 'doc-compensation-strategy-6-4',
    path: '/docs/compensation-strategy/6-4',
    file: 'sections/CS64Calc.vue'
  },
  {
    id: '6-5',
    no: '6.5',
    title: '产出补偿金单',
    nav: '产出补偿金单',
    subtitle: '产出补偿金单；人员薪酬明细按单据类型拆行展示，单据列承载补偿金金额',
    routeName: 'doc-compensation-strategy-6-5',
    path: '/docs/compensation-strategy/6-5',
    file: 'sections/CS65Output.vue'
  }
]
