/**
 * 「薪酬咨询助手」原型 · mock 数据层（纯数据 + 纯函数，可被 node:test 直接测）。
 *
 * 对应文档《薪酬查询 Agent》的争议升级链路设计（原型先行，文档 6.6 待补）：
 *   咨询 → 答复 → 不服归因（三型）→ 取证引导三问 → 复核 ≥2 轮
 *   → Agent 判定成单 → 员工确认扣次 → Agent 预核查 → 优先级评定 → 人事处理 → 一次答复结案
 *
 * 核心口径（本轮拍板）：
 * - 员工不持有工单入口，工单由 Agent 判定成立、员工确认后创建
 * - 工单额度默认每月 2 次，按员工 × 自然月计，工单成立才扣
 * - 预核查只复核不判定：发现偏差/维持原结论都照常流转给人事
 * - 一次答复即结案，再不服走次月新工单
 * - IM 侧员工不可主动直聊人事（由 IM 平台侧控制，不在本 mock 范围）
 */

export const TODAY = '2026-11-27'
export const MONTH_NOW = '2026-11'
/** 工单额度：默认每月 2 次，按员工 × 自然月 */
export const MONTHLY_QUOTA = 2

/** 演示人员（工号与排班 v5 的 E-107 蓝田保持一致） */
export const SA_PEOPLE = [
  { id: 'E-107', name: '蓝田', position: '全职推拿师', storeId: 'S-201' },
  { id: 'E-204', name: '林小满', position: '非全日制推拿师', storeId: 'S-201' },
  { id: 'E-301', name: '陈一舟', position: '全职客户经理', storeId: 'S-104' },
  { id: 'HR-01', name: '顾清岚', position: '人事专员' }
]

export function personById (id) {
  return SA_PEOPLE.find(p => p.id === id) || null
}

/* ------------------------------------------------------------------ */
/* 工单状态机与额度                                                     */
/* ------------------------------------------------------------------ */

export const TICKET_STATUS = [
  { key: 'pending', label: '待人事处理' },
  { key: 'processing', label: '处理中' },
  { key: 'closed', label: '已结案' }
]

export const PRIORITIES = [
  { key: 'P1', label: 'P1 优先处理', tone: 'red' },
  { key: 'P2', label: 'P2 常规核实', tone: 'amber' },
  { key: 'P3', label: 'P3 低优先', tone: 'gray' }
]

/**
 * 五类事务场景（文档 5.2）：固定枚举，顺序即人事队列的大类主题优先级。
 * rank 越小越优先：调班顶班 > 请假 > 离职 > 薪酬；特殊联系不参与大类排序（单列兜底）。
 * 薪酬组内部再按 P1–P3 智能优先级排序（原机制保留，不与大类混为一层）。
 */
export const SCENES = [
  { key: 'shift', label: '调班&顶班', rank: 1 },
  { key: 'leave', label: '请假', rank: 2 },
  { key: 'resign', label: '离职', rank: 3 },
  { key: 'salary', label: '薪酬', rank: 4 },
  { key: 'special', label: '特殊联系', rank: 99 }
]

export function sceneLabel (key) {
  const s = SCENES.find(s => s.key === key)
  return s ? s.label : (key || '薪酬')
}

export function sceneRank (key) {
  const s = SCENES.find(s => s.key === key)
  return s ? s.rank : 4
}

/** 特殊联系：每月限 1 次，按员工 × 自然月 */
export const SPECIAL_MONTHLY_QUOTA = 1

/**
 * 人事队列排序（两层）：
 * 第一层 — 大类主题（调班顶班 > 请假 > 离职 > 薪酬），同主题内按提出时间先后；
 * 第二层 — 薪酬组内部按 P1 > P2 > P3、再按提出时间。
 * 特殊联系单列（rank 99），排在所有大类之后，内部按时间。
 */
export function sortForHrQueue (tickets) {
  const pRank = { P1: 1, P2: 2, P3: 3 }
  return tickets.slice().sort((a, b) => {
    const ra = sceneRank(a.scene)
    const rb = sceneRank(b.scene)
    if (ra !== rb) return ra - rb
    if (a.scene === 'salary') {
      const pa = pRank[a.priority] || 9
      const pb = pRank[b.priority] || 9
      if (pa !== pb) return pa - pb
    }
    return a.createdAt < b.createdAt ? -1 : 1
  })
}

export function statusLabel (key) {
  const s = TICKET_STATUS.find(s => s.key === key)
  return s ? s.label : key
}

export function priorityTone (key) {
  const p = PRIORITIES.find(p => p.key === key)
  return p ? p.tone : 'gray'
}

/**
 * 优先级评定（预核查报告之后、到达人事之前）：
 * - 预核查发现真实偏差 → P1（该修的钱，越快越好）
 * - 预核查维持原结论 + 金额影响大（≥500）或重复争议同一事项 → P2
 * - 其余 → P3
 */
export function evaluatePriority ({ deviate = 0, amount = 0, repeat = false } = {}) {
  if (deviate > 0) {
    return { level: 'P1', reason: '预核查发现真实偏差，存在少算，需尽快修正' }
  }
  if (amount >= 500 || repeat) {
    return {
      level: 'P2',
      reason: repeat ? '重复争议同一事项，预核查维持原结论' : '预核查维持原结论，金额影响较大，需人工核实'
    }
  }
  return { level: 'P3', reason: '预核查维持原结论，金额影响较小' }
}

/**
 * 本月已用「薪酬工单」额度：按员工 × 自然月计（工单成立才计入）。
 * 只统计薪酬场景 —— 事务单（请假 / 调班顶班 / 离职 / 特殊联系）不占薪酬工单额度。
 */
export function monthlyUsedOf (tickets, employeeId, month) {
  return tickets.filter(t =>
    t.employeeId === employeeId &&
    (t.scene || 'salary') === 'salary' &&
    typeof t.createdAt === 'string' && t.createdAt.startsWith(month)
  ).length
}

export function monthlyLeftOf (tickets, employeeId, month, quota = MONTHLY_QUOTA) {
  return Math.max(0, quota - monthlyUsedOf(tickets, employeeId, month))
}

export function nextTicketId (tickets, month = MONTH_NOW) {
  const prefix = `SA-${month.replace('-', '')}`
  const n = tickets.filter(t => t.id.startsWith(prefix)).length + 1
  return `${prefix}-${String(n).padStart(2, '0')}`
}

/* ------------------------------------------------------------------ */
/* 种子工单（对话演示新成的单由 store 运行时追加）                         */
/* ------------------------------------------------------------------ */

const BLUE_RECHECK_CLOSED = {
  conclusion: '维持原结论',
  deviate: 0,
  steps: [
    '业务事实重取：10 月名下投诉记录 1 条，处理结果属实',
    '规则命中：投诉扣款 50 元/次（投诉处理结果生效即扣）',
    '计算还原：1 × 50 = 50 元',
    '结论判定：原答复无误，员工主张不成立'
  ]
}

export function buildSeedTickets () {
  return [
    {
      id: 'SA-202611-01',
      employeeId: 'E-204',
      employeeName: '林小满',
      position: '非全日制推拿师',
      scene: 'salary',
      salaryItem: '保底补差',
      period: '2026-11-01 ~ 2026-11-15',
      createdAt: '2026-11-26 10:18',
      status: 'pending',
      priority: 'P2',
      priorityReason: '预核查维持原结论，金额影响中等，需人工核实',
      dispute: {
        type: '数据疑问型',
        expected: 429,
        actual: 0,
        reason: '认为 11 月上半月有一周打卡有效工时 19.5 小时，应触发保底补差'
      },
      evidence: [
        { kind: 'desc', text: '认为其中一周打卡有效工时 19.5 小时，保底应为 19.5 × 22 = 429 元，高于当周收入，应补差' },
        { kind: 'shot', label: '11 月上半月打卡记录.png' }
      ],
      recheck: {
        conclusion: '维持原结论',
        deviate: 0,
        steps: [
          '业务事实重取：该周打卡有效工时 17.5 小时（19.5 含 2 小时无效时段）',
          '规则命中：保底 = 打卡有效工时 × 城市时薪 22 元/h',
          '计算还原：保底 385 元，当周收入 402 元，收入高于保底，不触发补差',
          '结论判定：原答复无误，员工主张不成立'
        ]
      },
      reply: null
    },
    {
      id: 'SA-202611-02',
      employeeId: 'E-301',
      employeeName: '陈一舟',
      position: '全职客户经理',
      scene: 'salary',
      salaryItem: '客次提成单价',
      period: '2026-11 月度',
      createdAt: '2026-11-25 15:02',
      status: 'processing',
      priority: 'P3',
      priorityReason: '重复争议同一事项，预核查维持原结论',
      dispute: {
        type: '规则不认型',
        expected: '30 元/客次',
        actual: '25 元/客次',
        reason: '认为「新客回流订单」应按新客单价 30 元计，现行按普通客次 25 元计'
      },
      evidence: [
        { kind: 'desc', text: '主张：新客回流订单应沿用新客单价 30 元/客次；期望计算方式与现行规则不一致' }
      ],
      recheck: {
        conclusion: '维持原结论',
        deviate: 0,
        steps: [
          '业务事实重取：11 月新客回流订单 6 笔',
          '规则命中：新客单价仅适用于首单，回流订单按普通客次 25 元/客次计',
          '计算还原：与工资条一致',
          '结论判定：规则适用无误；员工属规则认可类分歧，转人工说明'
        ]
      },
      reply: null
    },
    {
      id: 'SA-202610-03',
      employeeId: 'E-107',
      employeeName: '蓝田',
      position: '全职推拿师',
      scene: 'salary',
      salaryItem: '投诉扣款',
      period: '2026-10 月度',
      createdAt: '2026-10-22 09:40',
      status: 'closed',
      priority: 'P2',
      priorityReason: '预核查维持原结论，金额影响中等，需人工核实',
      dispute: {
        type: '数据疑问型',
        expected: 0,
        actual: 50,
        reason: '认为 10 月名下没有投诉，不应出现 50 元投诉扣款'
      },
      evidence: [
        { kind: 'desc', text: '本人 10 月没有收到任何投诉通知，认为 50 元投诉扣款不成立' }
      ],
      recheck: BLUE_RECHECK_CLOSED,
      reply: {
        by: '顾清岚',
        at: '2026-10-24 16:40',
        text: '经核：10-17 名下确有 1 条投诉记录，处理结果已生效，按规则扣款 50 元/次。扣款依据充分，维持原扣款。本答复即工单最终结论。'
      }
    },
    {
      id: 'SA-202610-01',
      employeeId: 'E-301',
      employeeName: '陈一舟',
      position: '全职客户经理',
      scene: 'salary',
      salaryItem: '新客奖励',
      period: '2026-10 月度',
      createdAt: '2026-10-20 11:12',
      status: 'closed',
      priority: 'P3',
      priorityReason: '预核查维持原结论，金额影响较小',
      dispute: {
        type: '数据疑问型',
        expected: 5,
        actual: 4,
        reason: '认为 10 月开发了 5 位新客，新客奖励只发了 4 份'
      },
      evidence: [
        { kind: 'desc', text: '回忆 10 月累计开发新客 5 位，与工资条新客奖励 4 份不符' }
      ],
      recheck: {
        conclusion: '维持原结论',
        deviate: 0,
        steps: [
          '业务事实重取：10 月新客登记 5 位，其中 1 位首单未成',
          '规则命中：新客奖励以首单成交为发放条件',
          '计算还原：4 × 奖励单价，与工资条一致',
          '结论判定：原答复无误，员工主张不成立'
        ]
      },
      reply: {
        by: '顾清岚',
        at: '2026-10-21 17:05',
        text: '经核：10 月新客登记 5 位，其中 1 位未完成首单，按规则不发放奖励。维持原结论，本答复即工单最终结论。'
      }
    },
    /* ---- 以下为非薪酬场景（文档 5.2 五类中的另四类）：走通用事项字段，无薪酬三件套 ---- */
    {
      id: 'HR-202611-01',
      scene: 'shift',
      employeeId: 'E-204',
      employeeName: '林小满',
      position: '非全日制推拿师',
      title: '本周六班次想调换',
      content: '本周六 11-28 下午的班临时有冲突，想和同门店周日上午的班对调，麻烦协调。',
      createdAt: '2026-11-27 09:12',
      status: 'pending',
      priority: null,
      messages: []
    },
    {
      id: 'HR-202611-02',
      scene: 'leave',
      employeeId: 'E-107',
      employeeName: '蓝田',
      position: '全职推拿师',
      title: '12 月 3 日请假一天',
      content: '12-03 想请一天班次假，这个月已经休了 2 天，麻烦看下当天名额。',
      leaveQuotaNote: '班次假 4 天/月 · 本月已休 2 天 · 12-03 当天无名额 → 需审核',
      createdAt: '2026-11-27 10:35',
      status: 'processing',
      priority: null,
      messages: [
        { from: 'hr', at: '2026-11-27 10:52', text: '你好，这天的休假名额确实已经满了。我看你本月还剩 2 天班次假，请假审批走假勤系统那边，这边帮你确认一下处理时限。' },
        { from: 'emp', at: '2026-11-27 11:05', text: '好的，主要是 3 号家里有事，麻烦尽量当天给个说法。' }
      ]
    },
    {
      id: 'HR-202611-03',
      scene: 'special',
      employeeId: 'E-301',
      employeeName: '陈一舟',
      position: '全职客户经理',
      title: '门店储物柜长期没人清理',
      content: '更衣室储物柜里堆了很多之前离职同事留下的东西，一直没人清，想问问谁负责处理。',
      createdAt: '2026-11-26 16:40',
      status: 'closed',
      priority: null,
      closedAt: '2026-11-27 09:20',
      closeReason: 'manual',
      messages: [
        { from: 'hr', at: '2026-11-27 09:05', text: '收到，这个问题归门店行政管，我已经转到对应负责人，这两天会安排清理。' },
        { from: 'emp', at: '2026-11-27 09:12', text: '好的，谢谢。' }
      ],
      reply: { by: '顾清岚', at: '2026-11-27 09:20', text: '已协调门店行政安排清理。' }
    }
  ]
}

/* ------------------------------------------------------------------ */
/* 对话演示脚本                                                         */
/* ------------------------------------------------------------------ */

/**
 * 脚本节点图：from = user | agent；options 为用户可点回复（label 即气泡文本），
 * meta 随选项累积进对话上下文（取证包），action='confirm-ticket' 触发成单确认弹层。
 * card: verify = 求证链四步卡；account = 常乐豆账户级三数卡。
 */
/**
 * 自由输入 → 脚本匹配（纯函数）。员工在输入框自己打字时，按关键词命中最贴近的演示脚本。
 * 优先级：专名（常乐豆）> 本月预估 > 客次提成；都不命中返回 null 走引导话术。
 */
export function matchScript (text) {
  const t = String(text || '')
  if (/常乐豆/.test(t)) return 'bean'
  // 「别的场景导致薪酬受影响」算薪酬，不归那个场景（文档 5.3 的唯一例外）：
  // 「请假扣的钱对不对」「调班后工资怎么算」「离职结钱」—— 触发原因在别处，本质是薪酬
  if (/请假|休假|调班|顶班|换班|离职|辞职/.test(t) && /扣|工资|薪酬|提成|收入|结.*钱|钱/.test(t)) return 'piecework'
  if (/这个月|本月|预估|有多少|多少/.test(t) && /提成|收入|工资|薪酬/.test(t)) return 'estimate'
  if (/客次|提成/.test(t)) return 'piecework'
  // 薪酬域外：五类场景各走自己的脚本（文档 5.2）；社保/参保类仍走保障说明分支
  if (/社保|公积金|参保/.test(t)) return 'social'
  // 特殊联系要在「其他/别的事」前判，避免被泛词吞掉
  if (/特殊联系|其他事|别的事|还有个事|另外.*问/.test(t)) return 'special'
  if (/请假|休假|假期/.test(t)) return 'leave'
  if (/调班|顶班|换班|对调|想调|调一下|换个班/.test(t)) return 'shift'
  if (/离职|辞职|不干了/.test(t)) return 'resign'
  return null
}

export const DIALOG_SCRIPTS = {
  'piecework': {
    id: 'piecework',
    entry: 'q1',
    nodes: {
      q1: { from: 'user', text: '查一下我 11 月上半月的客次提成', next: 'a1' },
      a1: {
        from: 'agent',
        text: '查到了。你 11 月上半月的客次提成是 575 元，这是怎么算出来的：',
        card: {
          type: 'verify',
          steps: [
            { no: '01', label: '你这段时间的接待', text: '11 月 1 日到 15 日，到店服务 23 次' },
            { no: '02', label: '按什么标准算', text: '客次提成 25 元/次' },
            { no: '03', label: '算下来', text: '23 次 × 25 元 = 575 元' },
            { no: '04', label: '和工资条对得上', text: '工资条上这笔就是 575 元，金额一致' }
          ]
        },
        options: [
          { label: '客次提成不对，我不认可', next: 'a2' },
          { label: '明白了，没问题', next: 'bye' }
        ]
      },
      bye: {
        from: 'agent',
        text: '好的，本次求证已结束。工资条还有疑问的话，随时来问我。',
        end: true
      },
      a2: {
        from: 'agent',
        text: '收到。先帮你对齐分歧点：你指的是这笔钱算错了，还是规则本身你不认可？',
        options: [
          { label: '金额算错了', next: 'a3', meta: { disputeType: '数据疑问型' } },
          { label: '规则不合理', next: 'a3', meta: { disputeType: '规则不认型' } }
        ]
      },
      a3: {
        from: 'agent',
        text: '好。我们把质疑落成可核查的证据包，一共三个问题，逐个来。\n第一问：你质疑的是哪一项、哪个时间段？',
        options: [
          { label: '客次提成，11 月 1 日到 11 月 15 日', next: 'a4', meta: { item: '客次提成', period: '2026-11-01 ~ 2026-11-15' } }
        ]
      },
      a4: {
        from: 'agent',
        text: '第二问：系统按 23 客次 × 25 元算出 575 元，你实际认为应该是多少？',
        options: [
          { label: '应该是 28 客次，700 元', next: 'a5', meta: { expected: 700 } }
        ]
      },
      a5: {
        from: 'agent',
        text: '第三问：为什么认为是 28 客次？说说你的依据，有记录的话传个截图。',
        options: [
          {
            label: '11-12 我接待了 5 单，系统只记了 3 单',
            next: 'a6',
            meta: {
              reason: '11-12 当天接待 5 单，系统只计 3 单',
              shots: ['11-12 排班表截图.png', '11-12 订单明细截图.png']
            }
          }
        ]
      },
      a6: {
        from: 'agent',
        text: '已核对你上传的记录与系统订单：11-12 当日系统订单 3 笔，另有 2 笔已取消。规则是「顾客主动取消的订单不计客次提成」。这 2 笔取消属于哪种情况？',
        options: [
          { label: '有 1 单是到店后取消的，顾客已经做了', next: 'a7' }
        ]
      },
      a7: {
        from: 'agent',
        text: '再次核对：该订单状态为「服务开始后取消」，按现行规则此类订单计客次、单价减半（12.5 元）。\n复核发现偏差：客次提成应为 587.5 元，较原答复少算 12.5 元。',
        meta: { actual: 587.5, deviate: 12.5, recheckConclusion: '发现偏差' },
        options: [
          { label: '那这 12.5 元怎么办', next: 'a8' }
        ]
      },
      a8: {
        from: 'agent',
        text: '这 12.5 元需要薪酬侧核实后补发，我无法自动修正。建议为你生成薪酬工单：你的描述、截图和我的复核情况会一并提交给人事。\n本月你还可以提交 2 次，提交后占用 1 次。',
        options: [
          { label: '确认，提交工单', next: 'done', action: 'confirm-ticket' },
          { label: '暂不提交', next: 'hold' }
        ]
      },
      hold: {
        from: 'agent',
        text: '好的，先不提交。你可以继续在助手内查询，随时再决定。',
        end: true
      },
      done: {
        from: 'agent',
        text: '工单已提交，人事会收到并尽快处理。处理进展可以在「我的工单」查看。',
        end: true,
        ticketLink: true
      }
    }
  },
  'bean': {
    id: 'bean',
    entry: 'b1',
    nodes: {
      b1: { from: 'user', text: '常乐豆本月结算了多少', next: 'b2' },
      b2: {
        from: 'agent',
        text: '你本月的常乐豆账户情况：',
        card: {
          type: 'account',
          rows: [
            { label: '本月结算', value: '260 豆' },
            { label: '可用余额', value: '480 豆' },
            { label: '提现冻结', value: '0 豆' }
          ]
        },
        options: [
          { label: '好的', next: 'b3' }
        ]
      },
      b3: { from: 'agent', text: '好的，还有其他薪酬问题随时问我。', end: true }
    }
  },
  'estimate': {
    id: 'estimate',
    entry: 'f1',
    nodes: {
      f1: { from: 'user', text: '我这个月提成有多少了', next: 'f2' },
      f2: {
        from: 'agent',
        text: '这个月还没到算薪日，先给你看本月的业务累计预估：',
        card: {
          type: 'estimate',
          note: '非结论性预估 · 最终以工资结算为准',
          rows: [
            { label: '本月累计到店客次（11-01 ~ 11-26）', value: '41 次' },
            { label: '现行单价', value: '25 元/客次' },
            { label: '预估客次提成', value: '≈ 1025 元' }
          ]
        },
        options: [
          { label: '预估和实际发放差多少怎么办', next: 'f3' },
          { label: '好的', next: 'f4' }
        ]
      },
      f3: {
        from: 'agent',
        text: '预估只是业务累计的参考，不含未结算的扣款与津贴，和实发会有出入。工资发放后，你可以回来查证发放结果——届时每一笔都走完整还原链。',
        options: [
          { label: '好的', next: 'f4' }
        ]
      },
      f4: { from: 'agent', text: '好的，还有其他薪酬问题随时问我。', end: true }
    }
  },
  'social': {
    // 前置分流演示：薪酬域边缘问题 —— 在场结论直接答，域外事项引导转人事（对应文档 6.5 事务单）
    id: 'social',
    entry: 's1',
    nodes: {
      s1: { from: 'user', text: '这个月给我买社保了吗', next: 's2' },
      s2: {
        from: 'agent',
        text: '帮你查了这个月的工资条：社保和公积金都正常代扣了 ——',
        card: {
          type: 'account',
          rows: [
            { label: '社保（个人部分）', value: '320 元' },
            { label: '公积金（个人部分）', value: '280 元' },
            { label: '状态', value: '已从本月工资代扣' }
          ]
        },
        options: [
          { label: '公司交的那部分呢', next: 's3' },
          { label: '好的', next: 's4' }
        ]
      },
      s3: {
        from: 'agent',
        text: '公司缴纳的部分不在工资条里，我这边查不到，也做不了这方面的说明。这类事可以直接转给人事核实：',
        card: {
          type: 'service',
          rows: [
            { label: '处理类型', value: '薪酬 · 参保核实' },
            { label: '事项说明', value: '核实本人本月社保、公积金的缴纳情况（公司缴纳部分）' }
          ]
        },
        options: [
          { label: '提交给人事处理', next: 's5' },
          { label: '不用了', next: 's4' }
        ]
      },
      s5: {
        from: 'agent',
        text: '已提交给人事，会有人事同事核实后在这里答复你，进展可以在「我的事项与工单」查看。',
        end: true,
        ticketLink: true
      },
      s4: { from: 'agent', text: '好的，还有其他问题随时问我。', end: true }
    }
  },

  /* 请假（文档 5.2）：进入即展示剩余假期；标准内自动审核、超出才需人工 */
  'leave': {
    id: 'leave',
    entry: 'l1',
    nodes: {
      l1: { from: 'user', text: '我想请假', next: 'l2' },
      l2: {
        from: 'agent',
        text: '先帮你把假看一遍。你当前的假期情况：',
        card: {
          type: 'leave',
          rows: [
            { label: '班次假', value: '4 天/月 · 本月已休 2 天 · 剩 2 天' },
            { label: '临时假', value: '按小时申请' },
            { label: '特殊情况请假', value: '按需提交' }
          ],
          note: '标准以内的假自动通过；当天没有休假名额、或超出月标准的部分才会转人事审核。'
        },
        options: [
          { label: '12 月 3 日请一天班次假', next: 'l3' },
          { label: '先不了', next: 'l4' }
        ]
      },
      l3: {
        from: 'agent',
        text: '12-03 这天本门店的休假名额已经满了，属于要审核的情况。审核由你归属的人事经理在假勤系统里处理，我这边帮你把事由转过去、并开一条沟通通道，人事接受咨询后可以在这里跟你确认。',
        options: [
          { label: '转给人事', next: 'l5' },
          { label: '换个日期', next: 'l4' }
        ]
      },
      l5: {
        from: 'agent',
        text: '已提交给人事，12-03 的请假事由和名额情况一并带过去了，人事接受咨询后会在这条通道里跟你沟通。进展可在「我的事项与工单」查看。',
        end: true,
        ticketLink: true
      },
      l4: { from: 'agent', text: '好的，需要请假随时说，我先帮你看假期。', end: true }
    }
  },

  /* 调班&顶班：人事接单后开通道，只聊本场景 */
  'shift': {
    id: 'shift',
    entry: 'h1',
    nodes: {
      h1: { from: 'user', text: '我这周六的班想调一下', next: 'h2' },
      h2: {
        from: 'agent',
        text: '调班 / 顶班需要人事协调排班。你把想调的时间和原因说一下，我整理成事项转给人事，人事接受咨询后会开一条沟通通道跟你对接。',
        options: [
          { label: '11-28 下午的班想和周日对调', next: 'h3' },
          { label: '先不了', next: 'h4' }
        ]
      },
      h3: {
        from: 'agent',
        text: '已转给人事：11-28 下午班次申请与周日对调。人事接受咨询后会在这条通道里和你确认，通道只聊本次调班。进展可在「我的事项与工单」查看。',
        end: true,
        ticketLink: true
      },
      h4: { from: 'agent', text: '好的，需要调班随时说。', end: true }
    }
  },

  /* 特殊联系（原「其他」）：月限 1 次、进入即提示，引导员工发内容（含图片） */
  'special': {
    id: 'special',
    entry: 'sp1',
    nodes: {
      sp1: { from: 'user', text: '我有个别的事想找人事', next: 'sp2' },
      sp2: {
        from: 'agent',
        text: '特殊联系每月可以提交 1 次（本月还剩 1 次），用来处理前面几类都不覆盖的事。提交后人事会接受咨询，并开一条沟通通道跟你聊。\n把你遇到的问题说清楚，有截图可以直接发（图片会一并转给人事）。',
        options: [
          { label: '门店储物柜一直没人清理，想问问谁管', next: 'sp3' },
          { label: '先不了', next: 'sp4' }
        ]
      },
      sp3: {
        from: 'agent',
        text: '已提交给人事（本次已用掉本月 1 次特殊联系）。人事接受咨询后会开一条新通道跟你沟通，进展可在「我的事项与工单」查看。',
        end: true,
        ticketLink: true
      },
      sp4: { from: 'agent', text: '好的，需要时再来找我。', end: true }
    }
  },

  /* 离职：事实与日期告知，需人事办理的转通道 */
  'resign': {
    id: 'resign',
    entry: 'r1',
    nodes: {
      r1: { from: 'user', text: '我想离职，怎么办', next: 'r2' },
      r2: {
        from: 'agent',
        text: '离职流程里有几步是你能直接了解的：你的入离职事实、实际离职日期以人事记录为准。需要人事办理的部分（手续、结算安排）我帮你转给人事，人事接受咨询后开沟通通道对接。',
        options: [
          { label: '帮我转给人事', next: 'r3' },
          { label: '先了解下', next: 'r4' }
        ]
      },
      r3: {
        from: 'agent',
        text: '已提交给人事，离职事由已带过去。人事接受咨询后会在这条通道里跟你对接，通道只聊本次离职。进展可在「我的事项与工单」查看。',
        end: true,
        ticketLink: true
      },
      r4: { from: 'agent', text: '离职相关的事实和日期以人事记录为准；需要办理时再来找我转人事。', end: true }
    }
  }
}

/* ------------------------------------------------------------------ */
/* 成单：从对话上下文组装工单                                            */
/* ------------------------------------------------------------------ */

/**
 * ctx 由对话脚本选项的 meta 累积而来：
 * { disputeType, item, period, expected, actual, reason, shots, deviate, recheckConclusion }
 */
export function buildTicketFromCtx (ctx, tickets, now = TODAY) {
  const priority = evaluatePriority({
    deviate: ctx.deviate || 0,
    amount: typeof ctx.expected === 'number' ? ctx.expected : 0
  })
  const evidence = []
  if (ctx.reason) evidence.push({ kind: 'desc', text: ctx.reason })
  for (const s of ctx.shots || []) evidence.push({ kind: 'shot', label: s })
  const steps = [
    '业务事实重取：11-01 ~ 11-15 到店客次 23 次，另有 1 笔服务开始后取消订单',
    '规则命中：客次提成 25 元/客次；服务开始后取消计客次、单价减半',
    '计算还原：23 × 25 + 1 × 12.5 = 587.5 元',
    `结论判定：员工主张 ${ctx.expected} 元，与原答复 575 元偏差 ${ctx.deviate} 元`
  ]
  return {
    id: nextTicketId(tickets),
    employeeId: 'E-107',
    employeeName: '蓝田',
    position: '全职推拿师',
    salaryItem: ctx.item || '客次提成',
    period: ctx.period || '2026-11-01 ~ 2026-11-15',
    createdAt: `${now} 14:32`,
    status: 'pending',
    priority: priority.level,
    priorityReason: priority.reason,
    dispute: {
      type: ctx.disputeType || '数据疑问型',
      expected: ctx.expected,
      actual: ctx.actual,
      reason: ctx.reason || ''
    },
    evidence,
    recheck: {
      conclusion: ctx.recheckConclusion || '维持原结论',
      deviate: ctx.deviate || 0,
      steps
    },
    reply: null
  }
}

/* ------------------------------------------------------------------ */
/* 咨询会话与生命周期                                                    */
/* ------------------------------------------------------------------ */

/** 会话自动结束标准：无工单 → 末次咨询起 30 分钟内无新对话即结束；有工单 → 工单结案起 30 分钟（未结案不自动结束） */
export const AUTO_END_MINUTES = 30

export function tsOf (s) {
  if (typeof s === 'number') return s
  return Date.parse(String(s || '').replace(' ', 'T'))
}

/** 时间推进工具（演示用）：把 'YYYY-MM-DD HH:mm' 加 n 小时，格式不变 */
export function addHours (s, n) {
  return addMinutes(s, n * 60)
}

/** 同上，加 n 分钟 */
export function addMinutes (s, n) {
  const d = new Date(tsOf(s))
  d.setMinutes(d.getMinutes() + n)
  const p = (x) => String(x).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}

/**
 * 会话的自动结束判定（纯函数，不修改入参）：
 * - 已「继续对话」的会话：从继续时刻（resumedAt）起重新保留 30 分钟，覆盖原基准
 * - 无工单会话：最后一次咨询（updatedAt）起 30 分钟内无新对话即结束
 * - 有工单会话：工单结案（reply.at）起 30 分钟后结束；工单未结案时永不自动结束
 * - status 已标记 ended 的（人工收口）直接返回已结束
 * 返回 { ended, basis, deadline, reason }，basis=resume|chat|ticket|ticket-open|manual
 */
export function sessionEndInfo (session, tickets = [], now = TODAY) {
  if (!session) return { ended: false, basis: null, deadline: null, reason: null }
  const resumedAt = session.resumedAt
  if (!resumedAt && session.status === 'ended') {
    return { ended: true, basis: 'manual', deadline: session.endedAt || null, reason: session.endReason || 'manual' }
  }
  const ticket = session.ticketId ? tickets.find(t => t.id === session.ticketId) : null
  let basis, base, reason
  if (resumedAt) {
    basis = 'resume'
    base = resumedAt
    reason = 'timeout-after-resume'
  } else if (!ticket) {
    basis = 'chat'
    base = session.updatedAt
    reason = 'timeout-no-ticket'
  } else if (ticket.status !== 'closed') {
    return { ended: false, basis: 'ticket-open', deadline: null, reason: 'ticket-open' }
  } else {
    basis = 'ticket'
    base = (ticket.reply && ticket.reply.at) || session.updatedAt
    reason = 'timeout-after-closed'
  }
  const deadline = addMinutes(base, AUTO_END_MINUTES)
  return { ended: tsOf(now) >= tsOf(deadline), basis, deadline, reason }
}

/** 会话状态文案（员工侧中性表达，不露「自动结束机制」内部词） */
export function sessionStatusLabel (session, tickets, now) {
  const info = sessionEndInfo(session, tickets, now)
  if (info.ended) return '已结束'
  return '进行中'
}

export function nextSessionId (sessions) {
  const nums = sessions.map(s => Number(String(s.id).replace(/\D/g, '')) || 0)
  return `C-${String(Math.max(0, ...nums) + 1).padStart(3, '0')}`
}

/** 从脚本截取会话快照：用于种子历史会话（消息与脚本同源，不另造数据） */
function snapshotScript (scriptId, uptoNodeId, at, id, extra = {}) {
  const script = DIALOG_SCRIPTS[scriptId]
  const messages = []
  const ctx = {}
  const appendAgent = (node) => {
    if (!node) return
    messages.push({ from: 'agent', text: node.text, card: node.card || null, options: node.options || null, ticketLink: !!node.ticketLink })
  }
  let nodeId = script.entry
  const first = script.nodes[nodeId]
  if (first.from === 'user') {
    messages.push({ from: 'user', text: first.text })
    nodeId = first.next
    appendAgent(script.nodes[nodeId])
  } else {
    appendAgent(first)
  }
  let guard = 0
  while (nodeId !== uptoNodeId && guard++ < 30) {
    const node = script.nodes[nodeId]
    if (!node) break
    const opt = node.options && node.options[0]
    if (!opt) break
    messages.push({ from: 'user', text: opt.label, shots: (opt.meta && opt.meta.shots) || null })
    if (opt.meta) Object.assign(ctx, opt.meta)
    if (opt.action === 'confirm-ticket') break
    nodeId = opt.next
    appendAgent(script.nodes[nodeId])
  }
  return {
    id, scriptId, title: messages[0] ? messages[0].text : '薪酬咨询',
    nodeId, messages, ctx, createdAt: at, updatedAt: at,
    ended: !!script.nodes[nodeId] && !!script.nodes[nodeId].end,
    pendingConfirm: false, createdTicketId: null, ticketId: null,
    status: 'active', endReason: null, endedAt: null, resumedAt: null,
    ...extra
  }
}

/** 种子历史会话：一条进行中（主脚本走到归因，须在演示「当前时刻」16:00 的 30 分钟保留期内）、一条超时结束（常乐豆，2 天前） */
export function buildSeedSessions () {
  return [
    snapshotScript('piecework', 'a2', '2026-11-27 15:38', 'C-001'),
    snapshotScript('bean', 'b3', '2026-11-25 10:12', 'C-002', {
      status: 'ended', endReason: 'timeout-no-ticket', endedAt: '2026-11-25 10:42'
    })
  ]
}

/** 新建一条空会话（欢迎态选问题后才写入消息） */
export function buildNewSession (id, at = TODAY) {
  return {
    id, scriptId: null, title: '新咨询', nodeId: null, messages: [], ctx: {},
    createdAt: at, updatedAt: at, ended: false, pendingConfirm: false,
    createdTicketId: null, ticketId: null, status: 'active', endReason: null, endedAt: null, resumedAt: null
  }
}
