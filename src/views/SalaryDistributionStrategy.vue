<template>
  <div class="salary-calc-issuance">
    <el-tabs v-model="activeTab" class="page-tabs sci-tabs">
      <!-- ══════════ 页签一：薪酬发放策略 ══════════ -->
      <el-tab-pane label="薪酬发放策略" name="distribution">
        <div class="filter-bar">
          <el-input v-model="distSearch.keyword" placeholder="人才ID/姓名/策略名称" clearable class="w-keyword" />
          <el-select v-model="distSearch.type" placeholder="策略类型" clearable class="w-md dist-type-filter">
            <el-option v-for="t in DIST_TYPES" :key="t" :label="t" :value="t" />
          </el-select>
          <el-select v-model="distSearch.position" placeholder="岗位" clearable class="w-md">
            <el-option label="推拿师" value="推拿师" />
            <el-option label="客户经理" value="客户经理" />
            <el-option label="理疗师" value="理疗师" />
            <el-option label="测试岗位" value="测试岗位" />
          </el-select>
          <el-select v-model="distSearch.template" placeholder="岗位薪酬模板" clearable class="w-lg">
            <el-option v-for="t in distTemplates" :key="t" :label="t" :value="t" />
          </el-select>
          <el-button type="primary" @click="noop">搜索</el-button>
          <el-button @click="resetDist">重置</el-button>
        </div>

        <div class="toolbar">
          <el-dropdown trigger="click" @command="handleAddDist">
            <el-button type="primary">+ 新增发放策略</el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item v-for="t in DIST_TYPES" :key="t" :command="t">
                  {{ t }}策略
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          <span class="type-tip">类型为内部枚举：工资 / 常乐豆 / 补偿金，不支持新增类型</span>
        </div>

        <el-table :data="distRows" stripe class="data-table">
          <el-table-column prop="id" label="策略编号" min-width="180" />
          <el-table-column prop="type" label="策略类型" width="100" align="center">
            <template #default="{ row }">
              <el-tag size="small" :type="TYPE_TAG[row.type]" effect="plain">{{ row.type }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="策略名称" min-width="260" />
          <el-table-column prop="personCount" label="匹配人数" width="90" align="center" />
          <el-table-column prop="position" label="岗位" width="100" align="center" />
          <el-table-column prop="templateName" label="薪酬模板" min-width="170" />
          <el-table-column prop="validityPeriod" label="策略有效期" width="180" align="center" />
          <el-table-column prop="updateTime" label="更新时间" width="160" align="center" />
          <el-table-column label="操作" width="110" fixed="right" align="center">
            <template #default="{ row }">
              <el-button type="primary" size="small" link @click="goDetail(row)">详情</el-button>
              <el-button type="primary" size="small" link @click="goDetail(row, true)">编辑</el-button>
            </template>
          </el-table-column>
        </el-table>

        <TablePagination v-model:page="distPage.page" v-model:page-size="distPage.pageSize" :total="distFiltered.length" />
      </el-tab-pane>

      <!-- ══════════ 页签二：调整项发放策略 ══════════ -->
      <el-tab-pane label="调整项发放策略" name="adjust">
        <div class="filter-bar">
          <el-input v-model="adjSearch.keyword" placeholder="人才ID/姓名/策略名称" clearable class="w-keyword" />
          <el-button type="primary" @click="noop">搜索</el-button>
          <el-button @click="adjSearch.keyword = ''">重置</el-button>
        </div>

        <div class="toolbar">
          <el-button type="primary">+ 新增调整项发放策略</el-button>
        </div>

        <el-table :data="adjRows" stripe class="data-table">
          <el-table-column prop="id" label="策略编号" min-width="190" />
          <el-table-column prop="name" label="策略名称" min-width="180" />
          <el-table-column prop="personCount" label="匹配人数" width="90" align="center" />
          <el-table-column prop="position" label="匹配岗位" width="100" align="center" />
          <el-table-column prop="validityPeriod" label="策略有效期" width="180" align="center" />
          <el-table-column prop="updateTime" label="更新时间" width="170" align="center" />
          <el-table-column label="操作" width="110" fixed="right" align="center">
            <template #default>
              <el-button type="primary" size="small" link>详情</el-button>
              <el-button type="primary" size="small" link>编辑</el-button>
            </template>
          </el-table-column>
        </el-table>

        <TablePagination v-model:page="adjPage.page" v-model:page-size="adjPage.pageSize" :total="adjFiltered.length" />
      </el-tab-pane>

      <!-- ══════════ 页签三：薪酬重算策略 ══════════ -->
      <el-tab-pane label="薪酬重算策略" name="recalc">
        <div class="filter-bar recalc-filter">
          <div class="filter-fields">
            <div class="filter-line">
              <el-input v-model="recalcSearch.keyword" placeholder="人才ID/姓名/策略名称" clearable class="w-keyword" />
              <el-select v-model="recalcSearch.positionType" placeholder="岗位位置" clearable class="w-md">
                <el-option label="门店" value="store" />
                <el-option label="总部" value="hq" />
              </el-select>
              <el-select v-model="recalcSearch.position" placeholder="岗位" clearable class="w-md">
                <el-option label="推拿师" value="推拿师" />
                <el-option label="客户经理" value="客户经理" />
                <el-option label="理疗师" value="理疗师" />
              </el-select>
              <el-select v-model="recalcSearch.template" placeholder="岗位薪酬模板" clearable class="w-lg">
                <el-option v-for="t in recalcTemplates" :key="t" :label="t" :value="t" />
              </el-select>
            </div>
            <div class="filter-line">
              <el-select v-model="recalcSearch.status" placeholder="重算状态" clearable class="w-md">
                <el-option label="重算完成" value="done" />
                <el-option label="重算中" value="running" />
              </el-select>
            </div>
          </div>
          <div class="filter-actions">
            <el-button type="primary" @click="noop">搜索</el-button>
            <el-button @click="resetRecalc">重置</el-button>
          </div>
        </div>

        <div class="toolbar">
          <el-button type="primary">+ 新增薪酬重算策略</el-button>
        </div>

        <el-table :data="recalcRows" stripe class="data-table">
          <el-table-column prop="id" label="策略编号" min-width="180" />
          <el-table-column prop="status" label="状态" width="110" align="center">
            <template #default="{ row }">
              <el-tag size="small" :type="STATUS_TAG[row.status || '重算完成']" effect="plain">{{ row.status || '重算完成' }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="策略名称" min-width="160" />
          <el-table-column prop="personCount" label="重算人数" width="90" align="center" />
          <el-table-column prop="position" label="岗位" width="80" align="center" />
          <el-table-column prop="templateName" label="薪酬模板" min-width="120" align="center" />
          <el-table-column prop="createTime" label="创建时间" width="170" align="center" />
          <el-table-column label="操作" width="80" fixed="right" align="center">
            <template #default>
              <el-button type="primary" size="small" link>详情</el-button>
            </template>
          </el-table-column>
        </el-table>

        <TablePagination v-model:page="recalcPage.page" v-model:page-size="recalcPage.pageSize" :total="recalcFiltered.length" />
      </el-tab-pane>

      <!-- ══════════ 页签四：薪酬测算 ══════════ -->
      <el-tab-pane label="薪酬测算" name="estimate">
        <div class="filter-bar">
          <el-input v-model="estSearch.keyword" placeholder="人才ID/策略名称" clearable class="w-keyword" />
          <el-select v-model="estSearch.position" placeholder="岗位" clearable class="w-md">
            <el-option label="推拿师" value="推拿师" />
            <el-option label="客户经理" value="客户经理" />
          </el-select>
          <el-select v-model="estSearch.template" placeholder="岗位薪酬模板" clearable class="w-lg">
            <el-option v-for="t in estTemplates" :key="t" :label="t" :value="t" />
          </el-select>
          <el-select v-model="estSearch.status" placeholder="测算状态" clearable class="w-md">
            <el-option label="测算完成" value="done" />
            <el-option label="测算中" value="running" />
          </el-select>
          <div class="filter-actions inline">
            <el-button type="primary" plain @click="noop">搜索</el-button>
            <el-button type="primary">新增测算</el-button>
          </div>
        </div>

        <el-table :data="estRows" stripe class="data-table">
          <el-table-column prop="id" label="测算编号" min-width="170" />
          <el-table-column prop="strategyId" label="策略编号" width="110" align="center" />
          <el-table-column prop="name" label="策略名称" min-width="160" />
          <el-table-column prop="position" label="岗位" width="70" align="center" />
          <el-table-column prop="templateName" label="薪酬模板" min-width="170" />
          <el-table-column prop="validityPeriod" label="策略有效期" width="180" align="center" />
          <el-table-column prop="estimateTime" label="测算时间" width="180" align="center" />
          <el-table-column prop="status" label="测算状态" width="100" align="center">
            <template #default="{ row }">
              <el-tag size="small" :type="STATUS_TAG[row.status] || 'primary'" effect="plain">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="140" fixed="right" align="center">
            <template #default>
              <el-button type="primary" size="small" link>详情</el-button>
              <el-button type="primary" size="small" link>查看结果</el-button>
            </template>
          </el-table-column>
        </el-table>

        <TablePagination v-model:page="estPage.page" v-model:page-size="estPage.pageSize" :total="estFiltered.length" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import TablePagination from '../components/TablePagination.vue'
import { usePager } from '../composables/usePager'

const route = useRoute()
const router = useRouter()

// 页签跟着 ?tab 走，切页签写回地址栏，详情页返回能回到原页签
const activeTab = ref(route.query.tab || 'distribution')
watch(() => route.query.tab, (tab) => { if (tab && tab !== activeTab.value) activeTab.value = tab })
watch(activeTab, (tab) => {
  if (route.query.tab === tab) return
  router.replace({ query: { ...route.query, tab } })
})

const noop = () => {}

// 策略类型：内部枚举三选一，运营不能自定义添加
const DIST_TYPES = ['工资', '常乐豆', '补偿金']
const TYPE_TAG = { 工资: 'primary', 常乐豆: 'success', 补偿金: 'warning' }
// 重算 / 测算状态标签与「策略类型」同一套 el-tag plain 胶囊样式
const STATUS_TAG = { 重算完成: 'primary', 重算中: 'warning', 测算完成: 'primary', 测算中: 'warning' }

/* ─────────── 页签一：薪酬发放策略 ─────────── */
const distSearch = reactive({ keyword: '', type: '', position: '', template: '' })
const resetDist = () => { distSearch.keyword = ''; distSearch.type = ''; distSearch.position = ''; distSearch.template = '' }

const distList = ref([
  { id: 'TEST_STRATEGY_001', type: '补偿金', name: '离职补偿金发放策略', personCount: 0, position: '推拿师', templateName: '全职推拿师模板', validityPeriod: '长期有效', updateTime: '2026-12-04 11:18:18' },
  { id: '1109493788878145101', type: '常乐豆', name: '全职推拿师常乐豆发放策略', personCount: 1080, position: '推拿师', templateName: '全职推拿师模板', validityPeriod: '长期有效', updateTime: '2026-05-19 10:30:00' },
  { id: '1109493788878145102', type: '常乐豆', name: '全职客户经理常乐豆发放策略', personCount: 364, position: '客户经理', templateName: '全职客户经理模板', validityPeriod: '长期有效', updateTime: '2026-05-18 16:45:22' },
  { id: '1109493788878143501', type: '工资', name: '总部其他全职岗位发放策略', personCount: 48, position: '总部职能', templateName: '全职总部岗位模板', validityPeriod: '长期有效', updateTime: '2026-05-17 11:30:00' },
  { id: '1109493788878143490', type: '工资', name: '全职客户经理发放策略', personCount: 364, position: '客户经理', templateName: '全职客户经理模板', validityPeriod: '2026-01-01 - 2026-12-31', updateTime: '2026-05-18 16:45:22' },
  { id: '1109493788878143488', type: '工资', name: '兼职推拿师发放策略（无常乐豆）', personCount: 54, position: '推拿师', templateName: '兼职推拿师模板', validityPeriod: '长期有效', updateTime: '2026-05-20 14:52:13' },
  { id: '1109493788878143491', type: '工资', name: '非全日制推拿师发放策略（没有常乐豆）', personCount: 86, position: '推拿师', templateName: '非全日制推拿师模板', validityPeriod: '长期有效', updateTime: '2026-05-21 09:15:30' },
  { id: '1109493788878143500', type: '工资', name: '全职推拿师发放策略（v3没有营销折扣获豆和回头客补贴）', personCount: 606, position: '推拿师', templateName: '全职推拿师模板', validityPeriod: '长期有效', updateTime: '2026-05-19 10:32:00' },
  { id: '1109493788878143489', type: '工资', name: '全职推拿师发放策略（v1和v2具有营销折扣获豆和回头客补贴）', personCount: 1080, position: '推拿师', templateName: '全职推拿师模板', validityPeriod: '长期有效', updateTime: '2026-05-19 10:30:00' }
])

const distFiltered = computed(() => distList.value.filter(row =>
  (!distSearch.keyword || row.name.includes(distSearch.keyword) || row.id.includes(distSearch.keyword) || row.type.includes(distSearch.keyword)) &&
  (!distSearch.type || row.type === distSearch.type) &&
  (!distSearch.position || row.position === distSearch.position) &&
  (!distSearch.template || row.templateName === distSearch.template)
))
const distPage = reactive({ page: 1, pageSize: 10 })
const { rows: distRows } = usePager(distFiltered)

const distTemplates = computed(() => [...new Set(distList.value.map(r => r.templateName))])

const handleAddDist = (type) => {
  const id = `NEW_${type}_001`
  if (!distList.value.some(r => r.id === id)) {
    distList.value.unshift({
      id,
      type,
      name: `新增${type}策略`,
      personCount: 0,
      position: '推拿师',
      templateName: '全职推拿师模板',
      validityPeriod: '长期有效',
      updateTime: '2026-12-16 18:00:00'
    })
  }
  distPage.page = 1
  const target = distList.value.find(r => r.id === id)
  goDetail(target, true)
}

const goDetail = (row, edit = false) => {
  router.push({ name: 'salary-distribution-strategy-detail', params: { id: row.id }, query: { ...(edit ? { mode: 'edit' } : {}), ...(String(row.id).startsWith('NEW_') ? { type: row.type } : {}) } })
}

/* ─────────── 页签二：调整项发放策略 ─────────── */
const adjSearch = reactive({ keyword: '' })
const adjList = ref([
  { id: '1124451555412582400', name: '全职保留获豆120', personCount: 4, position: '理疗师', validityPeriod: '2026-06-01 - 2026-07-31', updateTime: '2026-06-30 21:29:10' },
  { id: '1124202746205960576', name: '全职保留获豆150', personCount: 3, position: '理疗师', validityPeriod: '2026-06-01 - 2026-07-31', updateTime: '2026-06-29 17:23:13' }
])
const adjFiltered = computed(() => adjList.value.filter(row =>
  !adjSearch.keyword || row.name.includes(adjSearch.keyword) || row.id.includes(adjSearch.keyword)
))
const adjPage = reactive({ page: 1, pageSize: 10 })
const { rows: adjRows } = usePager(adjFiltered)

/* ─────────── 页签三：薪酬重算策略 ─────────── */
const recalcSearch = reactive({ keyword: '', positionType: '', position: '', template: '', status: '' })
const resetRecalc = () => {
  recalcSearch.keyword = ''
  recalcSearch.positionType = ''
  recalcSearch.position = ''
  recalcSearch.template = ''
  recalcSearch.status = ''
}

const recalcList = ref([
  { id: '1129100757045706752', name: '郑金孟2', personCount: 1, position: '/', templateName: '/', createTime: '2026-07-13 17:23:33' },
  { id: '1129100677366513664', name: '郑金孟1', personCount: 1, position: '/', templateName: '/', createTime: '2026-07-13 17:23:13' },
  { id: '1129072976589062144', name: '44算第二次', personCount: 7, position: '/', templateName: '/', createTime: '2026-07-13 15:33:11' },
  { id: '1129072500703303004', name: '非全日制44 重算第一次', personCount: 1, position: '/', templateName: '/', createTime: '2026-07-13 15:31:16' },
  { id: '1127277717562224640', name: '陈玉', personCount: 1, position: '/', templateName: '/', createTime: '2026-07-08 16:39:23' },
  { id: '1127271684644681728', name: '6月客户经理2', personCount: 400, position: '/', templateName: '/', createTime: '2026-07-08 16:20:37' },
  { id: '1127256728837189632', name: '11', personCount: 1, position: '/', templateName: '/', createTime: '2026-07-08 15:15:59' },
  { id: '1127207212138262528', name: '6月客户经理', personCount: 400, position: '/', templateName: '/', createTime: '2026-07-08 12:09:23' },
  { id: '1126935772369416192', name: '陈4', personCount: 1, position: '/', templateName: '/', createTime: '2026-07-07 18:00:43' },
  { id: '1126910330797547520', name: '44算第一次', personCount: 7, position: '/', templateName: '/', createTime: '2026-07-07 10:22:05' },
  { id: '1126884366251789312', name: '5月理疗师重算', personCount: 213, position: '/', templateName: '/', createTime: '2026-07-06 14:47:31' },
  { id: '1126865160100151296', name: '李2', personCount: 1, position: '/', templateName: '/', createTime: '2026-07-06 09:31:48' },
  { id: '1126855124491710464', name: '5月客户经理重算', personCount: 364, position: '/', templateName: '/', createTime: '2026-07-05 16:52:19' },
  { id: '1126833956192735232', name: '陈3', personCount: 1, position: '/', templateName: '/', createTime: '2026-07-05 11:08:42' },
  { id: '1126793826438705152', name: '6月非全日收入40 重算', personCount: 671, position: '/', templateName: '/', createTime: '2026-07-04 15:26:10' },
  { id: '1126753817430934528', name: '王5', personCount: 1, position: '/', templateName: '/', createTime: '2026-07-04 10:14:37' },
  { id: '1126732560955625472', name: '6月全日基础提成24 重算', personCount: 9, position: '/', templateName: '/', createTime: '2026-07-03 17:41:56' },
  { id: '1126699337014312960', name: '赵8', personCount: 1, position: '/', templateName: '/', createTime: '2026-07-03 09:27:12' },
  { id: '1126653837488803840', name: '离职补发重算', personCount: 3, position: '/', templateName: '/', createTime: '2026-07-02 16:05:28' },
  { id: '1126612953540571136', name: '周9', personCount: 1, position: '/', templateName: '/', createTime: '2026-07-02 09:46:53' }
])

const recalcFiltered = computed(() => recalcList.value.filter(row =>
  (!recalcSearch.keyword || row.name.includes(recalcSearch.keyword) || row.id.includes(recalcSearch.keyword)) &&
  (!recalcSearch.status || recalcSearch.status === 'done')
))
const recalcPage = reactive({ page: 1, pageSize: 10 })
const { rows: recalcRows } = usePager(recalcFiltered)

const recalcTemplates = ref([
  '非全日推拿师收入40', '非全日推拿师收入42', '全日推拿师基础产量提豆', '客户经理收入'
])

/* ─────────── 页签四：薪酬测算 ─────────── */
const estSearch = reactive({ keyword: '', position: '', template: '', status: '' })
const estList = ref([
  { id: 'TEST1783912594431', strategyId: 'BUSINESS', name: '非全日制收入40 V6', position: '/', templateName: '非全日制推拿师收入40', validityPeriod: '2026-07-01-2027-08-31', estimateTime: '2026-07-13T11:24:50', status: '测算完成' },
  { id: 'TEST1782206238082', strategyId: 'BUSINESS', name: '兼职推拿师收入发放 V30', position: '/', templateName: '兼职推拿师收入47', validityPeriod: '2026-04-07-null', estimateTime: '2026-06-23T17:17:48', status: '测算完成' },
  { id: 'TEST1781766180145', strategyId: 'BUSINESS', name: '兼职推拿师收入发放 V28', position: '/', templateName: '兼职推拿师收入47', validityPeriod: '2026-04-07-null', estimateTime: '2026-06-18T15:03:29', status: '测算完成' },
  { id: 'TEST1781764874500', strategyId: 'BUSINESS', name: '兼职推拿师收入发放 V28', position: '/', templateName: '兼职推拿师收入47', validityPeriod: '2026-04-07-null', estimateTime: '2026-06-18T14:41:41', status: '测算完成' },
  { id: 'TEST1781000156986', strategyId: 'BUSINESS', name: '兼职推拿师收入发放 V28', position: '/', templateName: '兼职推拿师收入47', validityPeriod: '2026-04-07-null', estimateTime: '2026-06-09T16:16:01', status: '测算完成' },
  { id: 'TEST178064847332', strategyId: 'BUSINESS', name: '全职推拿师提成 V80', position: '/', templateName: '全职推拿师提成加班补贴常乐豆', validityPeriod: '2026-03-01-2026-04-30', estimateTime: '2026-06-05T17:28:30', status: '测算完成' },
  { id: 'TEST178033721414', strategyId: 'BUSINESS', name: '客户经理收入 V31', position: '/', templateName: '客户经理收入', validityPeriod: '2026-04-1--null', estimateTime: '2026-06-05T14:25:59', status: '测算完成' },
  { id: 'TEST178335079699', strategyId: 'BUSINESS', name: '兼职推拿师收入发放 V28', position: '/', templateName: '兼职推拿师收入47', validityPeriod: '2026-04-07-null', estimateTime: '2026-05-21T11:44:58', status: '测算完成' },
  { id: 'TEST178345773599', strategyId: 'BUSINESS', name: '兼职推拿师收入发放 V28', position: '/', templateName: '兼职推拿师收入47', validityPeriod: '2026-04-07-null', estimateTime: '2026-05-21T11:36:44', status: '测算完成' },
  { id: 'TEST177265109375', strategyId: 'BUSINESS', name: '兼职推拿师收入发放 V28', position: '/', templateName: '兼职推拿师收入47', validityPeriod: '2026-04-07-null', estimateTime: '2026-05-20T16:19:57', status: '测算完成' },
  { id: 'TEST1771899447231', strategyId: 'BUSINESS', name: '非全日收入50 测算', position: '/', templateName: '非全日推拿师收入50', validityPeriod: '2026-07-01-2027-08-31', estimateTime: '2026-05-15T10:32:18', status: '测算完成' },
  { id: 'TEST1771545246808', strategyId: 'BUSINESS', name: '全职推拿师提成 V79', position: '/', templateName: '全职推拿师提成加班补贴常乐豆', validityPeriod: '2026-03-01-2026-04-30', estimateTime: '2026-05-12T15:47:02', status: '测算完成' },
  { id: 'TEST1770864521107', strategyId: 'BUSINESS', name: '客户经理收入 V30', position: '/', templateName: '客户经理收入', validityPeriod: '2026-04-1--null', estimateTime: '2026-05-08T09:21:44', status: '测算完成' },
  { id: 'TEST1770117548332', strategyId: 'BUSINESS', name: '兼职推拿师收入发放 V27', position: '/', templateName: '兼职推拿师收入47', validityPeriod: '2026-04-07-null', estimateTime: '2026-04-30T18:05:27', status: '测算完成' },
  { id: 'TEST1769542366401', strategyId: 'BUSINESS', name: '非全日收入42 测算', position: '/', templateName: '非全日推拿师收入42', validityPeriod: '2026-07-01-2028-07-31', estimateTime: '2026-04-25T11:12:39', status: '测算完成' }
])

const estFiltered = computed(() => estList.value.filter(row =>
  (!estSearch.keyword || row.name.includes(estSearch.keyword) || row.id.includes(estSearch.keyword)) &&
  (!estSearch.position || row.position === estSearch.position) &&
  (!estSearch.template || row.templateName === estSearch.template) &&
  (!estSearch.status || row.status === '测算完成')
))
const estPage = reactive({ page: 1, pageSize: 10 })
const { rows: estRows } = usePager(estFiltered)

const estTemplates = computed(() => [...new Set(estList.value.map(r => r.templateName))])
</script>

<style scoped>
.salary-calc-issuance {
  padding: 4px 20px 24px;
  background-color: hsl(var(--background));
  border-radius: 8px;
}

/* 筛选区 */
.filter-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 4px 0 16px;
}
.filter-bar .w-keyword { width: 220px; }
.filter-bar .w-md { width: 160px; }
.filter-bar .w-lg { width: 200px; }
.filter-actions { display: flex; flex-direction: column; gap: 10px; }
.filter-actions.inline { flex-direction: row; margin-left: auto; }
.filter-actions.inline :deep(.el-button + .el-button) { margin-left: 0; }

/* 重算策略筛选：两行字段 + 右侧竖排按钮 */
.recalc-filter { align-items: flex-start; }
.recalc-filter .filter-fields { flex: 1; display: flex; flex-direction: column; gap: 12px; }
.recalc-filter .filter-line { display: flex; gap: 12px; }
.recalc-filter .filter-actions { margin-left: 12px; }
.recalc-filter .filter-actions :deep(.el-button) { width: 72px; margin-left: 0; }

/* 工具条 */
.toolbar {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

/* 状态标签已统一走 el-tag（与「策略类型」列一致） */
.data-table {
  width: 100%;
}

.toolbar {
  gap: 12px;
}

.type-tip {
  font-size: 12px;
  color: hsl(var(--muted-foreground));
}
</style>
