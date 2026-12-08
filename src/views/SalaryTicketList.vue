<!--
  PC 端 · 事务与工单列表（人事管理面）
  五类场景全量（薪酬 / 请假 / 调班顶班 / 离职 / 特殊联系）：移动端办单，PC 端管单。
  薪酬工单保留三件套（主张+证据 / 预核查 / 答复），事务单走通用事项字段（标题+说明）。
  列表按两层队列排序：大类主题（调班顶班>请假>离职>薪酬，特殊联系单列）→ 薪酬内部 P1–P3 → 提出时间。
  数据与移动端共享同一份 reactive 单例（salaryAgentTicketsStore），两边演示互通。
  分页走项目约定：usePager + TablePagination。
-->
<template>
  <div class="ticket-list-page">
    <h1>事务工单</h1>
    <p class="page-desc">
      员工在【人事服务】内提交、需要人事介入的全部事项。薪酬争议走到这里前已完成复核与预核查；
      其余四类事务由人事接受咨询后开聊天通道沟通。队列按大类主题排序：调班顶班 &gt; 请假 &gt; 离职 &gt; 薪酬（薪酬组内按 P1–P3），特殊联系单列。
    </p>

    <div class="filter-section">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="员工">
          <el-input v-model="filterForm.employee" placeholder="姓名或工号" clearable style="width: 140px;" />
        </el-form-item>
        <el-form-item label="场景">
          <el-select v-model="filterForm.scene" placeholder="全部" clearable style="width: 130px;">
            <el-option v-for="s in SCENES" :key="s.key" :label="s.label" :value="s.key" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="全部" clearable style="width: 120px;">
            <el-option label="待人事处理" value="pending" />
            <el-option label="处理中" value="processing" />
            <el-option label="已结案" value="closed" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="showSalaryFilters" label="优先级">
          <el-select v-model="filterForm.priority" placeholder="全部" clearable style="width: 120px;">
            <el-option label="P1 优先处理" value="P1" />
            <el-option label="P2 常规核实" value="P2" />
            <el-option label="P3 低优先" value="P3" />
          </el-select>
        </el-form-item>
        <el-form-item label="月份">
          <el-select v-model="filterForm.month" placeholder="全部" clearable style="width: 120px;">
            <el-option v-for="m in monthOptions" :key="m" :label="m" :value="m" />
          </el-select>
        </el-form-item>
      </el-form>
    </div>

    <div class="stat-strip">
      <span>全量 <b>{{ filteredRows.length }}</b> 单</span>
      <span>待处理 <b class="c-pending">{{ countByStatus('pending') }}</b></span>
      <span>处理中 <b class="c-processing">{{ countByStatus('processing') }}</b></span>
      <span>已结案 <b class="c-closed">{{ countByStatus('closed') }}</b></span>
      <span v-for="s in SCENES" :key="s.key" class="c-scene">{{ s.label }} <b>{{ countByScene(s.key) }}</b></span>
    </div>

    <el-table :data="pagedRows" border stripe size="small" style="width: 100%;" empty-text="暂无事项">
      <el-table-column prop="id" label="单号" width="128" fixed show-overflow-tooltip />
      <el-table-column label="员工" width="104" fixed>
        <template #default="{ row }">
          <div class="employee-cell">
            <div class="employee-name">{{ row.employeeName }}</div>
            <div class="employee-no">{{ row.employeeId }}</div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="场景" width="104">
        <template #default="{ row }">
          <el-tag :type="sceneTagType(row.scene)" size="small" effect="plain">{{ sceneLabel(row.scene) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="事项" min-width="200" show-overflow-tooltip>
        <template #default="{ row }">
          <span v-if="isSalary(row)">{{ row.salaryItem }} · {{ row.period }}</span>
          <span v-else>{{ row.title }}</span>
        </template>
      </el-table-column>
      <el-table-column label="主张 / 说明" min-width="180" show-overflow-tooltip>
        <template #default="{ row }">
          <span v-if="isSalary(row)">{{ disputeBrief(row) }}</span>
          <span v-else class="cell-content">{{ row.content }}</span>
        </template>
      </el-table-column>
      <el-table-column label="优先级" width="88">
        <template #default="{ row }">
          <el-tag v-if="isSalary(row) && row.priority" :type="tagTypeOfPriority(row.priority)" size="small" effect="plain">{{ row.priority }}</el-tag>
          <span v-else class="cell-dash">—</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="98">
        <template #default="{ row }">
          <el-tag :type="tagTypeOfStatus(row.status)" size="small" effect="plain">{{ statusLabel(row.status) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createdAt" label="提交时间" width="132" show-overflow-tooltip />
      <el-table-column label="操作" width="76" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="openDetail(row)">详情</el-button>
        </template>
      </el-table-column>
    </el-table>

    <TablePagination v-model:page="page" v-model:page-size="pageSize" :total="total" />

    <!-- 详情抽屉 -->
    <el-drawer v-model="drawer" title="详情" size="480px">
      <template v-if="cur">
        <div class="d-head">
          <div>
            <p class="d-item">{{ isSalary(cur) ? cur.salaryItem : cur.title }}</p>
            <p class="d-sub">{{ cur.id }} · {{ cur.employeeName }}（{{ cur.position }}）</p>
          </div>
          <el-tag :type="tagTypeOfStatus(cur.status)" effect="plain">{{ statusLabel(cur.status) }}</el-tag>
        </div>
        <p class="d-scene">
          <el-tag :type="sceneTagType(cur.scene)" size="small" effect="plain">{{ sceneLabel(cur.scene) }}</el-tag>
          <span v-if="isSalary(cur) && cur.priority" class="d-pr">
            <el-tag :type="tagTypeOfPriority(cur.priority)" size="small" effect="plain">{{ cur.priority }}</el-tag>
            {{ cur.priorityReason }}
          </span>
        </p>

        <!-- 薪酬：三件套 -->
        <template v-if="isSalary(cur)">
          <p class="d-label">员工主张与证据</p>
          <div class="d-nums">
            <div class="d-num"><span>员工认为</span><b>{{ fmtVal(cur.dispute.expected) }}</b></div>
            <div class="d-num"><span>系统核算</span><b>{{ fmtVal(cur.dispute.actual) }}</b></div>
          </div>
          <p class="d-reason">{{ cur.dispute.reason }}</p>
          <ul class="d-evi">
            <li v-for="(e, i) in cur.evidence" :key="i" :class="e.kind">
              {{ e.text || e.label }}
            </li>
          </ul>

          <p class="d-label">助手预核查报告</p>
          <ol class="d-steps">
            <li v-for="(s, i) in cur.recheck.steps" :key="i">{{ s }}</li>
          </ol>
        </template>

        <!-- 事务：通用事项 -->
        <template v-else>
          <p class="d-label">员工提交的说明</p>
          <p class="d-content">{{ cur.content }}</p>
          <p v-if="cur.leaveQuotaNote" class="d-label">假期与名额（Agent 已带出）</p>
          <p v-if="cur.leaveQuotaNote" class="d-quota">{{ cur.leaveQuotaNote }}</p>

          <p class="d-label">沟通通道（人事接受咨询后开启，仅限本单事由）</p>
          <div v-if="(cur.messages || []).length" class="d-chat">
            <div v-for="(m, i) in cur.messages" :key="i" class="chat-row" :class="m.from">
              <span class="chat-meta">{{ m.from === 'hr' ? '人事' : '员工' }} · {{ m.at }}</span>
              <p class="chat-text">{{ m.text }}</p>
            </div>
          </div>
          <p v-else class="d-no-reply">尚未开启沟通通道（人事接受咨询后开启）。</p>
        </template>

        <p class="d-label">处理结果</p>
        <p v-if="cur.reply" class="d-reply">
          <span class="d-reply-meta">{{ cur.reply.by }} · {{ cur.reply.at }}{{ cur.closeReason === 'done-24h' ? ' · 标记完成后 24h 自动关闭' : '' }}</span>
          {{ cur.reply.text }}
        </p>
        <p v-else class="d-no-reply">{{ cur.status === 'processing' ? '已接受咨询，沟通中。' : '等待人事处理。' }}</p>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import { usePager } from '../composables/usePager.js'
import TablePagination from '../components/TablePagination.vue'
import { statusLabel, sceneLabel, SCENES } from '../mock/salaryAgentTickets.js'
import { allTickets } from '../mock/salaryAgentTicketsStore.js'

const filterForm = reactive({
  employee: '',
  scene: '',
  status: '',
  priority: '',
  month: ''
})

const monthOptions = [...new Set(allTickets.value.map(t => t.createdAt.slice(0, 7)))]

/** 只有筛选到薪酬场景（或全部）时才显示薪酬优先级筛选 */
const showSalaryFilters = computed(() => !filterForm.scene || filterForm.scene === 'salary')

const isSalary = (t) => (t.scene || 'salary') === 'salary'

const filteredRows = computed(() => allTickets.value.filter(t => {
  if (filterForm.employee) {
    const q = filterForm.employee.trim()
    if (!t.employeeName.includes(q) && !t.employeeId.includes(q)) return false
  }
  if (filterForm.scene && (t.scene || 'salary') !== filterForm.scene) return false
  if (filterForm.status && t.status !== filterForm.status) return false
  if (filterForm.priority && t.priority !== filterForm.priority) return false
  if (filterForm.month && !t.createdAt.startsWith(filterForm.month)) return false
  return true
}))

const { page, pageSize, total, rows: pagedRows } = usePager(filteredRows)

const countByStatus = (s) => filteredRows.value.filter(t => t.status === s).length
const countByScene = (s) => filteredRows.value.filter(t => (t.scene || 'salary') === s).length

function disputeBrief (row) {
  const { expected, actual } = row.dispute
  const f = (v) => typeof v === 'number' ? `${v}元` : v
  return `${f(expected)} / ${f(actual)}`
}

function tagTypeOfPriority (p) {
  return { P1: 'danger', P2: 'warning', P3: 'info' }[p] || 'info'
}
function tagTypeOfStatus (s) {
  return { pending: 'danger', processing: 'warning', closed: 'info' }[s] || 'info'
}
function sceneTagType (s) {
  return { salary: 'danger', leave: 'warning', shift: 'success', resign: 'info', special: '' }[s] || ''
}

const drawer = ref(false)
const cur = ref(null)
function openDetail (row) { cur.value = row; drawer.value = true }

function fmtVal (v) { return typeof v === 'number' ? `${v} 元` : v }
</script>

<style scoped>
.ticket-list-page { padding: 20px 24px; }
h1 { font-size: 20px; font-weight: 500; color: #262626; margin: 0 0 6px; }
.page-desc { font-size: 12px; color: #8c8c8c; margin: 0 0 16px; line-height: 1.6; }

.filter-section { background: #fff; border-radius: 8px; padding: 14px 16px 0; margin-bottom: 12px; }
.filter-section .el-form-item { margin-bottom: 12px; }

.stat-strip { display: flex; flex-wrap: wrap; gap: 16px; font-size: 12px; color: #595959; margin-bottom: 10px; padding: 0 2px; }
.stat-strip b { font-weight: 500; color: #262626; }
.stat-strip .c-pending { color: #a40035; }
.stat-strip .c-processing { color: #854f0b; }
.stat-strip .c-closed { color: #5f5e5a; }
.stat-strip .c-scene b { color: #a40035; }

.employee-cell .employee-name { font-weight: 500; color: #262626; }
.employee-cell .employee-no { font-size: 11px; color: #bfbfbf; }
.cell-content { color: #595959; }
.cell-dash { color: #d9d9d9; }

/* 详情抽屉 */
.d-head { display: flex; align-items: flex-start; justify-content: space-between; }
.d-item { font-size: 17px; font-weight: 500; color: #262626; margin: 0; }
.d-sub { font-size: 12px; color: #bfbfbf; margin: 4px 0 0; }
.d-scene { font-size: 12px; color: #595959; display: flex; align-items: center; gap: 8px; margin: 12px 0 0; flex-wrap: wrap; }
.d-pr { display: inline-flex; align-items: center; gap: 6px; }
.d-label { font-size: 13px; font-weight: 500; color: #262626; margin: 18px 0 8px; }
.d-nums { display: flex; gap: 10px; }
.d-num { flex: 1; background: #fafafa; border-radius: 8px; padding: 10px 12px; }
.d-num span { display: block; font-size: 11px; color: #8c8c8c; margin-bottom: 4px; }
.d-num b { font-size: 15px; color: #262626; font-weight: 500; }
.d-reason { font-size: 12px; color: #595959; line-height: 1.7; margin: 10px 0 0; }
.d-evi { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
.d-evi li { font-size: 12px; color: #595959; background: #fafafa; border-radius: 8px; padding: 8px 12px; line-height: 1.6; }
.d-evi li.shot { border: 1px dashed #d9b3bd; background: #fff; }
.d-steps { margin: 0; padding-left: 20px; }
.d-steps li { font-size: 12px; color: #595959; line-height: 1.9; }
.d-content { font-size: 13px; color: #262626; background: #fafafa; border-radius: 8px; padding: 12px; line-height: 1.7; margin: 0; }
.d-quota { font-size: 12px; color: #854f0b; background: #faeeda; border-radius: 8px; padding: 10px 12px; line-height: 1.6; margin: 0; }
.d-chat { display: flex; flex-direction: column; gap: 10px; }
.chat-row { max-width: 88%; }
.chat-row.hr { align-self: flex-start; }
.chat-row.emp { align-self: flex-end; text-align: right; }
.chat-meta { font-size: 11px; color: #bfbfbf; }
.chat-text { margin: 4px 0 0; font-size: 13px; color: #262626; background: #fafafa; border-radius: 8px; padding: 10px 12px; line-height: 1.6; }
.chat-row.emp .chat-text { background: #fceff2; }
.d-reply { font-size: 13px; color: #262626; background: #fafafa; border-radius: 8px; padding: 12px; line-height: 1.7; margin: 0; }
.d-reply-meta { display: block; font-size: 11px; color: #8c8c8c; margin-bottom: 6px; }
.d-no-reply { font-size: 12px; color: #8c8c8c; margin: 0; }
</style>
