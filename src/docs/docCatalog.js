/**
 * 文档中心「目录页」（/docs）的卡片数据源。
 *
 * 与 menu.js 的分工：
 *   menu.js     左栏导航 —— 分组、图标、gate id、章节叶子
 *   本文件       目录页卡片 —— 一句话定位、版本标记、篇幅、入口地址
 *
 * 新增文档时两处都要动：menu.js 加入口，这里加一张卡；`gateId` 必须与菜单节点的 index 一致，
 * 这样 /gate 里把文档隐藏后，目录页也不会留一张点得进去的空卡。
 *
 * 字段：
 *   gateId  对应菜单 index（受 gate 显隐控制）
 *   title   卡片标题（与菜单 label 同名，不加序号）
 *   meta    版本 / 形态标记，如 v2.1 · 2026-06-05
 *   desc    一句话说明这份文档回答什么问题
 *   scope   篇幅，如「11 章」「单页」「7 章 + 6 个功能章节」
 *   updated 最近更新时间（目录页取最大值显示）
 */
export const docGroups = [
  {
    key: 'hr-center',
    label: '人事中心',
    desc: '排班策略与员工统一人事服务：排班规则、五类场景分流、自助求证与人事工单',
    docs: [
      {
        gateId: 'doc-hr-center',
        title: '排班策略 · 产品需求说明',
        meta: 'v3.0 基线 · 2026-11-12',
        desc: '四岗位现行排班现状 + 架构对比（一条策略装四件事 vs 四层各管一件事）+ v3 框架：容器 → 时段 → 获取规则 → 排班结果表',
        scope: '8 章 + 10 个功能章节',
        updated: '2026-11-24',
        path: '/docs/hr-schedule'
      },
      {
        gateId: 'doc-salary-agent',
        title: '人事服务 v1',
        meta: 'v2.10 · 2026-12-01',
        desc: '员工日常找人事的统一入口【人事服务】：Agent 一线接待、按域分流——薪酬查询与求证（三岗位底账、两层围墙、四层应答深度、支撑侧数据源与政策资料仓库、完整求证链、争议升级与薪酬工单）走薪酬域，请假 / 离职 / 参保等域外事项走事务单',
        scope: '7 章 + 5 个功能章节',
        updated: '2026-12-01',
        path: '/docs/salary-agent'
      },
      {
        gateId: 'doc-hr-service-agent',
        title: '人事服务 v2',
        meta: 'v1.0 · 2026-12-01',
        desc: '五类场景平级的重写版：薪酬 / 请假 / 调班顶班 / 离职 / 特殊联系各成一章，共用规则（三道围墙、四层作答深度、通道额度、会话生命周期）抽到 6.8 只写一遍；薪酬既有口径一项不丢，只换位置',
        scope: '7 章 + 10 个功能章节',
        updated: '2026-12-01',
        path: '/docs/hr-service-agent'
      }
    ]
  },
  {
    key: 'payroll',
    label: '薪酬引擎',
    desc: '薪酬项怎么配、钱怎么算出来、工资条怎么组装',
    docs: [
      {
        gateId: 'doc-product-v2-phase1',
        title: '产品需求 v2（阶段 1）',
        meta: '阶段 1 落地版',
        desc: '按章拆页的落地范围产品需求，从版本信息一直到功能详细说明',
        scope: '11 章',
        path: '/docs/product-v2-phase1'
      },
      {
        gateId: 'doc-product-v2',
        title: '产品需求 v2',
        meta: 'v2.1 · 2026-06-05',
        desc: '不同用工形式下，入职合作、福利保障配置、薪酬计算与发放的全流程',
        scope: '单页 + 1 个子页',
        updated: '2026-06-05',
        path: '/docs/product-v2'
      },
      {
        gateId: 'doc-product-v1',
        title: '产品需求 v1',
        meta: 'v1.2 · 2026-05-22',
        desc: '全职 / 兼职的薪酬项配置、计算节点与工资条组装流程',
        scope: '单页',
        updated: '2026-05-22',
        path: '/docs/product-v1'
      },
      {
        gateId: 'doc-general-param',
        title: '通用参数（升级）',
        meta: 'v1.0 · 2026-11-10',
        desc: '会变的数字从公式里搬出来：参数存数据、引用处定怎么取；含保底时薪与客次单价的配置示例',
        scope: '7 章 + 3 个功能章节',
        updated: '2026-11-10',
        path: '/docs/general-param'
      },
      {
        gateId: 'doc-policy-repo',
        title: '政策资料仓库',
        meta: 'v1.0 · 2026-12-02',
        desc: '所有场景共用的支撑侧资料维护中心：维护留痕（谁 / 何时 / 什么动作）、加工状态三态可观察（待索引 / 索引中 / 已索引）、生效语义 = 被向量化可被 Agent 使用、应答照当前生效版本；含 Web 端维护功能',
        scope: '7 章 + 5 个功能章节',
        updated: '2026-12-02',
        path: '/docs/policy-repo'
      },
      {
        gateId: 'doc-hq-salary',
        title: '总部岗位薪酬',
        meta: 'v0.2 · 2026-12-15',
        desc: '把财务线下预算口径翻译成模块化薪酬：第五章讲设计架构（四层全景 + 通用计算逻辑 + 职责边界），第六章 6.1 通用说明、6.2 分岗位概览、6.3 分岗位薪酬项与数据对象（数据对象设计主章节）',
        scope: '7 章 + 3 个功能章节',
        updated: '2026-12-15',
        path: '/docs/hq-salary'
      },
      {
        gateId: 'doc-compensation-strategy',
        title: '发放策略v2',
        meta: 'v0.2 · 2026-12-16',
        desc: '发放策略加【策略类型】内部枚举（工资 / 常乐豆 / 补偿金）：一条策略只属一类、只挂本类单据，详情按类型只渲染本类映射；补偿金类型从数仓两个数据对象接住，配薪酬项 / 扣减项（按条件取值）+ 新增【补偿金个税】系统项，产出补偿金单，人员薪酬明细按单据类型拆行',
        scope: '7 章 + 5 个功能章节',
        updated: '2026-12-16',
        path: '/docs/compensation-strategy'
      }
    ]
  },
  {
    key: 'hr',
    label: '人事与假勤',
    desc: '异动、福利、假勤口径 —— 与薪酬计算互为上下游的那几层',
    docs: [
      {
        gateId: 'doc-personnel-change-flow',
        title: '人员异动流程',
        desc: '转正、调岗、调薪等异动从发起到落地的功能流程与需求说明',
        scope: '2 节',
        path: '/docs/personnel-change-flow'
      },
      {
        gateId: 'doc-welfare-guide',
        title: '员工福利保障',
        meta: 'v2.0 · 2026-06-02',
        desc: '城市基准系数、岗位薪酬模板、员工福利保障与薪酬计算之间的关系',
        scope: '单页',
        updated: '2026-06-02',
        path: '/docs/welfare-guide'
      },
      {
        gateId: 'doc-leave-reform',
        title: '假勤管理（重构）',
        desc: '出勤方案、假期类型定性、额度来源与余额口径 —— 只处理自己这一环',
        scope: '1 章',
        path: '/docs/leave-reform/overview'
      }
    ]
  },
  {
    key: 'resign',
    label: '离职流程',
    desc: '从员工提出到次月补偿金到账，一条完整的链路',
    docs: [
      {
        gateId: 'doc-resign-flow',
        title: '离职流程 · 产品需求说明',
        meta: 'v0.3 · 2026-10-26',
        desc: '发起 → 离职需求审核 → 交接 → 签署 → 次月补偿金计算与发放；含前置模板配置',
        scope: '7 章 + 6 个功能章节',
        updated: '2026-10-26',
        path: '/docs/resign-flow'
      }
    ]
  },
  {
    key: 'orchestration',
    label: '事件编排',
    desc: '一件事如何被定义成可办子事件：提示词、子事件清单、按事实生成、办理与交付',
    docs: [
      {
        gateId: 'doc-orchestration',
        title: '事件编排 · 产品需求说明',
        meta: 'v0.1 · 2026-10-30',
        desc: '一件事 = 一套提示词 + 一份子事件清单 + 一个触点；定义期不生成树，触发时按人与事实生成',
        scope: '7 章 + 6 个功能章节',
        updated: '2026-10-30',
        path: '/docs/orchestration'
      }
    ]
  },
  {
    key: 'parttime',
    label: '非全客户经理',
    desc: '需求配置、任务生成、移动端承接与运营跟踪',
    docs: [
      {
        gateId: 'doc-parttime-account-manager',
        title: '非全客户经理 · 产品需求说明',
        meta: 'v1.0 · 2026-11-05',
        desc: '门店按「周 × 时段 × 名额」提需求，周四定时或手动发布任务，移动端承接与打卡，Web 跟踪，薪酬按门店主体读取保底时薪（保底金额 = 打卡有效工时 × 时薪）与单价；含三层对象、六类来源与全局流程图',
        scope: '7 章 + 8 个功能章节',
        updated: '2026-11-06',
        path: '/docs/parttime-account-manager'
      }
    ]
  }
]
