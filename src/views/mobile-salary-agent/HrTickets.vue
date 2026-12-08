<!--
  移动端 · 人事事务处理（人事侧 · 统一处理入口）
  五类场景（薪酬/请假/调班顶班/离职/特殊联系）统一队列：按大类主题分组
  （调班顶班 → 请假 → 离职 → 薪酬），薪酬组内再按 P1–P3 智能优先级；特殊联系单列。
  薪酬单：三件套（员工主张+证据 / 助手预核查报告 / 处理动作）。
  其他四类：通用事项（标题+说明）+ 假期名额等 Agent 带出的上下文。
  接单即开聊天通道：可多轮回复（取代原「一次答复即结案」）；关闭方式＝手动关闭 / 标记完成后 24h 自动。
  视觉沿用移动端规范：全屏页、白 sticky 页头、白卡 12px、品牌红 #a40035、自写底部弹层。
-->
<template>
  <div class="m-page">
    <header class="page-header">
      <el-icon class="back-icon" @click="goBack"><ArrowLeft /></el-icon>
      <h1>人事事务处理</h1>
      <button class="hdr-filter" :class="{ on: activeCount > 0 }" @click="drawerOpen = true">
        筛选<i v-if="activeCount" class="hf-count">{{ activeCount }}</i>
      </button>
    </header>

    <div class="content-container">
      <!-- 常驻搜索 -->
      <div class="search-row">
        <el-icon class="search-ic"><Search /></el-icon>
        <input v-model="kw" class="search-input" type="text" placeholder="搜工号或姓名" />
        <span v-if="kw" class="search-clear" @click="kw = ''">×</span>
      </div>

      <!-- 指标看板：一眼看完，点格子直接筛选 -->
      <div class="board">
        <button
          v-for="m in boardMetrics"
          :key="m.key"
          class="board-cell"
          :class="{ on: statusFilter === m.key, warn: m.key === 'pending' && m.count > 0 }"
          @click="statusFilter = statusFilter === m.key ? 'all' : m.key"
        >
          <b>{{ m.count }}</b>
          <span>{{ m.label }}</span>
        </button>
      </div>

      <!-- 已选条件 -->
      <div class="tag-line">
        <span class="result-count">共 <b>{{ filteredTotal }}</b> 单</span>
        <button v-if="activeCount" class="clear-all" @click="clearAll">清空筛选</button>
      </div>
      <div v-if="activeTags.length" class="tag-row">
        <span v-for="tag in activeTags" :key="tag.key" class="cond-tag" @click="removeTag(tag)">
          <span class="ct-text">{{ tag.label }}</span>
          <span class="ct-x">×</span>
        </span>
      </div>

      <!-- 筛选抽屉：只留状态 / 分类 / 日期 -->
      <div v-if="drawerOpen" class="drawer-mask" @click.self="drawerOpen = false">
        <div class="drawer">
          <div class="drawer-head">
            <span class="dh-title">筛选</span>
            <span class="dh-close" @click="drawerOpen = false">×</span>
          </div>

          <div class="drawer-body">
            <p class="db-label">状态</p>
            <div class="chip-wrap">
              <button
                v-for="s in statusChips"
                :key="s.key"
                class="chip"
                :class="{ on: statusFilter === s.key }"
                @click="statusFilter = statusFilter === s.key ? 'all' : s.key"
              >{{ s.label }}</button>
            </div>

            <p class="db-label">分类</p>
            <div class="chip-wrap">
              <button
                v-for="s in sceneChips"
                :key="s.key"
                class="chip"
                :class="{ on: sceneFilter === s.key }"
                @click="sceneFilter = sceneFilter === s.key ? 'all' : s.key"
              >{{ s.label }}</button>
            </div>

            <p class="db-label">提交日期</p>
            <div class="chip-wrap">
              <button
                v-for="r in rangePresets"
                :key="r.key"
                class="chip"
                :class="{ on: rangeKey === r.key }"
                @click="applyPreset(r.key)"
              >{{ r.label }}</button>
            </div>
            <div class="date-row">
              <label class="date-cell">
                <span class="date-lab">起</span>
                <input v-model="dateFrom" class="date-input" type="date" :max="dateTo || ''" @change="rangeKey = 'custom'" />
              </label>
              <span class="date-sep">至</span>
              <label class="date-cell">
                <span class="date-lab">止</span>
                <input v-model="dateTo" class="date-input" type="date" :min="dateFrom || ''" @change="rangeKey = 'custom'" />
              </label>
            </div>
          </div>

          <div class="drawer-foot">
            <button class="df-btn ghost" @click="clearAll">重置</button>
            <button class="df-btn primary" @click="drawerOpen = false">完成</button>
          </div>
        </div>
      </div>

      <!-- 按大类主题分组（特殊联系单列） -->
      <template v-for="g in groups" :key="g.key">
        <div v-if="g.list.length" class="section-title-row">
          <span class="red-bar" :class="{ gray: g.key === 'special' }"></span>
          <span class="section-title">{{ g.label }}</span>
          <span class="title-count">{{ g.list.length }} 单</span>
        </div>
        <button v-for="t in g.list" :key="t.id" class="ticket-card" @click="openDetail(t)">
          <div class="tc-head">
            <span v-if="isSalary(t) && t.priority" class="pr-tag" :class="t.priority.toLowerCase()">{{ t.priority }}</span>
            <span class="scene-tag" :class="t.scene">{{ sceneLabel(t.scene) }}</span>
            <span class="tc-emp">{{ t.employeeName }}<i>{{ t.employeeId }}</i></span>
            <span class="st-tag" :class="t.status">{{ statusLabel(t.status) }}</span>
          </div>
          <div class="tc-item">{{ isSalary(t) ? `${t.salaryItem} · ${t.period}` : t.title }}</div>
          <div class="tc-foot">
            <span class="tc-brief">{{ briefOf(t) }}</span>
            <span class="tc-time">{{ shortTime(t.createdAt) }}</span>
          </div>
          <div v-if="(t.messages || []).length" class="tc-chat">通道 {{ t.messages.length }} 条消息</div>
        </button>
      </template>

      <div v-if="!filteredTotal && openList.length" class="empty-card">
        <p>没有符合条件的事项。</p>
        <p class="empty-sub">换个工号、姓名或筛选条件试试。</p>
      </div>

      <template v-if="!openList.length">
        <div class="empty-card"><p>进行中的事项都处理完了。</p></div>
      </template>

      <div v-if="closedList.length" class="section-title-row">
        <span class="red-bar gray"></span>
        <span class="section-title">已结案</span>
        <span class="title-count">{{ closedList.length }} 单</span>
      </div>
      <button v-for="t in closedList" :key="t.id" class="ticket-card closed" @click="openDetail(t)">
        <div class="tc-head">
          <span class="scene-tag" :class="t.scene">{{ sceneLabel(t.scene) }}</span>
          <span class="tc-title-line">{{ isSalary(t) ? t.salaryItem : t.title }}</span>
        </div>
        <div class="tc-foot">
          <span class="tc-meta-inline">{{ t.employeeName }} · {{ t.id }} · {{ shortTime(t.createdAt) }}</span>
        </div>
      </button>
    </div>

    <!-- 处理弹层 -->
    <div v-if="cur" class="sheet-mask" @click.self="cur = null">
      <div class="sheet">
        <div class="sheet-bar"></div>
        <div class="dt-head">
          <p class="sheet-title">{{ isSalary(cur) ? cur.salaryItem : cur.title }}</p>
          <span class="scene-tag" :class="cur.scene">{{ sceneLabel(cur.scene) }}</span>
          <span v-if="isSalary(cur) && cur.priority" class="pr-tag" :class="cur.priority.toLowerCase()">{{ cur.priority }}</span>
        </div>
        <p class="dt-sub">{{ cur.employeeName }}（{{ cur.position }}）· {{ cur.id }} · {{ cur.createdAt }}</p>
        <p v-if="isSalary(cur) && cur.priorityReason" class="dt-pr-reason">{{ cur.priorityReason }}</p>

        <!-- 薪酬：三件套 -->
        <template v-if="isSalary(cur)">
          <p class="dt-label">员工主张与证据</p>
          <div class="dt-dispute">
            <div class="dd-nums">
              <div class="dd-cell"><span>员工认为</span><b>{{ fmtVal(cur.dispute.expected) }}</b></div>
              <div class="dd-cell"><span>系统核算</span><b>{{ fmtVal(cur.dispute.actual) }}</b></div>
            </div>
            <p class="dd-reason">{{ cur.dispute.reason }}</p>
            <div class="dt-evi">
              <div v-for="(e, i) in cur.evidence" :key="i" :class="e.kind === 'shot' ? 'evi-shot' : 'evi-desc'">
                <span v-if="e.kind === 'shot'" class="shot-icon"></span>
                {{ e.text || e.label }}
              </div>
            </div>
          </div>

          <p class="dt-label">助手预核查报告</p>
          <div class="dt-recheck">
            <span class="rc-conclusion" :class="cur.recheck.deviate > 0 ? 'deviate' : 'keep'">
              {{ cur.recheck.conclusion }}<template v-if="cur.recheck.deviate > 0">（{{ cur.recheck.deviate }} 元）</template>
            </span>
            <div v-for="(s, i) in cur.recheck.steps" :key="i" class="rc-step">
              <span class="rc-no">{{ i + 1 }}</span>{{ s }}
            </div>
          </div>
        </template>

        <!-- 事务：通用事项 -->
        <template v-else>
          <p class="dt-label">员工提交的说明</p>
          <div class="dt-content">{{ cur.content }}</div>
          <template v-if="cur.leaveQuotaNote">
            <p class="dt-label">假期与名额（Agent 已带出）</p>
            <div class="dt-quota">{{ cur.leaveQuotaNote }}</div>
          </template>
        </template>

        <!-- 处理动作 -->
        <template v-if="cur.status === 'pending'">
          <div class="sheet-act">
            <button class="act-btn primary" @click="take(cur.id)">接受咨询并开始处理</button>
          </div>
          <p class="im-note">接受后即可与员工沟通，通道只聊本单事由。</p>
        </template>

        <template v-else-if="cur.status === 'processing'">
          <!-- 详情页不内嵌聊天：只给沟通概况 + 进入聊天的入口 -->
          <p class="dt-label">沟通通道（只聊本单事由）</p>
          <div v-if="(cur.messages || []).length" class="chat-preview">
            <div class="cp-last">
              <span class="chat-meta">{{ lastMsg(cur).from === 'hr' ? '你（人事）' : '员工' }} · {{ lastMsg(cur).at }}</span>
              <p class="chat-text">{{ lastMsg(cur).text }}</p>
            </div>
            <p class="cp-count">共 {{ cur.messages.length }} 条消息</p>
          </div>
          <p v-else class="d-no-reply">通道已开启，还没有消息。</p>

          <div class="sheet-act">
            <button class="act-btn primary" @click="openChat(cur.id)">
              <el-icon class="btn-ic"><ChatDotRound /></el-icon>
              {{ (cur.messages || []).length ? '进入沟通' : '开始沟通' }}
            </button>
          </div>
          <div class="sheet-act close-row">
            <button class="act-btn ghost" @click="markDone(cur.id)">{{ cur.doneAt ? '已标记完成' : '标记处理完成' }}</button>
            <button class="act-btn ghost danger" @click="closeNow(cur.id)">关闭工单</button>
          </div>
          <p class="im-note">标记完成后 24 小时自动关闭；也可随时手动关闭。通道关闭后本单收口。</p>
        </template>

        <template v-else>
          <p class="dt-label">沟通记录</p>
          <div v-if="(cur.messages || []).length" class="chat-box">
            <div v-for="(m, i) in cur.messages" :key="i" class="chat-row" :class="m.from">
              <span class="chat-meta">{{ m.from === 'hr' ? '你（人事）' : '员工' }} · {{ m.at }}</span>
              <p class="chat-text">{{ m.text }}</p>
            </div>
          </div>
          <p class="close-note">已结案{{ cur.closeReason === 'done-24h' ? '（标记完成后 24h 自动关闭）' : '（手动关闭）' }}，通道只读。</p>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Search, ChatDotRound } from '@element-plus/icons-vue'
import { statusLabel, sceneLabel, SCENES } from '../../mock/salaryAgentTickets.js'
import { allTickets, hrTake, hrSendChat, hrClose, hrMarkDone } from '../../mock/salaryAgentTicketsStore.js'

const router = useRouter()

const isSalary = (t) => (t.scene || 'salary') === 'salary'

const countOf = (s) => allTickets.value.filter(t => t.status === s).length
/* ---------- 搜索与筛选 ---------- */
const kw = ref('')
const sceneFilter = ref('all')
const statusFilter = ref('all')

/* 日期范围：默认不限（全部），支持快捷区间与自定义起止 */
const dateFrom = ref('')
const dateTo = ref('')
const rangeKey = ref('all') // all | 7d | 30d | custom
const rangePresets = [
  { key: 'all', label: '全部' },
  { key: '7d', label: '近 7 天' },
  { key: '30d', label: '近 30 天' }
]
/** 演示基准日：取数据里最新的提交日期，保证快捷区间一定能命中数据 */
const demoBaseDate = computed(() => {
  const dates = allTickets.value.map(t => String(t.createdAt).slice(0, 10)).sort()
  return dates.length ? dates[dates.length - 1] : ''
})
function shiftDate (base, days) {
  const d = new Date(base + 'T00:00:00')
  d.setDate(d.getDate() - days)
  const p = n => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}
function applyPreset (key) {
  rangeKey.value = key
  if (key === 'all') { dateFrom.value = ''; dateTo.value = ''; return }
  const base = demoBaseDate.value
  if (!base) return
  const span = key === '7d' ? 6 : 29
  dateFrom.value = shiftDate(base, span)
  dateTo.value = base
}
function clearRange () {
  dateFrom.value = ''
  dateTo.value = ''
  rangeKey.value = 'all'
}
const rangeText = computed(() => {
  if (!dateFrom.value && !dateTo.value) return ''
  return `${dateFrom.value || '不限'} ~ ${dateTo.value || '不限'}`
})

/* ---------- 筛选抽屉与已选条件 ---------- */
const drawerOpen = ref(false)

/** 已选条件标签：每个可单独移除 */
const activeTags = computed(() => {
  const tags = []
  if (kw.value.trim()) tags.push({ key: 'kw', label: `“${kw.value.trim()}”` })
  if (statusFilter.value !== 'all') {
    const s = statusChips.value.find(c => c.key === statusFilter.value)
    tags.push({ key: 'status', label: s ? s.label : statusFilter.value })
  }
  if (sceneFilter.value !== 'all') {
    const s = sceneChips.value.find(c => c.key === sceneFilter.value)
    tags.push({ key: 'scene', label: s ? s.label : sceneFilter.value })
  }
  if (dateFrom.value || dateTo.value) {
    tags.push({ key: 'date', label: rangeText.value })
  }
  return tags
})
const activeCount = computed(() => activeTags.value.length)

/** 点标签上的 × 移除该条件 */
function removeTag (tag) {
  if (tag.key === 'kw') kw.value = ''
  else if (tag.key === 'status') statusFilter.value = 'all'
  else if (tag.key === 'scene') sceneFilter.value = 'all'
  else if (tag.key === 'date') clearRange()
}

/** 清空全部条件 */
function clearAll () {
  kw.value = ''
  statusFilter.value = 'all'
  sceneFilter.value = 'all'
  clearRange()
}

/** 日期范围判定：只看日期部分，包含起止两端 */
function inDateRange (t) {
  if (!dateFrom.value && !dateTo.value) return true
  const d = String(t.createdAt).slice(0, 10)
  if (dateFrom.value && d < dateFrom.value) return false
  if (dateTo.value && d > dateTo.value) return false
  return true
}

/** 先按日期范围 + 关键字过滤，作为各维度计数的基准 */
const baseList = computed(() => {
  const q = kw.value.trim().toLowerCase()
  return allTickets.value.filter(t => {
    if (!inDateRange(t)) return false
    if (!q) return true
    return String(t.employeeName).toLowerCase().includes(q) || String(t.employeeId).toLowerCase().includes(q)
  })
})

/** 状态胶囊（带数量）：数量基于「月份 + 关键字 + 分类」的当前范围 */
const statusScope = computed(() =>
  baseList.value.filter(t => sceneFilter.value === 'all' || (t.scene || 'salary') === sceneFilter.value)
)
const statusChips = computed(() => [
  { key: 'all', label: '全部状态', count: statusScope.value.length },
  { key: 'pending', label: '待处理', count: statusScope.value.filter(t => t.status === 'pending').length },
  { key: 'processing', label: '处理中', count: statusScope.value.filter(t => t.status === 'processing').length },
  { key: 'closed', label: '已结案', count: statusScope.value.filter(t => t.status === 'closed').length }
])

/** 分类胶囊（带数量）：数量基于「月份 + 关键字 + 状态」的当前范围 */
const filteredByStatus = computed(() =>
  baseList.value.filter(t => statusFilter.value === 'all' || t.status === statusFilter.value)
)
const sceneChips = computed(() => {
  const list = [{ key: 'all', label: '全部', count: filteredByStatus.value.length }]
  for (const s of SCENES) {
    const count = filteredByStatus.value.filter(t => (t.scene || 'salary') === s.key).length
    list.push({ key: s.key, label: s.label, count })
  }
  return list
})

/** 最终列表：日期范围 + 关键字 → 分类 → 状态 */
const filteredList = computed(() =>
  filteredByStatus.value.filter(t =>
    sceneFilter.value === 'all' || (t.scene || 'salary') === sceneFilter.value
  )
)
const filteredTotal = computed(() => filteredList.value.length)

/** 当前结果的状态分布（页面上展示，抽屉里不显示数字） */
const statusBreakdown = computed(() => ({
  pending: filteredList.value.filter(t => t.status === 'pending').length,
  processing: filteredList.value.filter(t => t.status === 'processing').length,
  closed: filteredList.value.filter(t => t.status === 'closed').length
}))

/**
 * 指标看板：全部 / 待处理 / 处理中 / 已结案。
 * 数字口径 = 当前「搜索 + 分类 + 日期」范围内各状态的数量（点格子即按该状态筛选）。
 */
const boardMetrics = computed(() => [
  { key: 'all', label: '全部', count: statusScope.value.length },
  { key: 'pending', label: '待处理', count: statusScope.value.filter(t => t.status === 'pending').length },
  { key: 'processing', label: '处理中', count: statusScope.value.filter(t => t.status === 'processing').length },
  { key: 'closed', label: '已结案', count: statusScope.value.filter(t => t.status === 'closed').length }
])

const openList = computed(() => filteredList.value.filter(t => t.status !== 'closed'))
const closedList = computed(() => filteredList.value.filter(t => t.status === 'closed'))

/** 按大类主题分组：SCENES 顺序即优先级（调班顶班>请假>离职>薪酬，特殊联系最后单列） */
const groups = computed(() => SCENES.map(s => ({
  key: s.key,
  label: s.label + (s.key === 'special' ? '（单列 · 月限 1 次）' : ''),
  list: openList.value.filter(t => (t.scene || 'salary') === s.key)
})))

const cur = ref(null)
const replyText = ref('')
function openDetail (t) { cur.value = t; replyText.value = '' }

/** 详情页只显示最后一条消息做概况 */
function lastMsg (t) {
  const list = t.messages || []
  return list.length ? list[list.length - 1] : {}
}
/** 进入独立聊天页（IM），不在详情弹层里内嵌输入框 */
function openChat (id) {
  cur.value = null
  router.push({ path: '/mobile-salary-agent/hr-chat', query: { ticket: id } })
}

function briefOf (t) {
  if (isSalary(t)) {
    const d = t.dispute
    return `主张 ${d.expected} · 系统 ${d.actual}`
  }
  return t.content.length > 24 ? t.content.slice(0, 24) + '…' : t.content
}
function shortTime (s) { return s.slice(5, 16) }
function fmtVal (v) { return typeof v === 'number' ? `${v} 元` : v }

function take (id) {
  hrTake(id)
  cur.value = allTickets.value.find(t => t.id === id)
}
function sendChat (id) {
  const text = replyText.value.trim()
  if (!text) return
  hrSendChat(id, text)
  replyText.value = ''
  cur.value = allTickets.value.find(t => t.id === id)
}
function markDone (id) {
  hrMarkDone(id)
  cur.value = allTickets.value.find(t => t.id === id)
}
function closeNow (id) {
  hrClose(id, { reason: 'manual' })
  cur.value = allTickets.value.find(t => t.id === id)
}

function goBack () { router.push('/mobile-menu') }
</script>

<style scoped>
.m-page { min-height: 100vh; background: #f5f5f5; padding-bottom: 24px; }
.page-header { position: sticky; top: 0; z-index: 10; height: 48px; background: #fff; display: flex; align-items: center; padding: 0 12px; gap: 8px; border-bottom: 1px solid #f0e7ea; }
.page-header h1 { font-size: 16px; font-weight: 500; color: #262626; flex: 1; margin: 0; }
.back-icon { font-size: 20px; color: #595959; }
/* 页头右上角筛选入口（文字，比图标直接） */
.hdr-filter { flex: none; position: relative; height: 30px; padding: 0 12px; border-radius: 15px; border: 1px solid #e8e8e8; background: #fff; display: inline-flex; align-items: center; font-size: 13px; color: #595959; }
.hdr-filter.on { border-color: #f0d5dc; background: #fceff2; color: #a40035; font-weight: 500; }
.hf-count { position: absolute; top: -6px; right: -6px; font-style: normal; font-size: 9.5px; line-height: 1; background: #a40035; color: #fff; border-radius: 7px; padding: 2px 5px; }

/* 指标看板：四格等分，一屏看完 */
.board { display: flex; gap: 8px; margin-top: 12px; }
.board-cell { flex: 1; min-width: 0; background: #fff; border: 1px solid transparent; border-radius: 10px; padding: 9px 4px 8px; display: flex; flex-direction: column; align-items: center; gap: 1px; }
.board-cell b { font-size: 19px; font-weight: 500; color: #262626; line-height: 1.15; font-variant-numeric: tabular-nums; }
.board-cell span { font-size: 11px; color: #8c8c8c; white-space: nowrap; }
.board-cell.on { border-color: #f0d5dc; background: #fceff2; }
.board-cell.on b, .board-cell.on span { color: #a40035; }
.board-cell.warn:not(.on) b { color: #a40035; }

/* 结果行 + 已选条件 */
.tag-line { display: flex; align-items: center; gap: 8px; margin-top: 12px; }
.result-count { flex: 1; font-size: 12px; color: #8c8c8c; }
.result-count b { font-weight: 500; color: #262626; }
.clear-all { background: none; border: none; font-size: 12px; color: #a40035; padding: 2px; flex: none; }

.content-container { padding: 14px 12px 0; }

/* 已选条件标签 */
.tag-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.cond-tag { display: inline-flex; align-items: center; gap: 5px; background: #fceff2; border: 1px solid #f0d5dc; border-radius: 14px; padding: 4px 6px 4px 11px; font-size: 12px; color: #a40035; }
.ct-x { font-size: 13px; color: #c99; line-height: 1; padding: 0 3px; }

/* 筛选抽屉 */
.drawer-mask { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.45); display: flex; align-items: flex-end; z-index: 200; }
.drawer { width: 100%; max-height: 82vh; background: #fff; border-radius: 16px 16px 0 0; display: flex; flex-direction: column; }
.drawer-head { flex: none; display: flex; align-items: center; padding: 14px 16px 8px; }
.dh-title { flex: 1; font-size: 16px; font-weight: 500; color: #262626; }
.dh-close { font-size: 20px; color: #bfbfbf; padding: 0 4px; }
.drawer-body { flex: 1; overflow-y: auto; padding: 4px 16px 8px; }
.db-label { font-size: 13px; font-weight: 500; color: #262626; margin: 16px 0 10px; }
.drawer-foot { flex: none; display: flex; gap: 10px; padding: 12px 16px calc(16px + env(safe-area-inset-bottom)); border-top: 1px solid #f5f5f5; }
.df-btn { flex: 1; border-radius: 10px; padding: 12px 0; font-size: 14px; }
.df-btn.ghost { background: #fff; border: 1px solid #d9d9d9; color: #595959; }
.df-btn.primary { background: linear-gradient(135deg, #c31450, #a40035); color: #fff; border: none; }

.search-row { display: flex; align-items: center; gap: 8px; background: #fff; border: 1px solid #ececec; border-radius: 10px; padding: 0 12px; height: 40px; }
.search-ic { font-size: 15px; color: #c4c4c4; flex: none; }
.search-input { flex: 1; border: none; outline: none; background: transparent; font-size: 13px; color: #262626; height: 100%; }
.search-input::placeholder { color: #bfbfbf; }
.search-clear { flex: none; color: #bfbfbf; font-size: 16px; padding: 0 2px; }
.chip-wrap { display: flex; flex-wrap: wrap; gap: 8px; }
.chip { flex: none; background: #f5f5f5; border: 1px solid transparent; color: #595959; font-size: 12px; padding: 6px 12px; border-radius: 14px; display: inline-flex; align-items: center; gap: 5px; }
.chip.on { background: #fceff2; border-color: #f0d5dc; color: #a40035; font-weight: 500; }
.chip i { font-style: normal; font-size: 10px; background: rgba(0,0,0,0.06); border-radius: 7px; padding: 0 5px; }

/* 日期范围 */
.date-row { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
.date-cell { flex: 1; display: flex; align-items: center; gap: 6px; background: #f5f5f5; border-radius: 10px; padding: 0 10px; height: 38px; }
.date-lab { flex: none; font-size: 11px; color: #bfbfbf; }
.date-input { flex: 1; min-width: 0; border: none; outline: none; background: transparent; font-size: 12px; color: #262626; font-family: inherit; }
.date-input::-webkit-calendar-picker-indicator { opacity: 0.45; }
.date-sep { flex: none; font-size: 11px; color: #bfbfbf; }

.section-title-row { display: flex; align-items: center; gap: 8px; margin: 14px 2px 10px; }
.red-bar { width: 3px; height: 14px; border-radius: 2px; background: #a40035; }
.red-bar.gray { background: #b4b2a9; }
.section-title { font-size: 14px; font-weight: 500; color: #262626; }
.title-count { font-size: 12px; color: #8c8c8c; }

.ticket-card { width: 100%; display: block; text-align: left; background: #fff; border: none; border-radius: 12px; padding: 12px 14px; margin-bottom: 10px; }
.ticket-card.closed { opacity: 0.75; }
.tc-head { display: flex; align-items: center; gap: 8px; }
.tc-emp { flex: 1; min-width: 0; font-size: 13px; color: #262626; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tc-emp i { font-style: normal; font-size: 11px; color: #bfbfbf; font-weight: 400; margin-left: 6px; }
.tc-item { font-size: 13px; color: #595959; margin: 8px 0; }
.tc-title-line { flex: 1; min-width: 0; font-size: 13px; color: #262626; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tc-meta-inline { font-size: 11px; color: #bfbfbf; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tc-meta { font-size: 11px; color: #bfbfbf; margin-top: 6px; }
.tc-foot { display: flex; align-items: center; gap: 8px; }
.tc-brief { flex: 1; font-size: 12px; color: #8c8c8c; }
.tc-time { font-size: 11px; color: #bfbfbf; }
.tc-chat { font-size: 11px; color: #854f0b; margin-top: 6px; }

.scene-tag { font-size: 11px; padding: 2px 7px; border-radius: 8px; flex: none; background: #f1efe8; color: #5f5e5a; }
.scene-tag.salary { background: #fceff2; color: #a40035; }
.scene-tag.leave { background: #faeeda; color: #854f0b; }
.scene-tag.shift { background: #eaf3de; color: #3b6d11; }
.scene-tag.resign { background: #e6f1fb; color: #185fa5; }
.scene-tag.special { background: #eeedfe; color: #534ab7; }

.st-tag { font-size: 11px; padding: 3px 8px; border-radius: 10px; flex: none; }
.st-tag.pending { background: #fceff2; color: #a40035; }
.st-tag.processing { background: #faeeda; color: #854f0b; }
.st-tag.closed { background: #f1efe8; color: #5f5e5a; }

.pr-tag { font-size: 11px; padding: 2px 7px; border-radius: 8px; flex: none; }
.pr-tag.p1 { background: #fcebeb; color: #a32d2d; }
.pr-tag.p2 { background: #faeeda; color: #854f0b; }
.pr-tag.p3 { background: #f1efe8; color: #5f5e5a; }

.empty-card { background: #fff; border-radius: 12px; padding: 20px 16px; text-align: center; margin-top: 14px; }
.empty-card p { margin: 0; font-size: 13px; color: #8c8c8c; }
.empty-sub { margin-top: 6px !important; font-size: 12px; color: #bfbfbf !important; }

.sheet-mask { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.45); display: flex; align-items: flex-end; z-index: 200; }
.sheet { width: 100%; max-height: 88vh; overflow-y: auto; background: #fff; border-radius: 16px 16px 0 0; padding: 14px 16px 24px; }
.sheet-bar { width: 36px; height: 4px; border-radius: 2px; background: #e8e8e8; margin: 0 auto 12px; }
.sheet-title { font-size: 16px; font-weight: 500; color: #262626; margin: 0; }
.dt-head { display: flex; align-items: center; gap: 8px; }
.dt-sub { font-size: 11px; color: #bfbfbf; margin: 6px 0 0; }
.dt-pr-reason { font-size: 11px; color: #854f0b; background: #faeeda; border-radius: 8px; padding: 8px 10px; margin: 10px 0 0; line-height: 1.6; }
.dt-label { font-size: 13px; font-weight: 500; color: #262626; margin: 16px 0 8px; }

.dt-dispute { background: #fafafa; border-radius: 10px; padding: 12px; }
.dd-nums { display: flex; gap: 10px; }
.dd-cell { flex: 1; background: #fff; border-radius: 8px; padding: 8px 10px; }
.dd-cell span { display: block; font-size: 11px; color: #8c8c8c; margin-bottom: 4px; }
.dd-cell b { font-size: 15px; color: #262626; font-weight: 500; }
.dd-reason { margin: 8px 0; font-size: 12px; color: #595959; line-height: 1.6; }
.dt-evi { display: flex; flex-direction: column; gap: 6px; }
.evi-desc { background: #fff; border: 1px solid #f0f0f0; border-radius: 8px; padding: 8px 10px; font-size: 12px; color: #595959; line-height: 1.6; }
.evi-shot { display: flex; align-items: center; gap: 8px; background: #fff; border: 1px dashed #d9b3bd; border-radius: 8px; padding: 8px 10px; font-size: 12px; color: #595959; }
.shot-icon { width: 14px; height: 14px; border-radius: 3px; background: #f0d5dc; flex: none; }

.dt-content { background: #fafafa; border-radius: 10px; padding: 12px; font-size: 13px; color: #262626; line-height: 1.7; }
.dt-quota { background: #faeeda; border-radius: 10px; padding: 10px 12px; font-size: 12px; color: #854f0b; line-height: 1.6; }

.dt-recheck { background: #fafafa; border-radius: 10px; padding: 12px; }
.rc-conclusion { font-size: 13px; font-weight: 500; display: block; margin-bottom: 8px; }
.rc-conclusion.deviate { color: #a40035; }
.rc-conclusion.keep { color: #5f5e5a; }
.rc-step { display: flex; gap: 8px; font-size: 12px; color: #595959; line-height: 1.6; padding: 4px 0; }
.rc-no { flex: none; width: 18px; height: 18px; border-radius: 50%; background: #f1efe8; color: #5f5e5a; font-size: 10px; display: flex; align-items: center; justify-content: center; margin-top: 1px; }

.chat-box { display: flex; flex-direction: column; gap: 10px; background: #fafafa; border-radius: 10px; padding: 12px; }
/* 详情页里的沟通概况（不内嵌聊天） */
.chat-preview { background: #fafafa; border-radius: 10px; padding: 12px; }
.cp-last { display: flex; flex-direction: column; gap: 4px; }
.cp-count { margin: 8px 0 0; font-size: 11px; color: #bfbfbf; }
.btn-ic { font-size: 15px; margin-right: 4px; vertical-align: -2px; }
.chat-row { max-width: 90%; }
.chat-row.hr { align-self: flex-start; }
.chat-row.emp { align-self: flex-end; text-align: right; }
.chat-meta { font-size: 11px; color: #bfbfbf; }
.chat-text { margin: 4px 0 0; font-size: 13px; color: #262626; background: #fff; border-radius: 8px; padding: 9px 12px; line-height: 1.6; }
.chat-row.emp .chat-text { background: #fceff2; }

.chat-input-row { margin-top: 12px; }
.reply-input { width: 100%; box-sizing: border-box; border: 1px solid #e8e8e8; border-radius: 10px; padding: 10px 12px; font-size: 13px; color: #262626; resize: none; background: #fafafa; }
.reply-input:focus { outline: none; border-color: #a40035; }

.sheet-act { display: flex; gap: 10px; margin-top: 14px; }
.sheet-act .act-btn { flex: 1; }
.sheet-act.close-row { margin-top: 8px; }
.act-btn { border-radius: 10px; padding: 12px 0; font-size: 14px; }
.act-btn.primary { background: linear-gradient(135deg, #c31450, #a40035); color: #fff; border: none; }
.act-btn.primary:disabled { opacity: 0.45; }
.act-btn.ghost { background: #fff; border: 1px solid #d9d9d9; color: #595959; }
.act-btn.ghost.danger { color: #a40035; border-color: #f0d5dc; }
.im-note { font-size: 11px; color: #8c8c8c; line-height: 1.6; margin: 10px 0 0; }
.close-note { font-size: 12px; color: #8c8c8c; background: #fafafa; border-radius: 8px; padding: 10px 12px; line-height: 1.6; margin: 12px 0 0; }
</style>
