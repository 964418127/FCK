/**
 * 文档中心左侧菜单数据源。
 * 被 DocCenterLayout.vue 运行时 import 使用；
 * 未来生成静态 HTML 时也可 import 此文件序列化输出导航。
 *
 * 数据形态：树形数组。
 *   index   - 节点唯一标识（vue-router name 或分组 key）
 *   label   - 显示文本
 *   icon    - Element Plus 图标组件（运行时用）
 *   children - 子节点（数组）
 *
 * 渲染规则（见 MultiLevelMenu.vue）：
 *   - 一级有 children → 一级分组（可折叠）
 *   - 二级有 children → 二级分组（可折叠）
 *   - 二级无 children → 二级页面（叶子）
 *   - 三级永远是叶子页面，点击 router.push({ name: index })
 */
import { Document, InfoFilled, Reading, UserFilled, Clock, SwitchButton, HomeFilled, Connection, OfficeBuilding } from '@element-plus/icons-vue'
import { v2phase1Chapters } from './chapters.js'
import { leaveReformChapters } from './leaveReformChapters.js'
import { resignChapters, featureChapters } from './resignChapters.js'
import { orchChapters, orchFeatureChapters } from './orchestrationChapters.js'
import { parttimeChapters, parttimeFeatureChapters } from './parttimeChapters.js'
import { generalParamChapters, generalParamFeatureChapters } from './generalParamChapters.js'
import { salaryAgentChapters, salaryAgentFeatureChapters, salaryAgentAppendixChapters } from './salaryAgentChapters.js'
import { hqSalaryChapters, hqSalaryFeatureChapters } from './hqSalaryChapters.js'
import { compensationStrategyChapters, compensationStrategyFeatureChapters } from './compensationStrategyChapters.js'
import { hrServiceAgentChapters, hrServiceAgentFeatureChapters } from './hrServiceAgentChapters.js'
import { policyRepoChapters, policyRepoFeatureChapters } from './policyRepoChapters.js'
import { hrScheduleChapters, hrScheduleFeatureChapters } from './hrScheduleChapters.js'

// 把 chapters 转换成菜单叶子节点
const v2phase1MenuChildren = v2phase1Chapters.map(ch => ({
  index: ch.routeName,
  label: `${ch.order}、${ch.title}`
}))

// 假勤重构模块：同样由章节元数据生成，与路由保持单一数据源
const leaveReformMenuChildren = leaveReformChapters.map(ch => ({
  index: ch.routeName,
  label: `${ch.order}、${ch.title}`
}))

// 离职流程模块：一份文档（索引页）+ 章节叶子。
// 侧边栏最多三级，「六、功能详细说明」的 6.x 不再往下嵌，改用一级缩进（indent）表示归属。
const resignChapterMenu = resignChapters.flatMap(ch => {
  const node = { index: ch.routeName, label: `${ch.order}、${ch.nav || ch.title}` }
  if (ch.id !== 'features') return [node]
  return [
    node,
    ...featureChapters.map(f => ({ index: f.routeName, label: `${f.no} ${f.nav || f.title}`, indent: true }))
  ]
})

// 事件编排模块：同样由章节元数据展开（6.x 用一级缩进表示归属，与离职流程同一套写法）
const orchChapterMenu = orchChapters.flatMap(ch => {
  const node = { index: ch.routeName, label: `${ch.order}、${ch.nav || ch.title}` }
  if (ch.id !== 'features') return [node]
  return [
    node,
    ...orchFeatureChapters.map(f => ({ index: f.routeName, label: `${f.no} ${f.nav || f.title}`, indent: true }))
  ]
})

// 非全客户经理模块：同离职流程写法，6.x 用一级缩进表示归属。
// 菜单名取 nav（纯名词），不取 title —— title 带定语与括号说明，塞进侧栏太长。
const parttimeChapterMenu = parttimeChapters.flatMap(ch => {
  const node = { index: ch.routeName, label: `${ch.order}、${ch.nav || ch.title}` }
  if (ch.id !== 'features') return [node]
  return [
    node,
    ...parttimeFeatureChapters.map(f => ({ index: f.routeName, label: `${f.no} ${f.nav || f.title}`, indent: true }))
  ]
})

// 人事中心 · 排班策略模块：同离职流程写法，6.x 用一级缩进表示归属。
const hrScheduleChapterMenu = hrScheduleChapters.flatMap(ch => {
  const node = { index: ch.routeName, label: `${ch.order}、${ch.nav || ch.title}` }
  if (ch.id !== 'features') return [node]
  return [
    node,
    ...hrScheduleFeatureChapters.map(f => ({ index: f.routeName, label: `${f.no} ${f.nav || f.title}`, indent: true }))
  ]
})

// 通用参数（升级）模块：与非全同一套写法，6.x 用一级缩进表示归属。
const generalParamChapterMenu = generalParamChapters.flatMap(ch => {
  const node = { index: ch.routeName, label: `${ch.order}、${ch.nav || ch.title}` }
  if (ch.id !== 'features') return [node]
  return [
    node,
    ...generalParamFeatureChapters.map(f => ({ index: f.routeName, label: `${f.no} ${f.nav || f.title}`, indent: true }))
  ]
})

// 薪酬查询 Agent 模块：与通用参数同一套写法，6.x 用一级缩进表示归属。
const salaryAgentChapterMenu = salaryAgentChapters.flatMap(ch => {
  const node = { index: ch.routeName, label: `${ch.order}、${ch.nav || ch.title}` }
  if (ch.id === 'features') {
    return [
      node,
      ...salaryAgentFeatureChapters.map(f => ({ index: f.routeName, label: `${f.no} ${f.nav || f.title}`, indent: true }))
    ]
  }
  if (ch.id === 'appendix') {
    return [
      node,
      ...salaryAgentAppendixChapters.map(f => ({ index: f.routeName, label: `${f.no} ${f.nav || f.title}`, indent: true }))
    ]
  }
  return [node]
})

// 人事服务 Agent2：五类平级，第六章下 10 个功能章节缩进一层。
const hrServiceAgentChapterMenu = hrServiceAgentChapters.flatMap(ch => {
  const node = { index: ch.routeName, label: `${ch.order}、${ch.nav || ch.title}` }
  if (ch.id === 'features') {
    return [
      node,
      ...hrServiceAgentFeatureChapters.map(f => ({ index: f.routeName, label: `${f.no} ${f.nav || f.title}`, indent: true }))
    ]
  }
  return [node]
})

// 政策资料仓库：通用支撑侧功能，第六章下功能章节缩进一层。
const policyRepoChapterMenu = policyRepoChapters.flatMap(ch => {
  const node = { index: ch.routeName, label: `${ch.order}、${ch.nav || ch.title}` }
  if (ch.id === 'features') {
    return [
      node,
      ...policyRepoFeatureChapters.map(f => ({ index: f.routeName, label: `${f.no} ${f.nav || f.title}`, indent: true }))
    ]
  }
  return [node]
})

// 总部岗位薪酬：第六章下功能章节缩进一层（6.1 通用 / 6.2 分岗位概览 / 6.3 薪酬项与数据对象）。
const hqSalaryChapterMenu = hqSalaryChapters.flatMap(ch => {
  const node = { index: ch.routeName, label: `${ch.order}、${ch.nav || ch.title}` }
  if (ch.id === 'features') {
    return [
      node,
      ...hqSalaryFeatureChapters.map(f => ({ index: f.routeName, label: `${f.no} ${f.nav || f.title}`, indent: true }))
    ]
  }
  return [node]
})

// 发放策略（原地升级自补偿金发放策略）：第六章下 6.1~6.5 功能章节缩进一层。
const compensationStrategyChapterMenu = compensationStrategyChapters.flatMap(ch => {
  const node = { index: ch.routeName, label: `${ch.order}、${ch.nav || ch.title}` }
  if (ch.id === 'features') {
    return [
      node,
      ...compensationStrategyFeatureChapters.map(f => ({ index: f.routeName, label: `${f.no} ${f.nav || f.title}`, indent: true }))
    ]
  }
  return [node]
})

// ---------- 单文档离线包的菜单裁剪 ----------
// npm run static:doc -- --doc=/docs/x 时，构建期注入 VITE_DOC_SCOPE；
// 这里把菜单裁到「祖先链 + 本文档」：文档目录、兄弟分组、没进包的同组文档一律不留，
// 保证包内菜单每一条链接都指向真实存在的页面。dev / 普通构建 scope 为空，菜单全量。
const docScope = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_DOC_SCOPE) || ''

// 叶子带 to 且命中 scope（文档首页或其子路径）→ 整枝保留（含章节 children）；
// 分组节点 → 递归裁子级，裁完还有剩才保留
function pickDocBranch(nodes, scope) {
  const out = []
  for (const n of nodes) {
    const to = n.to ? String(n.to).split('?')[0] : ''
    if (to && (to === scope || to.startsWith(scope + '/'))) {
      out.push(n)
      continue
    }
    if (n.children && n.children.length) {
      const picked = pickDocBranch(n.children, scope)
      if (picked.length) out.push({ ...n, children: picked })
    }
  }
  return out
}

// 全量菜单数据（未裁剪）。docMenu 是对外导出名，消费方一律用它
export const docMenuSource = [
  {
    index: 'doc-hr-center',
    label: '人事中心',
    icon: OfficeBuilding,
    children: [
      {
        index: 'doc-hr-schedule',
        label: '排班策略',
        icon: Reading,
        to: '/docs/hr-schedule',
        children: hrScheduleChapterMenu
      },
      // 人事服务 v1：旧版需求说明，已被 v2 取代，保留归档
      {
        index: 'doc-salary-agent',
        label: '人事服务 v1（过期）',
        icon: Reading,
        to: '/docs/salary-agent',
        children: salaryAgentChapterMenu
      },
      // 人事服务 v2：五类场景平级的现行版
      {
        index: 'doc-hr-service-agent',
        label: '人事服务 v2',
        icon: Reading,
        to: '/docs/hr-service-agent',
        children: hrServiceAgentChapterMenu
      }
    ]
  },
  {
    index: 'doc-product',
    label: '薪酬引擎',
    icon: Document,
    children: [
      {
        index: 'doc-product-v2-phase1',
        label: '产品需求v2（阶段1）',
        icon: Reading,
        to: '/docs/product-v2-phase1',
        children: v2phase1MenuChildren
      },
      {
        index: 'doc-product-v2',
        label: '产品需求v2',
        icon: Reading,
        to: '/docs/product-v2',
        children: [
          { index: 'doc-product-v2-financial-voucher', label: '十一、财务计提凭证' }
        ]
      },
      {
        index: 'doc-product-v1',
        label: '产品需求v1',
        icon: Reading
      },
      // 通用参数升级：模块化薪酬下的一份升级说明，不单独占一级分组
      {
        index: 'doc-general-param',
        label: '通用参数（升级）',
        icon: Reading,
        to: '/docs/general-param',
        children: generalParamChapterMenu
      },
      // 政策资料仓库：通用支撑侧功能，服务于所有场景域
      {
        index: 'doc-policy-repo',
        label: '政策资料仓库',
        icon: Reading,
        to: '/docs/policy-repo',
        children: policyRepoChapterMenu
      },
      // 总部岗位薪酬：财务线下预算口径转模块化薪酬，先落数字化中心类样板
      {
        index: 'doc-hq-salary',
        label: '总部岗位薪酬',
        icon: Reading,
        to: '/docs/hq-salary',
        children: hqSalaryChapterMenu
      },
      // 发放策略：策略类型枚举（工资/常乐豆/补偿金）+ 补偿金类型如何接住数仓两个数据对象
      {
        index: 'doc-compensation-strategy',
        label: '发放策略v2',
        icon: Reading,
        to: '/docs/compensation-strategy',
        children: compensationStrategyChapterMenu
      }
    ]
  },
  {
    index: 'doc-personnel-welfare',
    label: '人事福利',
    icon: Document,
    children: [
      {
        index: 'doc-personnel-change-flow',
        label: '人员异动流程',
        icon: Reading,
        to: '/docs/personnel-change-flow',
        children: [
          { index: 'doc-personnel-change-flow-function', label: '一、功能流程说明' },
          { index: 'doc-personnel-change-flow-requirement', label: '二、产品需求说明' }
        ]
      },
      {
        index: 'doc-welfare-guide',
        label: '福利保障说明',
        icon: InfoFilled,
        to: '/docs/welfare-guide'
      }
    ]
  },
  {
    index: 'doc-parttime-account-manager',
    label: '非全客户经理',
    icon: UserFilled,
    children: [
      {
        index: 'doc-parttime-index',
        label: '产品需求说明',
        icon: Reading,
        to: '/docs/parttime-account-manager',
        children: parttimeChapterMenu
      }
    ]
  },
  {
    index: 'doc-leave-reform',
    label: '假勤管理',
    icon: Clock,
    children: leaveReformMenuChildren
  },
  {
    index: 'doc-resign-flow',
    label: '离职流程',
    icon: SwitchButton,
    children: [
      {
        index: 'doc-resign-flow-index',
        label: '产品需求说明',
        icon: Reading,
        to: '/docs/resign-flow',
        children: resignChapterMenu
      }
    ]
  },
  {
    index: 'doc-orchestration',
    label: '事件编排',
    icon: Connection,
    children: [
      {
        index: 'doc-orch-index',
        label: '产品需求说明',
        icon: Reading,
        to: '/docs/orchestration',
        children: orchChapterMenu
      }
    ]
  }
]

// 对外导出：scope 为空（dev / 普通构建）= 全量；单文档离线包 = 裁剪到祖先链
export const docMenu = docScope ? pickDocBranch(docMenuSource, docScope) : docMenuSource

/** 纯数据形态（剥掉图标组件与 to），供 /gate「菜单配置」页的「文档中心」页签使用 */
const plainDocMenu = (nodes) => nodes.map((n) => ({
  index: n.index,
  label: n.label,
  ...(n.indent ? { indent: true } : {}),
  ...(n.children ? { children: plainDocMenu(n.children) } : {})
}))

export const docMenuCatalog = plainDocMenu(docMenu)
