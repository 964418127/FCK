<template>
  <div class="personnel-salary-detail">
    <div class="page-header">
      <h1>人员薪酬明细</h1>
      <p class="tip">按【单据类型】分行查看同一人员同月的工资单 / 常乐豆结算单 / 离职补偿金单明细，支持按维度筛选并发起重算或测算</p>
    </div>

    <div class="content-section">
      <!-- 筛选区 -->
      <div class="search-section">
        <el-form :inline="true" :model="searchForm" class="demo-form-inline">
          <el-form-item label="人员工号">
            <el-input v-model="searchForm.employeeNo" placeholder="人员工号搜索" clearable style="width: 150px;" />
          </el-form-item>
          <el-form-item label="姓名">
            <el-input v-model="searchForm.name" placeholder="姓名搜索" clearable style="width: 150px;" />
          </el-form-item>
          <el-form-item label="岗位">
            <el-select v-model="searchForm.position" placeholder="岗位" clearable style="width: 130px;">
              <el-option label="调理师" value="调理师" />
              <el-option label="推拿师" value="推拿师" />
              <el-option label="理疗师" value="理疗师" />
              <el-option label="客户经理" value="客户经理" />
            </el-select>
          </el-form-item>
          <el-form-item label="单据类型">
            <el-select v-model="searchForm.billType" placeholder="单据类型" clearable style="width: 130px;">
              <el-option v-for="t in BILL_TYPES" :key="t" :label="t" :value="t" />
            </el-select>
          </el-form-item>
          <el-form-item label="城市">
            <el-input v-model="searchForm.city" placeholder="城市搜索" clearable style="width: 140px;" />
          </el-form-item>
          <el-form-item label="门店">
            <el-input v-model="searchForm.store" placeholder="门店搜索" clearable style="width: 140px;" />
          </el-form-item>
          <el-form-item label="合同主体">
            <el-input v-model="searchForm.cooperateEntity" placeholder="合同主体搜索" clearable style="width: 180px;" />
          </el-form-item>
          <el-form-item label="日期">
            <el-date-picker
              v-model="searchForm.dateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD"
              style="width: 240px;"
            />
          </el-form-item>
          <el-form-item label="计算日期">
            <el-date-picker
              v-model="searchForm.calcDate"
              type="date"
              placeholder="计算日期"
              value-format="YYYY-MM-DD"
              style="width: 140px;"
            />
          </el-form-item>
        </el-form>

        <div class="search-actions">
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
          <el-button type="primary" @click="handleExport">导出</el-button>
        </div>
      </div>

      <!-- 表格 -->
      <el-table :data="filteredList" stripe style="width: 100%; margin-top: 12px;">
        <el-table-column prop="talentId" label="人才ID" min-width="170" />
        <el-table-column prop="cityCode" label="城市编码" width="90" align="center" />
        <el-table-column prop="cityName" label="城市名称" width="100" />
        <el-table-column prop="storeCode" label="门店编码" width="110" align="center" />
        <el-table-column prop="storeName" label="门店名称" min-width="150" />
        <el-table-column prop="cooperateEntity" label="合同主体" min-width="180" />
        <el-table-column prop="employeeNo" label="工号" width="100" align="center" />
        <el-table-column label="姓名" width="140">
          <template #default="{ row }">
            <span>{{ row.name }}</span>
            <el-tag v-if="row.status === 'left'" size="small" type="info" effect="plain" class="left-tag">离职</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="position" label="岗位" width="90" />
        <el-table-column prop="cooperateType" label="合作类型" width="90" />
        <el-table-column label="单据类型" width="110" align="center">
          <template #default="{ row }">
            <el-tag size="small" :type="BILL_TAG[row.billType]" effect="plain">{{ row.billType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="单据" min-width="210">
          <template #default="{ row }">
            <!-- 工资单：展示收入口径与金额 -->
            <template v-if="row.billType === '工资单'">
              <span v-if="row.weekIncome === 0" class="text-muted">/</span>
              <a v-else class="cell-link" @click="handleViewPayroll(row)">
                {{ row.payrollLabel || `第四周收入：${row.weekIncome}` }}
              </a>
            </template>
            <!-- 常乐豆单：展示结算单号 -->
            <template v-else-if="row.billType === '常乐豆单'">
              <span v-if="!row.beanBillNo" class="text-muted">/</span>
              <a v-else class="cell-link" @click="handleViewBeanBill(row)">
                {{ row.beanBillNo }}
              </a>
            </template>
            <!-- 补偿金单：金额显示在【单据】列 -->
            <template v-else>
              <a class="cell-link" @click="handleViewCompensation(row)">
                补偿金：¥ {{ row.compSubtotal.toFixed(2) }}
              </a>
            </template>
          </template>
        </el-table-column>
        <el-table-column label="收入小计" width="110" align="right">
          <template #default="{ row }">
            <span v-if="row.billType !== '工资单' || !row.incomeSubtotal" class="text-muted">/</span>
            <span v-else>¥ {{ row.incomeSubtotal.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="常乐豆小计" width="110" align="right">
          <template #default="{ row }">
            <span v-if="row.billType !== '常乐豆单' || !row.beanSubtotal" class="text-muted">/</span>
            <span v-else>¥ {{ row.beanSubtotal.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column width="130" align="right">
          <template #header>
            <el-tooltip content="同一人同月：工资单 + 常乐豆结算单；补偿金单独立一行，不并入" placement="top">
              <span class="th-tip">收入合计</span>
            </el-tooltip>
          </template>
          <template #default="{ row }">
            <span v-if="!row.showTotal || !row.total" class="text-muted">/</span>
            <span v-else class="cell-total">¥ {{ row.total.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="薪酬周期" width="200" align="center">
          <template #default="{ row }">
            <span>{{ row.salaryPeriod }}</span>
          </template>
        </el-table-column>
        <el-table-column label="计算时间" width="130" align="center">
          <template #default="{ row }">
            <span>{{ row.calcTime }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="140" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link @click="handleRecalculate(row)">重算</el-button>
            <el-button type="primary" size="small" link @click="handleEstimate(row)">测算</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="pagination.currentPage"
          v-model:page-size="pagination.pageSize"
          :total="filteredList.length"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next"
          background
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

// ==================== 路由 ====================
const router = useRouter()

const BILL_TYPES = ['工资单', '常乐豆单', '补偿金单']
const BILL_TAG = { 工资单: 'primary', 常乐豆单: 'success', 补偿金单: 'warning' }

// ==================== 搜索表单 ====================
const searchForm = reactive({
  employeeNo: '',
  name: '',
  position: '',
  billType: '',
  city: '',
  store: '',
  cooperateEntity: '',
  dateRange: [],
  calcDate: ''
})

// ==================== 源数据：按人一条（含各类单据） ====================
// 一行 = 同一人同月的一类单据：有几种单据就拆成几行（工资单 + 补偿金单 → 2 行）
const sourceRecords = ref([
  {
    talentId: '1061406619331489792',
    cityCode: '028',
    cityName: '成都市',
    storeCode: '102095',
    storeName: '悠方店',
    cooperateEntity: '成都悠方健康管理有限公司',
    employeeNo: '135161',
    name: '王苏茂',
    position: '调理师',
    cooperateType: '兼职',
    weekIncome: 0,
    incomeSubtotal: 0,
    beanBillNo: '',
    beanSubtotal: 0,
    total: 0,
    salaryPeriod: '2026-05-22 至 2026-05-31',
    calcTime: '2026-06-01'
  },
  {
    talentId: '1212838329036805',
    cityCode: '028',
    cityName: '成都市',
    storeCode: '102046',
    storeName: '大悦城店',
    cooperateEntity: '成都大悦城健康管理有限公司',
    employeeNo: '134922',
    name: '喻亮',
    position: '调理师',
    cooperateType: '兼职',
    weekIncome: 3393.34,
    incomeSubtotal: 3393.34,
    beanBillNo: 'CLD20260531000188',
    beanSubtotal: 320.5,
    total: 3713.84,
    salaryPeriod: '2026-05-22 至 2026-05-31',
    calcTime: '2026-06-01'
  },
  {
    talentId: '1064155839708086272',
    cityCode: '028',
    cityName: '成都市',
    storeCode: '102044',
    storeName: '成都来福士店',
    cooperateEntity: '成都来福士健康管理有限公司',
    employeeNo: '135158',
    name: '邓佳伟',
    position: '调理师',
    cooperateType: '兼职',
    weekIncome: 0,
    incomeSubtotal: 0,
    beanBillNo: '',
    beanSubtotal: 0,
    total: 0,
    salaryPeriod: '2026-05-22 至 2026-05-31',
    calcTime: '2026-06-01'
  },
  {
    talentId: '1070735400655233024',
    cityCode: '023',
    cityName: '重庆市',
    storeCode: '102118',
    storeName: '龙湖源著天街店',
    cooperateEntity: '重庆龙湖源著健康管理有限公司',
    employeeNo: '135212',
    name: '彭仕伟',
    position: '调理师',
    cooperateType: '兼职',
    weekIncome: 224.66,
    incomeSubtotal: 224.66,
    beanBillNo: '',
    beanSubtotal: 0,
    total: 224.66,
    salaryPeriod: '2026-05-22 至 2026-05-31',
    calcTime: '2026-06-01'
  },
  {
    talentId: '1028039552263589888',
    cityCode: '010',
    cityName: '北京市',
    storeCode: '102349',
    storeName: '正大中心',
    cooperateEntity: '北京正大中心健康管理有限公司',
    employeeNo: '134870',
    name: '徐志佳',
    position: '调理师',
    cooperateType: '兼职',
    weekIncome: 3980.37,
    incomeSubtotal: 3980.37,
    beanBillNo: '',
    beanSubtotal: 0,
    total: 3980.37,
    salaryPeriod: '2026-05-22 至 2026-05-31',
    calcTime: '2026-06-01'
  },
  {
    talentId: '1061973675184828416',
    cityCode: '028',
    cityName: '成都市',
    storeCode: '102101',
    storeName: '汇锦街店',
    cooperateEntity: '成都汇锦街健康管理有限公司',
    employeeNo: '135171',
    name: '彭怀翼',
    position: '调理师',
    cooperateType: '兼职',
    weekIncome: 0,
    incomeSubtotal: 0,
    beanBillNo: '',
    beanSubtotal: 0,
    total: 0,
    salaryPeriod: '2026-05-22 至 2026-05-31',
    calcTime: '2026-06-01'
  },
  {
    talentId: '1064962767329767424',
    cityCode: '0755',
    cityName: '深圳市',
    storeCode: '102113',
    storeName: '深圳来福士店',
    cooperateEntity: '深圳来福士健康管理有限公司',
    employeeNo: '135186',
    name: '龙攀峰',
    position: '调理师',
    cooperateType: '兼职',
    weekIncome: 89.7,
    incomeSubtotal: 89.7,
    beanBillNo: '',
    beanSubtotal: 0,
    total: 89.7,
    salaryPeriod: '2026-05-22 至 2026-05-31',
    calcTime: '2026-06-01'
  },
  {
    talentId: '1069198314722365440',
    cityCode: '023',
    cityName: '重庆市',
    storeCode: '102108',
    storeName: '嘉州SKLP店（原新光天地店）',
    cooperateEntity: '重庆嘉州新光天地健康管理有限公司',
    employeeNo: '135164',
    name: '岳伦松',
    position: '调理师',
    cooperateType: '兼职',
    weekIncome: 0,
    incomeSubtotal: 0,
    beanBillNo: '',
    beanSubtotal: 0,
    total: 0,
    salaryPeriod: '2026-05-22 至 2026-05-31',
    calcTime: '2026-06-01'
  },
  {
    talentId: '1083705288733966336',
    cityCode: '028',
    cityName: '成都市',
    storeCode: '102128',
    storeName: '成都龙湖滨江天街店',
    cooperateEntity: '成都龙湖滨江健康管理有限公司',
    employeeNo: '135301',
    name: '郭海龙',
    position: '调理师',
    cooperateType: '兼职',
    weekIncome: 0,
    incomeSubtotal: 0,
    beanBillNo: '',
    beanSubtotal: 0,
    total: 0,
    salaryPeriod: '2026-05-22 至 2026-05-31',
    calcTime: '2026-06-01'
  },
  {
    talentId: '1070273568123195393',
    cityCode: '028',
    cityName: '成都市',
    storeCode: '102106',
    storeName: '成都环球中心店',
    cooperateEntity: '成都环球中心健康管理有限公司',
    employeeNo: '135219',
    name: '候窬珊',
    position: '调理师',
    cooperateType: '兼职',
    weekIncome: 0,
    incomeSubtotal: 0,
    beanBillNo: '',
    beanSubtotal: 0,
    total: 0,
    salaryPeriod: '2026-05-22 至 2026-05-31',
    calcTime: '2026-06-01'
  },
  {
    talentId: '1092198374617003520',
    cityCode: '010',
    cityName: '北京市',
    storeCode: '102087',
    storeName: '凤凰汇',
    cooperateEntity: '北京凤凰汇健康管理有限公司',
    employeeNo: 'TL2203',
    name: '欧跃',
    position: '客户经理',
    cooperateType: '全职',
    status: 'left',
    weekIncome: 3860.0,
    payrollLabel: '月度收入：3,860.00',
    incomeSubtotal: 3860.0,
    beanBillNo: '',
    beanSubtotal: 0,
    compBillNo: '1118020941003720018',
    compSubtotal: 1293.0,
    total: 3860.0,
    salaryPeriod: '2026-10-01 至 2026-10-31',
    calcTime: '2026-11-05'
  },
  {
    talentId: '1089374461552033792',
    cityCode: '020',
    cityName: '广州市',
    storeCode: '102155',
    storeName: '君超广场',
    cooperateEntity: '广州君超健康管理有限公司',
    employeeNo: 'TL2204',
    name: '余晏慧',
    position: '客户经理',
    cooperateType: '全职',
    status: 'left',
    weekIncome: 2540.0,
    payrollLabel: '月度收入：2,540.00',
    incomeSubtotal: 2540.0,
    beanBillNo: '',
    beanSubtotal: 0,
    compBillNo: '1118020941003720019',
    compSubtotal: 1010.0,
    total: 2540.0,
    salaryPeriod: '2026-10-01 至 2026-10-31',
    calcTime: '2026-11-05'
  }
])

// 同一人同月多类单据拆行：每类单据一行，同员工相邻
// 收入合计 = 工资单 + 常乐豆结算单（两类合并口径），落在该人本月最后一个合并类单据行上
const tableData = computed(() => sourceRecords.value.flatMap(r => {
  const rows = []
  const hasPayroll = r.weekIncome > 0 || (!r.beanBillNo && !r.compBillNo)
  if (hasPayroll) {
    rows.push({
      ...r,
      rowKey: `${r.talentId}-payroll`,
      billType: '工资单',
      billNo: `demo-${r.talentId || r.employeeNo}`
    })
  }
  if (r.beanBillNo) {
    rows.push({
      ...r,
      rowKey: `${r.talentId}-bean`,
      billType: '常乐豆单',
      billNo: r.beanBillNo
    })
  }
  // 合并类（工资 / 常乐豆）的最后一行承载「收入合计」；补偿金单不并入
  const mergedRows = rows.filter(x => x.billType !== '补偿金单')
  if (mergedRows.length) mergedRows[mergedRows.length - 1].showTotal = true
  if (r.compBillNo) {
    rows.push({
      ...r,
      rowKey: `${r.talentId}-comp`,
      billType: '补偿金单',
      billNo: r.compBillNo,
      showTotal: false
    })
  }
  return rows
}))

// ==================== 过滤 ====================
const filteredList = computed(() => {
  const kw = searchForm
  return tableData.value.filter(row => {
    if (kw.employeeNo && !row.employeeNo.includes(kw.employeeNo)) return false
    if (kw.name && !row.name.includes(kw.name)) return false
    if (kw.position && row.position !== kw.position) return false
    if (kw.billType && row.billType !== kw.billType) return false
    if (kw.city && !row.cityName.includes(kw.city) && !row.cityCode.includes(kw.city)) return false
    if (kw.store && !row.storeName.includes(kw.store) && !row.storeCode.includes(kw.store)) return false
    if (kw.cooperateEntity && !row.cooperateEntity.includes(kw.cooperateEntity)) return false
    return true
  })
})

// ==================== 分页 ====================
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})
pagination.total = tableData.value.length

// ==================== 操作 ====================
const handleSearch = () => {
  pagination.total = filteredList.value.length
  pagination.currentPage = 1
  ElMessage.success(`已搜索到 ${filteredList.value.length} 条单据记录`)
}

const handleReset = () => {
  searchForm.employeeNo = ''
  searchForm.name = ''
  searchForm.position = ''
  searchForm.billType = ''
  searchForm.city = ''
  searchForm.store = ''
  searchForm.cooperateEntity = ''
  searchForm.dateRange = []
  searchForm.calcDate = ''
  pagination.total = tableData.value.length
  pagination.currentPage = 1
}

const handleExport = () => {
  ElMessageBox.confirm(
    `确定导出当前 ${filteredList.value.length} 条人员薪酬单据记录？`,
    '导出确认',
    { confirmButtonText: '确定导出', cancelButtonText: '取消', type: 'warning' }
  ).then(() => {
    ElMessage.success('导出任务已提交，请稍后在下载中心查看')
  }).catch(() => {})
}

const handleViewPayroll = (row) => {
  router.push({ name: 'personnel-salary-bill-detail', params: { billNo: row.billNo } })
}

const handleViewBeanBill = (row) => {
  ElMessage.info(`查看 ${row.name} 常乐豆结算单 ${row.billNo}`)
}

const handleViewCompensation = (row) => {
  router.push({
    name: 'personnel-salary-bill-detail',
    params: { billNo: row.billNo },
    query: { type: 'comp' }
  })
}

const handleRecalculate = (row) => {
  const label = row.billType === '补偿金单' ? '补偿金单' : '工资单'
  ElMessageBox.confirm(
    `确定对 ${row.name}（${row.storeName}）的${label}发起重算？`,
    '发起重算',
    { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' }
  ).then(() => {
    ElMessage.success('重算任务已发起')
  }).catch(() => {})
}

const handleEstimate = (row) => {
  ElMessage.info(`正在打开 ${row.name} 的${row.billType}测算面板`)
}
</script>

<style scoped>
.personnel-salary-detail {
  padding: 20px 0;
}

.page-header h1 {
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 8px 0;
  color: hsl(var(--foreground));
}

.page-header .tip {
  color: hsl(var(--muted-foreground));
  font-size: 14px;
  margin: 0;
}

.content-section {
  background: hsl(var(--background));
  border-radius: 8px;
  padding: 20px;
  box-shadow: var(--shadow-sm);
  margin-top: 16px;
}

.search-section {
  padding-bottom: 16px;
  border-bottom: 1px solid hsl(var(--border));
}

.search-actions {
  margin-top: 4px;
  display: flex;
  gap: 8px;
}

.text-muted {
  color: #c0c4cc;
}

.cell-link {
  color: #a40035;
  cursor: pointer;
  text-decoration: none;
  font-weight: 500;
}

.cell-link:hover {
  text-decoration: underline;
}

.cell-total {
  color: #a40035;
  font-weight: 600;
}

.left-tag {
  margin-left: 6px;
  transform: scale(0.85);
  transform-origin: left center;
}

.th-tip {
  border-bottom: 1px dashed hsl(var(--muted-foreground) / 0.6);
  cursor: help;
}

.pagination-wrapper {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>
