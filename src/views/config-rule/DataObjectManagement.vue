<template>
  <div class="data-object-management">
    <!-- 筛选区 -->
    <div class="filter-bar">
      <el-input
        v-model="search.keyword"
        placeholder="数据对象编号/名称"
        clearable
        class="w-keyword"
        @keyup.enter="handleSearch"
      />
      <el-select v-model="search.type" placeholder="数据对象类型" clearable class="w-md">
        <el-option v-for="t in OBJECT_TYPES" :key="t" :label="t" :value="t" />
      </el-select>
      <el-button type="primary" plain class="search-btn" @click="handleSearch">搜索</el-button>
      <el-button @click="handleReset">重置</el-button>
    </div>

    <!-- 操作区 -->
    <div class="toolbar">
      <el-button type="primary" @click="openCreate">+ 新增数据对象</el-button>
    </div>

    <!-- 列表 -->
    <el-table :data="rows" stripe class="data-table">
      <el-table-column prop="id" label="对象编号" width="170" align="center" />
      <el-table-column prop="name" label="数据对象名称" min-width="180" />
      <el-table-column prop="type" label="数据对象类型" width="110" align="center" />
      <el-table-column prop="fieldCount" label="可引用字段数量" width="140" align="center" />
      <el-table-column prop="table" label="关联库表" min-width="280" align="center" />
      <el-table-column prop="updateTime" label="更新时间" width="170" align="center" />
      <el-table-column label="操作" width="110" fixed="right" align="center">
        <template #default="{ row }">
          <el-button type="primary" size="small" link @click="openDetail(row)">详情</el-button>
          <el-button type="primary" size="small" link @click="openEdit(row)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-empty v-if="!total" description="暂无数据对象" />

    <TablePagination v-model:page="page" v-model:page-size="pageSize" :total="total" />

    <!-- 新增 / 编辑 / 详情 弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="1180px"
      top="6vh"
      :close-on-click-modal="false"
      class="obj-dialog"
      @closed="resetForm"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top" class="obj-form" :disabled="isView">
        <el-row :gutter="24">
          <el-col :span="8">
            <el-form-item label="数据对象名称" prop="name">
              <el-input v-model="form.name" placeholder="请输入数据对象名称" maxlength="40" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="数据对象类型" prop="type">
              <el-select v-model="form.type" placeholder="请选择数据对象类型" style="width: 100%;">
                <el-option v-for="t in OBJECT_TYPES" :key="t" :label="t" :value="t" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="关联库表" prop="table">
              <el-select v-model="form.table" placeholder="请选择源数据库" style="width: 100%;">
                <el-option v-for="tb in tableOptions" :key="tb" :label="tb" :value="tb" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <div class="field-map-title">字段映射</div>
        <el-table :data="fieldRows" border class="field-map-table" empty-text="暂无数据">
          <el-table-column prop="raw" label="原字段名" width="220" align="center" />
          <el-table-column label="中文展示名称" min-width="360" align="center">
            <template #default="{ row, $index }">
              <el-input
                v-if="!isView"
                v-model="form.fieldMap[$index].label"
                class="fm-input"
                placeholder="请输入中文展示名称"
              />
              <el-input v-else :model-value="row.label" class="fm-input fm-readonly" disabled />
            </template>
          </el-table-column>
          <el-table-column prop="type" label="字段类型" width="180" align="center" />
        </el-table>
      </el-form>

      <template #footer>
        <div v-if="!isView" class="dialog-footer">
          <el-button class="btn-close" @click="dialogVisible = false">关闭</el-button>
          <el-button type="primary" @click="handleSubmit">提交</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import TablePagination from '../../components/TablePagination.vue'
import { usePager } from '../../composables/usePager.js'
import {
  OBJECT_TYPES, DEFAULT_FIELD_MAP, storeTableLabel,
  filterObjects, validateObjectForm
} from '../../mock/configRuleObjects.js'
import { objectList, saveObject } from '../../mock/configRuleStore.js'

const search = reactive({ keyword: '', type: '' })
const applied = reactive({ keyword: '', type: '' })

const filtered = computed(() => filterObjects(objectList, applied))
const { page, pageSize, total, rows } = usePager(filtered)

function handleSearch() {
  applied.keyword = search.keyword
  applied.type = search.type
  page.value = 1
}
function handleReset() {
  search.keyword = ''
  search.type = ''
  applied.keyword = ''
  applied.type = ''
  page.value = 1
}

/* ===== 弹窗：新增 / 编辑 / 详情 ===== */
const dialogVisible = ref(false)
const mode = ref('create') // create | edit | view
const editingId = ref('')
const formRef = ref(null)

const isView = computed(() => mode.value === 'view')
const dialogTitle = computed(() => ({ create: '新增数据对象', edit: '编辑数据对象', view: '数据对象详情' }[mode.value]))
const fieldRows = computed(() => (isView.value ? viewFieldMap.value : form.fieldMap))

const form = reactive({ name: '', type: '', table: '', fieldMap: [] })
const viewFieldMap = ref([])

const rules = computed(() => ({
  name: [{ required: true, message: '请输入数据对象名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择数据对象类型', trigger: 'change' }],
  table: [{ required: true, message: '请选择源数据库', trigger: 'change' }]
}))

/** 关联库表下拉：已登记的库表 + 通用映射展示名（通用(薪酬核算-通用-对象名)） */
const tableOptions = computed(() => {
  const set = new Set()
  for (const o of objectList) {
    set.add(o.table)
    set.add(storeTableLabel(o.name))
  }
  return [...set]
})

function resetForm() {
  form.name = ''
  form.type = ''
  form.table = ''
  form.fieldMap = []
  editingId.value = ''
  viewFieldMap.value = []
  formRef.value?.clearValidate()
}

function openCreate() {
  mode.value = 'create'
  resetForm()
  dialogVisible.value = true
}

function openEdit(row) {
  fillFromRow('edit', row)
  dialogVisible.value = true
}

function openDetail(row) {
  fillFromRow('view', row)
  dialogVisible.value = true
}

function fillFromRow(nextMode, row) {
  mode.value = nextMode
  resetForm()
  editingId.value = row.id
  form.name = row.name
  form.type = row.type
  form.table = storeTableLabel(row.name)
  const map = fieldMapOf(row)
  if (nextMode === 'view') viewFieldMap.value = map
  else form.fieldMap = map.map(f => ({ ...f }))
}

/** 字段映射：有登记的用登记的；大额投诉扣款账单表补默认 9 字段；其余暂无数据 */
function fieldMapOf(row) {
  if (row.fieldMap && row.fieldMap.length) return row.fieldMap.map(f => ({ ...f }))
  if (row.name === '大额投诉扣款账单表') return DEFAULT_FIELD_MAP.map(f => ({ ...f }))
  return []
}

async function handleSubmit() {
  const ok = await formRef.value.validate().catch(() => false)
  if (!ok) return
  const err = validateObjectForm(form)
  if (err) {
    ElMessage.warning(err)
    return
  }
  if (editingId.value) {
    const target = objectList.find(o => o.id === editingId.value)
    saveObject({
      name: form.name.trim(),
      type: form.type,
      table: target?.table || form.table,
      fieldCount: target?.fieldCount || form.fieldMap.length,
      fieldMap: form.fieldMap.map(f => ({ ...f }))
    }, editingId.value)
    ElMessage.success('已保存')
  } else {
    const picked = form.table
    const rawTable = picked.startsWith('通用(') ? (tableOfPicked(picked) || picked) : picked
    saveObject({
      name: form.name.trim(),
      type: form.type,
      table: rawTable,
      fieldCount: form.fieldMap.length,
      fieldMap: form.fieldMap.map(f => ({ ...f }))
    })
    ElMessage.success('已新增')
    page.value = 1
  }
  dialogVisible.value = false
}

/** 选了通用映射名时反查它对应的库表 */
function tableOfPicked(label) {
  const hit = objectList.find(o => storeTableLabel(o.name) === label)
  return hit?.table || ''
}
</script>

<style scoped>
.data-object-management {
  padding: 4px 0;
}

/* 筛选栏：白底输入框 + 搜索品牌色描边 + 重置普通按钮 */
.filter-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 4px 0 18px;
  border-bottom: 1px solid hsl(var(--border));
}
.filter-bar .w-keyword { width: 240px; }
.filter-bar .w-md { width: 200px; }
.search-btn {
  background: hsl(var(--background));
  border-color: hsl(var(--primary));
  color: hsl(var(--primary));
  font-weight: 500;
}
.search-btn:hover,
.search-btn:focus {
  background: hsl(var(--primary) / 0.06);
  border-color: hsl(var(--primary));
  color: hsl(var(--primary));
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 18px 0 14px;
}

.data-table { width: 100%; }
.data-table :deep(th.el-table__cell) {
  background: hsl(var(--muted) / 0.55);
  color: hsl(var(--foreground));
  font-weight: 600;
}
.data-table :deep(.el-table__row:nth-child(odd) > td.el-table__cell) {
  background: hsl(var(--muted) / 0.22);
}
.data-table :deep(.cell) { white-space: nowrap; }

/* 弹窗样式在下方非 scoped 块（el-dialog teleport 到 body，scoped 属性命中不到） */
.dialog-footer {
  display: flex;
  justify-content: center;
  gap: 14px;
}
.dialog-footer .el-button { min-width: 96px; }
.btn-close {
  background: hsl(var(--muted) / 0.6);
  border-color: transparent;
  color: hsl(var(--foreground));
}
.btn-close:hover {
  background: hsl(var(--muted));
  border-color: transparent;
  color: hsl(var(--foreground));
}
</style>

<style>
/* el-dialog teleport 到 body，scoped 选择器带 [data-v-xxx] 命中不到 —— 用唯一类名 .obj-dialog 写全局样式 */
.obj-dialog .el-dialog__header { padding: 22px 28px 12px; border-bottom: none; }
.obj-dialog .el-dialog__title { font-size: 17px; font-weight: 600; color: hsl(var(--foreground)); }
.obj-dialog .el-dialog__body { padding: 6px 28px 10px; }
.obj-dialog .el-dialog__footer { padding: 8px 28px 22px; border-top: none; }
.obj-dialog .obj-form .el-form-item__label { font-size: 13px; font-weight: 500; color: hsl(var(--foreground)); padding-bottom: 6px; line-height: 1.4; }
.obj-dialog .obj-form .el-form-item { margin-bottom: 18px; }
.obj-dialog .field-map-title { font-size: 13px; font-weight: 500; color: hsl(var(--foreground)); margin: 4px 0 10px; }
.obj-dialog .obj-form .el-form-item.is-required:not(.is-no-asterisk) > .el-form-item__label::before { color: hsl(var(--primary)); margin-right: 4px; }
/* 详情只读态：输入框灰底、无描边（照截图） */
.obj-dialog .obj-form .el-input.is-disabled .el-input__wrapper,
.obj-dialog .obj-form .el-select.is-disabled .el-select__wrapper { background: hsl(var(--muted) / 0.6); box-shadow: none; border: none; }
.obj-dialog .obj-form .el-input.is-disabled .el-input__inner,
.obj-dialog .obj-form .el-select.is-disabled .el-select__selected-item { color: hsl(var(--foreground)); -webkit-text-fill-color: hsl(var(--foreground)); }
.obj-dialog .field-map-table { width: 100%; }
.obj-dialog .field-map-table th.el-table__cell { background: hsl(var(--muted) / 0.35); color: hsl(var(--muted-foreground)); font-weight: 500; font-size: 13px; }
.obj-dialog .field-map-table .el-table__cell { padding: 8px 0; }
.obj-dialog .field-map-table .fm-input { max-width: 420px; }
/* 编辑态：白底带边框可编辑；详情只读态：灰底无边框（照截图） */
.obj-dialog .field-map-table .fm-readonly .el-input__wrapper { box-shadow: none; background: hsl(var(--muted) / 0.55); }
.obj-dialog .field-map-table .fm-readonly .el-input__inner { color: hsl(var(--foreground)); -webkit-text-fill-color: hsl(var(--foreground)); cursor: default; }
</style>
