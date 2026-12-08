/**
 * 「薪酬咨询助手」原型 · 响应式 store（模块级单例，移动端三页与 PC 工单列表共享）。
 *
 * 三类职责：
 * 1. 工单数据：种子工单 + 对话演示成单（扣额度）+ 人事处理（接单/答复结案）
 * 2. 对话推进器：按 DIALOG_SCRIPTS 节点图推进，选项 meta 累积成取证包（ctx）
 * 3. 身份：员工侧「我的工单」按 meId 过滤；对话页固定演示蓝田（客次提成脚本不跨岗位）
 */
import { reactive, ref, computed } from 'vue'
import {
  buildSeedTickets,
  buildTicketFromCtx,
  buildSeedSessions,
  buildNewSession,
  nextSessionId,
  sessionEndInfo,
  addMinutes,
  tsOf,
  sortForHrQueue,
  SPECIAL_MONTHLY_QUOTA,
  DIALOG_SCRIPTS,
  matchScript,
  MONTHLY_QUOTA,
  MONTH_NOW,
  monthlyUsedOf,
  monthlyLeftOf,
  nextTicketId
} from './salaryAgentTickets.js'

const DEMO_NOW_INIT = '2026-11-27 16:00'

const state = reactive({
  tickets: buildSeedTickets(),
  sessions: buildSeedSessions(), // 咨询会话列表（会话级生命周期）
  currentSessionId: null, // null = 欢迎态（新对话）
  demoNow: DEMO_NOW_INIT, // 演示「当前时间」，可推进以展示 24h 自动结束
  meId: 'E-107'
})

/** 当前打开的会话对象（兼容原 dialog 的字段访问） */
function currentSession () {
  return state.sessions.find(s => s.id === state.currentSessionId) || null
}

/* ---------------- 身份与额度 ---------------- */

export const me = computed(() => state.tickets && state.meId)
export const meId = computed(() => state.meId)

export function setMe (id) { state.meId = id }

export const meName = computed(() => {
  const t = state.tickets.find(t => t.employeeId === state.meId)
  return t ? t.employeeName : state.meId
})

export const mePosition = computed(() => {
  const t = state.tickets.find(t => t.employeeId === state.meId)
  return t ? t.position : ''
})

/** 我的工单（按当前身份过滤，倒序） */
export const myTickets = computed(() =>
  state.tickets
    .filter(t => t.employeeId === state.meId)
    .slice()
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
)

/** 我的本月额度（工单成立才扣） */
export const monthlyUsed = computed(() => monthlyUsedOf(state.tickets, state.meId, MONTH_NOW))
export const monthlyLeft = computed(() => monthlyLeftOf(state.tickets, state.meId, MONTH_NOW, MONTHLY_QUOTA))

/** 人事侧全量（按两层队列排序：大类主题 → 薪酬内部 P1–P3 → 提出时间） */
export const allTickets = computed(() => sortForHrQueue(state.tickets))

/* ---------------- 对话推进器 ---------------- */

const DEMO_EMPLOYEE = { id: 'E-107', name: '蓝田', position: '全职推拿师' }

/** 演示当前时间（可推进，用于展示 30 分钟无对话自动结束） */
export const demoNow = computed(() => state.demoNow)
export function advanceDemoMinutes (n) { state.demoNow = addMinutes(state.demoNow, n) }
export function resetDemoTime () { state.demoNow = DEMO_NOW_INIT }

export const dialog = computed(() => currentSession())
export const dialogPendingConfirm = computed(() => {
  const d = currentSession()
  return !!(d && d.pendingConfirm)
})
export const dialogTicketCreated = computed(() => {
  const d = currentSession()
  return d ? d.createdTicketId : null
})

/** 历史咨询 = 全部已结束会话（进行中的就是当前对话，不进历史） */
export const historySessions = computed(() =>
  state.sessions
    .filter(s => sessionEndInfo(s, state.tickets, state.demoNow).ended)
    .slice()
    .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))
    .map(s => ({ ...s, endInfo: sessionEndInfo(s, state.tickets, state.demoNow) }))
)
/** 当前会话的自动结束判定 */
export const currentEndInfo = computed(() => sessionEndInfo(currentSession(), state.tickets, state.demoNow))
/** 当前会话是否是「已结束、正在查看历史记录」的状态 */
export const isViewingHistory = computed(() => {
  const d = currentSession()
  return !!d && currentEndInfo.value.ended
})

/** 进入助手页：恢复到最近一条「进行中」会话；没有则新对话（欢迎态） */
export function resumeLastSession () {
  const alive = state.sessions
    .filter(s => s.messages.length && !sessionEndInfo(s, state.tickets, state.demoNow).ended)
    .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))
  state.currentSessionId = alive.length ? alive[0].id : null
}

/**
 * 首次进入演示：种子会话只当「历史记录」用，不自动续上——
 * 否则每次打开都落进种子里那条停在薪酬脚本的会话，看不到欢迎态与五类场景。
 * 只在冷启动首次渲染调用一次（后续仍按 resumeLastSession 行为）。
 */
let firstEntered = false
export function enterFreshIfFirst () {
  if (firstEntered) { resumeLastSession(); return }
  firstEntered = true
  state.currentSessionId = null
}

/** 新建对话：当前会话置空，回欢迎态（原会话保留在历史里） */
export function newDialog () { state.currentSessionId = null }
export const resetDialog = newDialog // 兼容旧调用

/** 从历史对话加载：查看历史记录（只读，除非再点「继续对话」） */
export function loadSession (id) {
  if (state.sessions.some(s => s.id === id)) state.currentSessionId = id
}

/**
 * 继续对话：把一条已结束会话重新激活为当前对话。
 * 规则：从「继续的时刻」起重新保留 24h（resumedAt 覆盖原基准），状态回到进行中。
 */
export function continueSession (id) {
  const s = state.sessions.find(s => s.id === id)
  if (!s) return
  s.resumedAt = state.demoNow
  s.updatedAt = state.demoNow
  s.status = 'active'
  s.endReason = null
  s.endedAt = null
  if (s.ended) s.ended = false // 脚本走到终点的，重新给一次推进机会
  state.currentSessionId = id
}

/** 思考态：发出消息后短暂显示「正在查询…」，再出答复（真实 Agent 交互节奏） */
export const isThinking = ref(false)
const THINK_MS = 700
function withThinking (fn) {
  isThinking.value = true
  setTimeout(() => {
    fn()
    isThinking.value = false
  }, THINK_MS)
}

/**
 * 模拟上传截图：作为一条带截图的用户消息发出。
 * - 若正卡在取证第三问（a5）：以选中截图 + 理由视为完成取证，推进到 a6
 * - 其余情况：给一条通用确认回应，不打断当前脚本
 * 原型不真读相册，name 为模拟选图面板给出的文件名。
 */
export function uploadShot (name) {
  const d = currentSession()
  if (!d || d.ended || d.pendingConfirm || currentEndInfo.value.ended || !name) return
  const script = DIALOG_SCRIPTS[d.scriptId]
  const atEvidence = !!(script && d.nodeId === 'a5')
  const reason = atEvidence ? '11-12 我接待了 5 单，系统只记了 3 单' : '我上传了一张截图'
  d.messages.push({ from: 'user', text: reason, shots: [name] })
  if (atEvidence) {
    d.ctx.reason = reason
    d.ctx.shots = [name]
  }
  touch(d)
  withThinking(() => {
    if (atEvidence) advanceTo(script, 'a6')
    else d.messages.push({ from: 'agent', text: '截图收到，我已经记下，会结合你的问题一起核对。', card: null, options: null, ticketLink: false })
  })
}

/** 手动收口会话（原型演示用） */
export function endSession (id) {
  const s = state.sessions.find(s => s.id === id)
  if (s && s.status === 'active') {
    s.status = 'ended'
    s.endReason = 'manual'
    s.endedAt = state.demoNow
  }
}

function touch (d) { if (d) d.updatedAt = state.demoNow }

/**
 * 发起新咨询：新建会话并推进到脚本首个助手节点。
 * firstText 覆盖首句用户气泡（自由输入用）；defer=true 时先出用户气泡、经思考态再推助手答复。
 */
export function openScript (scriptId, firstText, defer = false) {
  const script = DIALOG_SCRIPTS[scriptId]
  if (!script) return
  const session = buildNewSession(nextSessionId(state.sessions), state.demoNow)
  const first = script.nodes[script.entry]
  const messages = []
  let firstNodeId, firstAgentNode
  if (first.from === 'user') {
    messages.push({ from: 'user', text: (firstText && firstText.trim()) || first.text })
    firstNodeId = first.next
    firstAgentNode = script.nodes[first.next]
  } else {
    firstNodeId = script.entry
    firstAgentNode = first
  }
  Object.assign(session, { scriptId, nodeId: firstNodeId, messages })
  state.sessions.push(session)
  state.currentSessionId = session.id
  const deliver = () => {
    pushAgentNode(messages, firstAgentNode, session.ctx)
    session.ended = !!firstAgentNode && !!firstAgentNode.end
    touch(session)
  }
  if (defer) withThinking(deliver)
  else deliver()
}

/** 输入框自由发送：引导话术（员工语言，不含内部机制词） */
const GUIDE_TEXT = '这个问题我暂时帮不上。我主要帮你查本人最近 3 个月已发放薪酬的求证，以及本月算薪前的预估。换个问法试试，比如：客次提成、常乐豆、这个月提成有多少。'

/** 跨场景提问：不回答，只告知这条消息没发给人事 */
const CROSS_SCENE_TEXT = '这条消息没有发给人事 —— 当前这条对话只在处理本场景的事。如果要问别的事，请回到首页另起一条。'

/** 跨场景提问：不回答，只告知这条消息没发给人事 */

/**
 * 输入框发送统一入口：
 * - 对话进行中：先判这句话属不属于当前场景 —— 跨场景不回答、告知未发给人事；同场景则自然回应
 * - 欢迎态 / 已结束态：关键词命中脚本则发起新咨询；未命中则建一条引导会话
 */
export function sendText (text) {
  const t = String(text || '').trim()
  if (!t) return
  const d = currentSession()
  if (d && !d.ended && !d.pendingConfirm && !currentEndInfo.value.ended && d.messages.length) {
    d.messages.push({ from: 'user', text: t })
    touch(d)
    // 跨场景拦截：这句话命中的是另一类场景 → 不回答，告知没发给人事
    const hit = matchScript(t)
    if (hit && d.scriptId && hit !== d.scriptId) {
      withThinking(() => {
        d.messages.push({
          from: 'agent',
          text: CROSS_SCENE_TEXT,
          card: null,
          options: null,
          ticketLink: false
        })
      })
      return
    }
    // 同场景内的其他问法：薪酬场景要认「别的场景导致薪酬受影响」，就地引导取证不拒绝
    if (d.scriptId === 'piecework' && /扣|工资|薪酬|提成|收入|钱/.test(t)) {
      withThinking(() => {
        d.messages.push({
          from: 'agent',
          text: '这部分属于薪酬范围，我按薪酬给你查。你说的是哪一项、哪个月？（比如「11 月请假扣款」）我核对后把依据和金额一起给你；如果确实有出入，我们走复核。',
          card: null,
          options: null,
          ticketLink: false
        })
      })
      return
    }
    // 同场景内的其他问法：薪酬场景要认「别的场景导致薪酬受影响」，就地引导取证不拒绝
    if (d.scriptId === 'piecework' && /扣|工资|薪酬|提成|收入|钱/.test(t)) {
      withThinking(() => {
        d.messages.push({
          from: 'agent',
          text: '这部分属于薪酬范围，我按薪酬给你查。你说的是哪一项、哪个月？（比如「11 月请假扣款」）我核对后把依据和金额一起给你；如果确实有出入，我们走复核。',
          card: null,
          options: null,
          ticketLink: false
        })
      })
      return
    }
    withThinking(() => {
      d.messages.push({ from: 'agent', text: GUIDE_TEXT, card: null, options: null, ticketLink: false })
    })
    return
  }
  const scriptId = matchScript(t)
  if (scriptId) { openScript(scriptId, t, true); return }
  const session = buildNewSession(nextSessionId(state.sessions), state.demoNow)
  session.title = t.length > 14 ? t.slice(0, 14) + '…' : t
  session.messages.push({ from: 'user', text: t })
  state.sessions.push(session)
  state.currentSessionId = session.id
  withThinking(() => {
    session.messages.push({ from: 'agent', text: GUIDE_TEXT, card: null, options: null, ticketLink: false })
    session.ended = true
  })
}

function pushAgentNode (messages, node, ctx) {
  if (!node) return
  // 助手节点上的 meta（如复核结论、偏差金额）也要进上下文，否则成单弹层取不到值
  if (node.meta && ctx) Object.assign(ctx, node.meta)
  messages.push({
    from: 'agent',
    text: node.text,
    card: node.card || null,
    options: node.options || null,
    ticketLink: !!node.ticketLink
  })
}

/** 点击选项：追加用户气泡（含截图条目），合并 meta，推进下一节点 */
export function pickOption (optionIndex) {
  const d = currentSession()
  if (!d || d.ended || d.pendingConfirm || currentEndInfo.value.ended) return
  const script = DIALOG_SCRIPTS[d.scriptId]
  const node = script.nodes[d.nodeId]
  const opt = node && node.options && node.options[optionIndex]
  if (!opt) return

  d.messages.push({
    from: 'user',
    text: opt.label,
    shots: (opt.meta && opt.meta.shots) || null
  })
  if (opt.meta) Object.assign(d.ctx, opt.meta)

  if (opt.action === 'confirm-ticket') {
    d.pendingConfirm = true
    return
  }
  withThinking(() => advanceTo(script, opt.next))
}

/** 成单确认弹层点「确认提交」：扣额度、生成工单、关联会话、推进到 done 节点 */
export function confirmCreateTicket () {
  const d = currentSession()
  if (!d || !d.pendingConfirm) return
  const script = DIALOG_SCRIPTS[d.scriptId]
  const ticket = buildTicketFromCtx(d.ctx, state.tickets)
  state.tickets.push(ticket)
  d.pendingConfirm = false
  d.createdTicketId = ticket.id
  d.ticketId = ticket.id
  advanceTo(script, 'done')
}

/** 成单确认弹层点「再想想」：回到选项状态 */
export function cancelCreateTicket () {
  const d = currentSession()
  if (d) d.pendingConfirm = false
}

function advanceTo (script, nodeId) {
  const d = currentSession()
  const next = script.nodes[nodeId]
  d.nodeId = nodeId
  touch(d)
  if (!next) { d.ended = true; return }
  pushAgentNode(d.messages, next, d.ctx)
  if (next.end) d.ended = true
}

/** 当前演示身份（对话页页头展示） */
export const demoEmployee = DEMO_EMPLOYEE

/* ---------------- 人事侧处理 ---------------- */

/**
 * 接单：pending → processing，并开启聊天通道（取代原「一次答复即结案」）。
 * 通道是 scoped 的：只聊本单事由。薪酬单仍保留内部 P1–P3 优先级。
 */
export function hrTake (ticketId) {
  const t = state.tickets.find(t => t.id === ticketId)
  if (t && t.status === 'pending') {
    t.status = 'processing'
    if (!t.messages) t.messages = []
    if (!t.channelOpenedAt) t.channelOpenedAt = state.demoNow
  }
}

/** 人事在通道里发消息（可多轮，不再一锤定音） */
export function hrSendChat (ticketId, text) {
  const t = state.tickets.find(t => t.id === ticketId)
  const msg = String(text || '').trim()
  if (!t || !msg || t.status === 'closed') return
  if (!t.messages) t.messages = []
  t.messages.push({ from: 'hr', at: state.demoNow, text: msg })
}

/** 员工在通道里补充说明 */
export function empSendChat (ticketId, text) {
  const t = state.tickets.find(t => t.id === ticketId)
  const msg = String(text || '').trim()
  if (!t || !msg || t.status !== 'processing') return
  if (!t.messages) t.messages = []
  t.messages.push({ from: 'emp', at: state.demoNow, text: msg })
}

/** 关闭工单：手动关闭，或标记处理完成后 24h 自动关闭 */
export function hrClose (ticketId, { reason = 'manual' } = {}) {
  const t = state.tickets.find(t => t.id === ticketId)
  if (!t || t.status === 'closed') return
  const lastHr = (t.messages || []).filter(m => m.from === 'hr').slice(-1)[0]
  t.status = 'closed'
  t.closedAt = state.demoNow
  t.closeReason = reason // manual | done-24h
  if (!t.reply) {
    t.reply = { by: '顾清岚', at: state.demoNow, text: lastHr ? lastHr.text : '本单已处理完毕。' }
  }
}

/** 标记处理完成（不立即关闭，记完成时刻；到点 24h 后自动关闭） */
export function hrMarkDone (ticketId) {
  const t = state.tickets.find(t => t.id === ticketId)
  if (!t || t.status === 'closed') return
  t.doneAt = state.demoNow
}

/**
 * 自动关闭扫描：已标记完成、且距完成时刻 ≥ 24h 的工单自动关闭。
 * 由页面 computed 调用（演示态用 demoNow 判定），纯判定不改其它字段。
 */
export function autoCloseDue (ticketId) {
  const t = state.tickets.find(t => t.id === ticketId)
  if (!t || t.status === 'closed' || !t.doneAt) return false
  const diff = tsOf(state.demoNow) - tsOf(t.doneAt)
  return diff >= 24 * 60 * 60 * 1000
}

/** 薪酬单的旧口径答复（保留兼容：一次答复并结案） */
export function hrReply (ticketId, text) {
  const t = state.tickets.find(t => t.id === ticketId)
  if (!t || !text) return
  if (!t.messages) t.messages = []
  t.messages.push({ from: 'hr', at: state.demoNow, text })
  t.status = 'closed'
  t.closedAt = state.demoNow
  t.closeReason = 'manual'
  t.reply = { by: '顾清岚', at: state.demoNow, text }
}

/* ---------------- 特殊联系额度（月限 1 次） ---------------- */

export const specialUsed = computed(() =>
  state.tickets.filter(t => t.employeeId === state.meId && t.scene === 'special' &&
    typeof t.createdAt === 'string' && t.createdAt.startsWith(MONTH_NOW)).length
)
export const specialLeft = computed(() => Math.max(0, 1 - specialUsed.value))

/** 我的事务与工单（五类全含，倒序） */
export const myEntries = computed(() =>
  state.tickets
    .filter(t => t.employeeId === state.meId)
    .slice()
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
)
