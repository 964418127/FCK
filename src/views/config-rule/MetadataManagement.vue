<template>
  <div class="metadata-management">
    <!-- 筛选区 -->
    <div class="filter-bar">
      <el-input
        v-model="search.keyword"
        placeholder="元数据编号/名称"
        clearable
        class="w-keyword"
        @keyup.enter="handleSearch"
      />
      <el-select v-model="search.object" placeholder="对象" clearable filterable class="w-md">
        <el-option v-for="o in objectOptions" :key="o" :label="o" :value="o" />
      </el-select>
      <el-select v-model="search.resultType" placeholder="类型" clearable class="w-sm">
        <el-option v-for="t in RESULT_VALUE_TYPES" :key="t" :label="t" :value="t" />
      </el-select>
      <el-button type="primary" plain class="search-btn" @click="handleSearch">搜索</el-button>
      <el-button @click="handleReset">重置</el-button>
    </div>

    <!-- 操作区 -->
    <div class="toolbar">
      <el-button type="primary" @click="openCreate">+ 新增元数据</el-button>
    </div>

    <!-- 列表 -->
    <el-table :data="rows" stripe class="data-table">
      <el-table-column prop="id" label="编号" width="190" align="center" />
      <el-table-column prop="object" label="数据对象" min-width="190" align="center" />
      <el-table-column prop="resultType" label="结果值类型" width="100" align="center" />
      <el-table-column prop="name" label="元数据名称" min-width="200" align="center" />
      <el-table-column prop="filterSummary" label="默认筛选" min-width="380" align="center" />
      <el-table-column prop="updateTime" label="更新时间" width="170" align="center" />
      <el-table-column label="操作" width="110" fixed="right" align="center">
        <template #default="{ row }">
          <el-button type="primary" size="small" link @click="openDetail(row)">详情</el-button>
          <el-button type="primary" size="small" link @click="openEdit(row)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-empty v-if="!total" description="暂无元数据" />

    <TablePagination v-model:page="page" v-model:page-size="pageSize" :total="total" />

    <!-- 新增 / 编辑 / 详情 弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="1180px"
      top="6vh"
      :close-on-click-modal="false"
      class="meta-dialog"
      @closed="resetForm"
    >
      <p class="meta-tip">
        <el-icon><InfoFilled /></el-icon>
        <span>元数据是构成薪酬项的基础元素，是基于下方的数据配置与条件进行数据表筛选后的数据清单</span>
      </p>

      <el-form ref="formRef" :model="form" :rules="rules" label-position="top" class="meta-form" :disabled="formDisabled">
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="元数据名称" prop="name">
              <el-input v-model="form.name" placeholder="请输入元数据名称" maxlength="40" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="查询类型" prop="queryType">
              <el-radio-group v-model="form.queryType">
                <el-radio v-for="q in QUERY_TYPES" :key="q" :value="q">{{ q }}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="数据对象" prop="object">
              <el-select v-model="form.object" placeholder="请选择数据对象" filterable style="width: 100%;" @change="handleObjectChange">
                <el-option v-for="o in objectOptions" :key="o" :label="o" :value="o" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结果值类型&关联字段" required>
              <div class="result-field-row">
                <el-select v-model="form.resultType" placeholder="请选择结果值类型" style="flex: 0 0 46%;" @change="handleResultTypeChange">
                  <el-option v-for="t in RESULT_VALUE_TYPES" :key="t" :label="t" :value="t" />
                </el-select>
                <el-select v-model="form.field" placeholder="请选择关联字段" filterable style="flex: 1;">
                  <el-option v-for="f in fieldOptions" :key="f" :label="f" :value="f" />
                </el-select>
              </div>
            </el-form-item>
          </el-col>
        </el-row>

        <div class="meta-lock-row">
          <div class="meta-lock-title">元数据管理类型</div>
          <div class="meta-lock-ctrl">
            <el-switch v-model="form.locked" />
            <span class="meta-lock-hint">锁定后，元数据将不能被修改</span>
          </div>
        </div>

        <div class="filter-head">
          <div class="filter-head-left">
            <span class="req-label">默认筛选</span>
            <span class="filter-tip">
              <el-icon><InfoFilled /></el-icon>
              组内条件之间关系为且，组与组之间关系为或
            </span>
          </div>
          <el-button v-if="!isView" type="primary" size="small" class="add-group-btn" @click="addGroup">+ 新增分组</el-button>
        </div>

        <div v-for="(group, gi) in form.groups" :key="'g-' + gi" class="group-block">
          <div class="group-head">
            <span class="group-collapse" @click="toggleGroup(gi)">
              <el-icon><ArrowUp v-if="!collapsed[gi]" /><ArrowDown v-else /></el-icon>
            </span>
            <span class="group-name">分组{{ gi + 1 }}</span>
            <div v-if="!isView" class="group-actions">
              <el-button type="primary" link size="small" @click="addCondition(gi)">＋ 新增条件</el-button>
              <el-button type="primary" link size="small" @click="copyGroup(gi)">⧉ 复制分组</el-button>
              <el-button type="primary" link size="small" class="group-del" @click="removeGroup(gi)">✕</el-button>
            </div>
          </div>

          <div v-show="!collapsed[gi]" class="cond-table">
            <div class="cond-row cond-header">
              <span class="cell-no">编号</span>
              <span class="cell-field">筛选项</span>
              <span class="cell-op">判断符</span>
              <span class="cell-vtype">值类型</span>
              <span class="cell-value">值</span>
              <span v-if="!isView" class="cell-act">操作</span>
            </div>
            <div v-for="(cond, ci) in group.conditions" :key="'c-' + gi + '-' + ci" class="cond-row">
              <span class="cell-no">{{ ci + 1 }}</span>
              <span class="cell-field">
                <el-select v-model="cond.field" placeholder="请选择字段" filterable style="width: 100%;">
                  <el-option v-for="f in fieldOptions" :key="f" :label="f" :value="f" />
                </el-select>
              </span>
              <span class="cell-op">
                <el-select v-model="cond.op" placeholder="请选择操作符" style="width: 100%;">
                  <el-option v-for="op in CONDITION_OPS" :key="op" :label="op" :value="op" />
                </el-select>
              </span>
              <span class="cell-vtype">
                <el-select v-model="cond.valueType" placeholder="请选择值类型" style="width: 100%;" @change="handleValueTypeChange(cond)">
                  <el-option v-for="vt in CONDITION_VALUE_TYPES" :key="vt" :label="vt" :value="vt" />
                </el-select>
              </span>
              <span class="cell-value">
                <el-select
                  v-model="cond.value"
                  :placeholder="cond.valueType ? '请选择值' : '请先选择值类型'"
                  :disabled="!cond.valueType"
                  filterable
                  allow-create
                  default-first-option
                  style="width: 100%;"
                >
                  <el-option v-for="v in valueOptionsOf(cond)" :key="v" :label="v" :value="v" />
                </el-select>
              </span>
              <span v-if="!isView" class="cell-act">
                <el-button class="row-del" link size="small" @click="removeCondition(gi, ci)">✕</el-button>
              </span>
            </div>
          </div>
        </div>
      </el-form>

      <template #footer>
        <div v-if="!formDisabled" class="dialog-footer">
          <el-button class="btn-close" @click="dialogVisible = false">关闭</el-button>
          <el-button type="primary" :disabled="formDisabled" @click="handleSubmit">提交</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { InfoFilled, ArrowUp, ArrowDown } from '@element-plus/icons-vue'
import TablePagination from '../../components/TablePagination.vue'
import { usePager } from '../../composables/usePager.js'
import {
  RESULT_VALUE_TYPES, QUERY_TYPES, CONDITION_OPS, CONDITION_VALUE_TYPES,
  PARAM_VALUES, CHOICE_VALUES,
  filterMetas, validateMetaForm, summarizeFilter, emptyGroup, emptyCondition, fieldMapForObject
} from '../../mock/configRuleObjects.js'
import { objectList, metaList, saveMeta } from '../../mock/configRuleStore.js'

const search = reactive({ keyword: '', object: '', resultType: '' })
const applied = reactive({ keyword: '', object: '', resultType: '' })

const filtered = computed(() => filterMetas(metaList, applied))
const { page, pageSize, total, rows } = usePager(filtered)

function handleSearch() {
  applied.keyword = search.keyword
  applied.object = search.object
  applied.resultType = search.resultType
  page.value = 1
}
function handleReset() {
  search.keyword = ''
  search.object = ''
  search.resultType = ''
  applied.keyword = ''
  applied.object = ''
  applied.resultType = ''
  page.value = 1
}

/** 数据对象下拉：已登记的 数据对象（去重，保持登记顺序） */
const objectOptions = computed(() => {
  const names = []
  for (const o of objectList) if (!names.includes(o.name)) names.push(o.name)
  return names
})

/* ===== 弹窗 ===== */
const dialogVisible = ref(false)
const mode = ref('create') // create | edit | view
const editingId = ref('')
const formRef = ref(null)
const collapsed = ref({})
const originalLocked = ref(false)

const isView = computed(() => mode.value === 'view')
const formDisabled = computed(() => isView.value || (mode.value === 'edit' && originalLocked.value))
// 截图里编辑与详情弹窗标题统一为「元数据详情」：编辑态带关闭/提交、详情态无底部按钮整体只读
const dialogTitle = computed(() => ({ create: '新增元数据', edit: '元数据详情', view: '元数据详情' }[mode.value]))

const form = reactive({
  name: '',
  queryType: '标准类型',
  object: '',
  resultType: '',
  field: '',
  locked: false,
  groups: []
})

const rules = computed(() => ({
  name: [{ required: true, message: '请输入元数据名称', trigger: 'blur' }],
  object: [{ required: true, message: '请选择数据对象', trigger: 'change' }]
}))

/** 关联字段 / 筛选项下拉：取当前数据对象登记字段的中文展示名称；对象未登记字段映射时给空 */
const fieldOptions = computed(() => {
  const map = fieldMapForObject(form.object)
  return map.map(f => f.label)
})

function valueOptionsOf(cond) {
  if (cond.valueType === '传参') return PARAM_VALUES
  if (cond.valueType === '选择') return CHOICE_VALUES
  return []
}

function resetForm() {
  form.name = ''
  form.queryType = '标准类型'
  form.object = ''
  form.resultType = ''
  form.field = ''
  form.locked = false
  form.groups = []
  editingId.value = ''
  originalLocked.value = false
  collapsed.value = {}
  formRef.value?.clearValidate()
}

function openCreate() {
  mode.value = 'create'
  resetForm()
  // 截图新增初始态：默认分组1 带一条空条件行
  form.groups = [emptyGroup(0)]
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

function cloneGroups(groups) {
  return (groups || []).map(g => ({
    name: g.name,
    conditions: (g.conditions || []).map(c => ({ ...c }))
  }))
}

function fillFromRow(nextMode, row) {
  mode.value = nextMode
  resetForm()
  editingId.value = row.id
  originalLocked.value = !!row.locked
  form.name = row.name
  form.queryType = row.queryType || '标准类型'
  form.object = row.object
  form.resultType = row.resultType
  form.field = row.field || ''
  form.locked = !!row.locked
  form.groups = cloneGroups(row.groups)
  if (!form.groups.length) form.groups = [emptyGroup(0)]
  // 详情 / 锁定编辑态条件为只读
}

function handleObjectChange(name) {
  // 换对象：清掉不存在的关联字段与筛选项，避免脏值
  const opts = fieldMapForObject(name).map(f => f.label)
  if (form.field && !opts.includes(form.field)) form.field = ''
  for (const g of form.groups) {
    for (const c of g.conditions) {
      if (c.field && !opts.includes(c.field)) c.field = ''
    }
  }
}

function handleResultTypeChange() {
  // 结果值类型与关联字段一起选：换类型不强制清字段，字段由上面的对象决定
}

function handleValueTypeChange(cond) {
  cond.value = ''
}

function toggleGroup(gi) {
  collapsed.value = { ...collapsed.value, [gi]: !collapsed.value[gi] }
}

function addGroup() {
  form.groups.push({
    name: `分组${form.groups.length + 1}`,
    conditions: [emptyCondition()]
  })
}

function copyGroup(gi) {
  const src = form.groups[gi]
  form.groups.splice(gi + 1, 0, {
    name: `分组${form.groups.length + 1}`,
    conditions: src.conditions.map(c => ({ ...c }))
  })
  // 重排分组编号
  form.groups.forEach((g, i) => { g.name = `分组${i + 1}` })
}

function removeGroup(gi) {
  if (form.groups.length <= 1) {
    ElMessage.warning('至少保留一个分组')
    return
  }
  form.groups.splice(gi, 1)
  form.groups.forEach((g, i) => { g.name = `分组${i + 1}` })
}

function addCondition(gi) {
  form.groups[gi].conditions.push(emptyCondition())
}

function removeCondition(gi, ci) {
  const rowsOfGroup = form.groups[gi].conditions
  if (rowsOfGroup.length <= 1) {
    ElMessage.warning('分组内至少保留一条条件')
    return
  }
  rowsOfGroup.splice(ci, 1)
}

async function handleSubmit() {
  const ok = await formRef.value.validate().catch(() => false)
  if (!ok) return
  const err = validateMetaForm(form)
  if (err) {
    ElMessage.warning(err)
    return
  }
  const payload = {
    name: form.name.trim(),
    queryType: form.queryType,
    object: form.object,
    resultType: form.resultType,
    field: form.field,
    locked: form.locked,
    groups: cloneGroups(form.groups),
    filterSummary: summarizeFilter(form.groups)
  }
  if (editingId.value) {
    saveMeta(payload, editingId.value)
    ElMessage.success('已保存')
  } else {
    saveMeta(payload)
    ElMessage.success('已新增')
    page.value = 1
  }
  dialogVisible.value = false
}
</script>

<style scoped>
.metadata-management {
  padding: 4px 0;
}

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
.filter-bar .w-sm { width: 140px; }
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
/* el-dialog teleport 到 body，scoped 选择器带 [data-v-xxx] 命中不到 —— 用唯一类名 .meta-dialog 写全局样式 */
.meta-dialog .el-dialog__header { padding: 22px 28px 12px; border-bottom: none; }
.meta-dialog .el-dialog__title { font-size: 17px; font-weight: 600; color: hsl(var(--foreground)); }
.meta-dialog .el-dialog__body { padding: 6px 28px 10px; }
.meta-dialog .el-dialog__footer { padding: 8px 28px 22px; border-top: none; }
.meta-dialog .meta-form .el-form-item__label { font-size: 13px; font-weight: 500; color: hsl(var(--foreground)); padding-bottom: 6px; line-height: 1.4; }
.meta-dialog .meta-form .el-form-item { margin-bottom: 16px; }
.meta-dialog .meta-form .el-form-item.is-required:not(.is-no-asterisk) > .el-form-item__label::before { color: hsl(var(--primary)); margin-right: 4px; }
.meta-dialog .meta-form .el-radio__input.is-checked .el-radio__inner { background: hsl(var(--primary)); border-color: hsl(var(--primary)); }
.meta-dialog .meta-form .el-radio__input.is-checked + .el-radio__label { color: hsl(var(--primary)); }
/* 详情 / 锁定编辑态：输入框与下拉灰底只读 */
.meta-dialog .meta-form .el-input.is-disabled .el-input__wrapper,
.meta-dialog .meta-form .el-select.is-disabled .el-select__wrapper { background: hsl(var(--muted) / 0.6); box-shadow: none; border: none; }
.meta-dialog .meta-form .el-input.is-disabled .el-input__inner,
.meta-dialog .meta-form .el-select.is-disabled .el-select__selected-item { color: hsl(var(--foreground)); -webkit-text-fill-color: hsl(var(--foreground)); }
.meta-dialog .meta-form .el-radio.is-disabled .el-radio__label { color: hsl(var(--primary)); }

/* 提示条 */
.meta-dialog .meta-tip { display: flex; align-items: flex-start; gap: 6px; margin: 0 0 16px; padding: 0; font-size: 12.5px; color: hsl(var(--muted-foreground)); line-height: 1.5; }
.meta-dialog .meta-tip .el-icon { margin-top: 2px; color: hsl(var(--muted-foreground)); flex-shrink: 0; }

/* 表单两列 */
.meta-dialog .meta-form .result-field-row { display: flex; gap: 12px; width: 100%; }

/* 元数据管理类型（锁定开关） */
.meta-dialog .meta-lock-row { margin-bottom: 16px; }
.meta-dialog .meta-lock-title { font-size: 13px; font-weight: 500; color: hsl(var(--foreground)); margin-bottom: 8px; }
.meta-dialog .meta-lock-ctrl { display: flex; align-items: center; gap: 10px; }
.meta-dialog .meta-lock-hint { font-size: 13px; color: hsl(var(--muted-foreground)); }

/* 默认筛选 标题行 */
.meta-dialog .filter-head { display: flex; align-items: center; justify-content: space-between; margin: 4px 0 10px; }
.meta-dialog .filter-head-left { display: flex; align-items: center; gap: 10px; }
.meta-dialog .req-label { font-size: 13px; font-weight: 500; color: hsl(var(--foreground)); }
.meta-dialog .req-label::before { content: '* '; color: hsl(var(--primary)); margin-right: 2px; }
.meta-dialog .filter-tip { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; color: hsl(var(--muted-foreground)); }
.meta-dialog .add-group-btn { min-width: 96px; }

/* 分组块 */
.meta-dialog .group-block { border: 1px solid hsl(var(--border)); border-radius: 6px; margin-bottom: 14px; overflow: hidden; }
.meta-dialog .group-head { display: flex; align-items: center; gap: 8px; height: 42px; padding: 0 14px; background: hsl(var(--muted) / 0.45); }
.meta-dialog .group-collapse { display: inline-flex; align-items: center; cursor: pointer; color: hsl(var(--muted-foreground)); }
.meta-dialog .group-name { font-size: 13.5px; font-weight: 500; color: hsl(var(--foreground)); }
.meta-dialog .group-actions { margin-left: auto; display: flex; align-items: center; gap: 2px; }
.meta-dialog .group-actions .el-button + .el-button { margin-left: 4px; }
.meta-dialog .group-del { color: hsl(var(--muted-foreground)); }

/* 条件行网格 */
.meta-dialog .cond-table { padding: 0 14px 6px; }
.meta-dialog .cond-row { display: grid; grid-template-columns: 56px minmax(140px, 1.15fr) minmax(130px, 1.05fr) minmax(110px, 0.95fr) minmax(140px, 1.25fr) 40px; align-items: center; gap: 10px; padding: 8px 0; }
.meta-dialog .cond-row.cond-header { padding: 10px 0 6px; font-size: 12.5px; color: hsl(var(--muted-foreground)); }
.meta-dialog .cond-row.cond-header .cell-no, .meta-dialog .cond-row.cond-header .cell-act { text-align: center; }
.meta-dialog .cond-row .cell-no { text-align: center; font-size: 13px; color: hsl(var(--foreground)); }
.meta-dialog .cond-row .cell-act { display: flex; justify-content: center; }
.meta-dialog .row-del { color: hsl(var(--foreground)); }
</style>
