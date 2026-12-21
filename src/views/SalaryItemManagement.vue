<template>
  <div class="salary-item-management">
    <!-- 筛选区：编号/名称 + 岗位对象 + 类型 + 搜索/重置 -->
    <div class="filter-bar">
      <el-input
        v-model="search.keyword"
        placeholder="编号/名称"
        clearable
        class="w-keyword"
        @keyup.enter="handleSearch"
      >
        <template #suffix>
          <el-icon class="search-ico"><Search /></el-icon>
        </template>
      </el-input>
      <el-select v-model="search.targetPost" placeholder="岗位对象" clearable class="w-sm">
        <el-option v-for="p in TARGET_POSTS" :key="p" :label="p" :value="p" />
      </el-select>
      <el-select v-model="search.type" placeholder="类型" clearable class="w-sm">
        <el-option v-for="t in SALARY_TYPES" :key="t" :label="t" :value="t" />
      </el-select>
      <el-button type="primary" plain class="search-btn" @click="handleSearch">搜索</el-button>
      <el-button @click="handleReset">重置</el-button>
    </div>

    <!-- 工具条：+ 新增薪酬项（品牌实心） · 类型配置（描边） -->
    <div class="toolbar">
      <el-button type="primary" @click="openCreate">+ 新增薪酬项</el-button>
      <el-button class="type-config-btn" @click="openTypeConfig">类型配置</el-button>
    </div>

    <!-- 列表 -->
    <el-table :data="rows" stripe class="data-table">
      <el-table-column prop="id" label="编号" width="190" align="center" />
      <el-table-column prop="salaryType" label="薪酬项类型" width="160" align="center" />
      <el-table-column prop="name" label="薪酬项名称" min-width="220" />
      <el-table-column label="计算层级" width="100" align="center">
        <template #default="{ row }">第{{ row.calcLevel }}级</template>
      </el-table-column>
      <el-table-column prop="postBelong" label="岗位归属" width="100" align="center" />
      <el-table-column prop="targetPost" label="岗位对象" width="110" align="center" />
      <el-table-column prop="updateTime" label="更新时间" width="180" align="center" />
      <el-table-column label="操作" width="130" fixed="right" align="center">
        <template #default="{ row }">
          <el-button type="primary" size="small" link @click="openDetail(row)">详情</el-button>
          <el-button type="primary" size="small" link @click="openEdit(row)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-empty v-if="!total" description="暂无薪酬项" />

    <TablePagination v-model:page="page" v-model:page-size="pageSize" :total="total" />

    <!-- 新增 / 编辑 / 详情弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="1260px"
      top="6vh"
      :close-on-click-modal="false"
      class="ci-dialog"
      @closed="handleDialogClosed"
    >
      <!-- 一、基础信息（3 列 × 2 行） -->
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top" class="ci-form" :disabled="isView">
        <el-row :gutter="24">
          <el-col :span="8">
            <el-form-item label="薪酬名称" prop="name">
              <el-input
                v-model="form.name"
                placeholder="请输入薪酬名称"
                maxlength="30"
                show-word-limit
                :disabled="isView"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="薪酬类型" prop="salaryType">
              <el-select v-model="form.salaryType" placeholder="请输入薪酬类型" filterable style="width: 100%;">
                <el-option v-for="t in SALARY_TYPES" :key="t" :label="t" :value="t" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="岗位归属" prop="postBelong">
              <el-select v-model="form.postBelong" placeholder="请选择岗位归属" style="width: 100%;">
                <el-option v-for="b in POST_BELONGS" :key="b" :label="b" :value="b" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="8">
            <el-form-item label="岗位对象" prop="targetPost">
              <el-select v-model="form.targetPost" placeholder="请选择岗位对象" style="width: 100%;">
                <el-option v-for="p in TARGET_POSTS" :key="p" :label="p" :value="p" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="匹配合作模式" prop="cooperateMode">
              <el-select v-model="form.cooperateMode" placeholder="请选择合作模式" style="width: 100%;">
                <el-option v-for="m in COOP_MODES" :key="m" :label="m" :value="m" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="计算层级" prop="calcLevel">
              <el-select v-model="form.calcLevel" placeholder="请选择计算层级" style="width: 100%;">
                <el-option v-for="lv in CALC_LEVELS" :key="lv" :label="`第${lv}级`" :value="lv" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <!-- 灰底居中分隔条 -->
      <div class="ci-band">薪酬条件计算公式配置</div>

      <!-- 1. 配置数据对象 -->
      <div class="ci-section">
        <div class="ci-sec-head">
          <span class="ci-sec-title">配置数据对象</span>
          <span class="ci-sec-tip">
            <el-icon><InfoFilled /></el-icon>
            只有完成配置引用的数据对象与字段才能够配置计算公式的参数
          </span>
          <el-button v-if="!isView" type="primary" link class="ci-add-btn" @click="addDataObject">+ 新增数据对象</el-button>
        </div>
        <el-table :data="form.dataObjects" border class="ci-inner-table" empty-text="暂无数据">
          <el-table-column label="编号" width="70" align="center">
            <template #default="{ $index }">{{ $index + 1 }}</template>
          </el-table-column>
          <el-table-column label="数据对象类型" width="180">
            <template #default="{ row }">
              <el-select v-model="row.objType" placeholder="请选择" class="ci-cell-ctl" :disabled="isView">
                <el-option v-for="t in DATA_OBJECT_TYPES" :key="t" :label="t" :value="t" />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="数据对象" min-width="200">
            <template #default="{ row }">
              <el-select v-model="row.objName" placeholder="请选择" class="ci-cell-ctl" :disabled="isView">
                <el-option v-for="o in DATA_OBJECTS" :key="o" :label="o" :value="o" />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="关联数据时间" min-width="180">
            <template #default="{ row }">
              <el-select v-model="row.relatedTime" placeholder="请选择" class="ci-cell-ctl" :disabled="isView">
                <el-option v-for="r in RELATED_TIME_FIELDS" :key="r" :label="r" :value="r" />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column v-if="!isView" label="操作" width="64" align="center">
            <template #default="{ $index }">
              <el-button type="primary" link class="ci-rm" @click="removeDataObject($index)">✕</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 2. 综合筛选 -->
      <div class="ci-section">
        <div class="ci-sec-head">
          <span class="ci-sec-title">综合筛选</span>
          <span class="ci-sec-tip">
            <el-icon><InfoFilled /></el-icon>
            综合筛选是在进行公式计算前，对数据进行统一基础加工筛选
          </span>
          <el-button v-if="!isView" type="primary" link class="ci-add-btn" @click="addFilter">+ 新增综合筛选</el-button>
        </div>
        <el-table :data="form.filters" border class="ci-inner-table" empty-text="暂无数据">
          <el-table-column label="编号" width="70" align="center">
            <template #default="{ $index }">{{ $index + 1 }}</template>
          </el-table-column>
          <el-table-column label="字段" min-width="280">
            <template #default="{ row }">
              <el-select
                v-model="row.fieldLabel"
                placeholder="请选择字段"
                filterable
                class="ci-cell-ctl"
                :disabled="isView"
                @change="(val) => onFieldChange(row, val)"
              >
                <el-option v-for="f in fieldEntries" :key="f.label" :label="f.label" :value="f.label" />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="判断符" width="150">
            <template #default="{ row }">
              <el-select v-model="row.op" class="ci-cell-ctl" :disabled="isView">
                <el-option v-for="o in FILTER_OPS" :key="o" :label="o" :value="o" />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="值类型" width="120">
            <template #default="{ row }">
              <el-select v-model="row.valueType" class="ci-cell-ctl" :disabled="isView" @change="onValueTypeChange(row)">
                <el-option v-for="v in FILTER_VALUE_TYPES" :key="v" :label="v" :value="v" />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="筛选值" min-width="180">
            <template #default="{ row }">
              <el-select v-if="row.valueType === '传参'" v-model="row.value" class="ci-cell-ctl" :disabled="isView">
                <el-option v-for="v in PARAM_VALUES" :key="v" :label="v" :value="v" />
              </el-select>
              <el-select v-else-if="row.valueType === '选择'" v-model="row.value" class="ci-cell-ctl" :disabled="isView">
                <el-option v-for="v in CHOICE_VALUES" :key="v" :label="v" :value="v" />
              </el-select>
              <el-input v-else v-model="row.value" placeholder="请输入" class="ci-cell-ctl" :disabled="isView" />
            </template>
          </el-table-column>
          <el-table-column v-if="!isView" label="操作" width="64" align="center">
            <template #default="{ $index }">
              <el-button type="primary" link class="ci-rm" @click="removeFilter($index)">✕</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 3. 薪酬计算公式：标题与提示始终可见，配置数据对象后才展示计算项 -->
      <div class="ci-section ci-formula-section">
        <div class="ci-sec-head">
          <span class="ci-sec-title">薪酬计算公式</span>
          <span class="ci-sec-tip">
            <el-icon><InfoFilled /></el-icon>
            计算公式在满足上述综合筛选条件下，按照如下公式计算。
          </span>
        </div>

        <el-form v-if="form.dataObjects.length" :model="form" label-position="top" class="ci-form ci-calc-form" :disabled="isView">
          <el-row :gutter="24">
            <el-col :span="8">
              <el-form-item label="数据取整模式" required>
                <el-select v-model="form.calcRule.roundingMode" class="ci-cell-ctl" placeholder="请选择" :disabled="isView">
                  <el-option v-for="r in ROUNDING_MODES" :key="r" :label="r" :value="r" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="数据格式" required>
                <el-select v-model="form.calcRule.dataFormat" class="ci-cell-ctl" placeholder="请选择" :disabled="isView">
                  <el-option v-for="d in DATA_FORMATS" :key="d" :label="d" :value="d" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="发放形式" required>
                <el-select v-model="form.calcRule.paymentForm" class="ci-cell-ctl" placeholder="请选择" :disabled="isView">
                  <el-option v-for="p in PAYMENT_FORMS" :key="p" :label="p" :value="p" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>

          <div class="ci-formula-label">
            <span class="ci-formula-title">薪酬项公式</span>
            <span class="ci-branch-hint">
              <el-icon><InfoFilled /></el-icon>
              存在多个分支时，根据条件判断，只会有一个分支生效
            </span>
          </div>

          <div class="ci-formula-box">
            <div class="ci-formula-tag">{{ form.name || '薪酬项名称' }}</div>

            <div v-for="(branch, bIdx) in form.branches" :key="bIdx" class="ci-branch">
              <div class="ci-branch-head">
                <span class="ci-branch-eq">=</span>
                <span class="ci-branch-name">分支{{ bIdx + 1 }}</span>
                <el-button v-if="!isView && form.branches.length > 1" type="danger" link size="small" class="ci-branch-del" @click="removeBranch(bIdx)">删除分支</el-button>
              </div>
              <div class="ci-branch-body">
                <div class="ci-branch-cond">
                  <span class="ci-branch-cond-label">分支条件</span>
                  <el-select v-model="branch.conditionType" class="ci-branch-cond-ctl" :disabled="isView">
                    <el-option label="所有" value="所有" />
                    <el-option label="字段筛选" value="字段筛选" />
                  </el-select>
                </div>

                <!-- 分支 = 字段筛选 时的条件表 -->
                <div v-if="branch.conditionType === '字段筛选'" class="ci-branch-filter">
                  <el-table :data="branch.filterConditions" border size="small" class="ci-inner-table" empty-text="暂无数据">
                    <el-table-column label="编号" width="60" align="center">
                      <template #default="{ $index }">{{ $index + 1 }}</template>
                    </el-table-column>
                    <el-table-column label="字段" min-width="220">
                      <template #default="{ row }">
                        <el-select v-model="row.fieldLabel" placeholder="请选择字段" filterable class="ci-cell-ctl" :disabled="isView" @change="(val) => onBranchFieldChange(row, val)">
                          <el-option v-for="f in fieldEntries" :key="f.label" :label="f.label" :value="f.label" />
                        </el-select>
                      </template>
                    </el-table-column>
                    <el-table-column label="判断符" width="140">
                      <template #default="{ row }">
                        <el-select v-model="row.op" class="ci-cell-ctl" :disabled="isView">
                          <el-option v-for="o in FILTER_OPS" :key="o" :label="o" :value="o" />
                        </el-select>
                      </template>
                    </el-table-column>
                    <el-table-column label="值类型" width="110">
                      <template #default="{ row }">
                        <el-select v-model="row.valueType" class="ci-cell-ctl" :disabled="isView" @change="onValueTypeChange(row)">
                          <el-option v-for="v in FILTER_VALUE_TYPES" :key="v" :label="v" :value="v" />
                        </el-select>
                      </template>
                    </el-table-column>
                    <el-table-column label="筛选值" min-width="160">
                      <template #default="{ row }">
                        <el-select v-if="row.valueType === '传参'" v-model="row.value" class="ci-cell-ctl" :disabled="isView">
                          <el-option v-for="v in PARAM_VALUES" :key="v" :label="v" :value="v" />
                        </el-select>
                        <el-select v-else-if="row.valueType === '选择'" v-model="row.value" class="ci-cell-ctl" :disabled="isView">
                          <el-option v-for="v in CHOICE_VALUES" :key="v" :label="v" :value="v" />
                        </el-select>
                        <el-input v-else v-model="row.value" class="ci-cell-ctl" :disabled="isView" />
                      </template>
                    </el-table-column>
                    <el-table-column v-if="!isView" label="操作" width="60" align="center">
                      <template #default="{ $index }">
                        <el-button type="primary" link class="ci-rm" @click="removeBranchFilter(bIdx, $index)">✕</el-button>
                      </template>
                    </el-table-column>
                  </el-table>
                  <el-button v-if="!isView" type="primary" link size="small" @click="addBranchFilter(bIdx)">+ 新增分支筛选</el-button>
                </div>

                <!-- 公式输入区（浅灰底：提示 + 输入框 + 运算符条） -->
                <div class="ci-formula-input-wrap">
                  <div class="ci-formula-hint">
                    <el-icon><InfoFilled /></el-icon>
                    在输入公式时键入“/”，即可引用所选数据对象参数，或增加计算符号
                  </div>
                  <el-input
                    v-model="branch.formula"
                    placeholder="请输入计算公式"
                    class="ci-formula-input"
                    :disabled="isView"
                  />
                  <div class="ci-formula-ops">
                    <span class="ci-ops-label">点击添加运算符</span>
                    <el-button v-for="op in OPERATOR_TOKENS" :key="op" size="small" class="ci-op-btn" :disabled="isView" @click="insertOperator(branch, op)">{{ op }}</el-button>
                    <el-button size="small" class="ci-op-btn ci-op-param" :disabled="isView" @click="openParamFunctionDialog(branch, null)">通用参数</el-button>
                  </div>
                  <div v-if="branch.paramFunctions && branch.paramFunctions.length" class="ci-param-refs">
                    <div
                      v-for="pf in branch.paramFunctions"
                      :key="pf.uid"
                      class="ci-param-ref"
                      @click="!isView && openParamFunctionDialog(branch, pf)"
                    >
                      <span class="ci-param-ref-name">{{ paramRefName(pf) }}</span>
                      <span class="ci-param-ref-ops">
                        <span class="ci-param-ref-op" @click.stop="!isView && openParamFunctionDialog(branch, pf)">修改</span>
                        <span class="ci-param-ref-op danger" @click.stop="!isView && removeParamRef(branch, pf)">移除</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <el-button v-if="!isView" type="primary" link size="small" class="ci-add-branch" @click="addBranch">+ 新增分支</el-button>
          </div>
        </el-form>
      </div>

      <!-- 通用参数插入弹窗 -->
      <el-dialog
        v-model="paramDialogVisible"
        title="插入通用参数"
        width="800px"
        class="param-dialog"
        append-to-body
        destroy-on-close
      >
        <el-form label-width="100px" size="small">
          <el-form-item label="选择参数">
            <el-select v-model="paramForm.paramId" placeholder="选择通用参数" filterable style="width: 100%;" @change="onParamChange">
              <el-option
                v-for="p in enabledParams"
                :key="p.id"
                :label="`${p.name}（数据表）`"
                :value="p.id"
              />
            </el-select>
            <span class="strategy-hint">只提供通用参数里的数据表：简单值没有取值要求，直接在公式框里写</span>
          </el-form-item>
          <el-form-item v-if="selectedParam && isParamTable" label="取值函数">
            <div class="prio-box">
              <el-radio-group v-model="paramForm.mode" size="small" class="prio-mode" @change="onParamModeChange">
                <el-radio value="single">取 1 列（第一个取到值的列生效）</el-radio>
                <el-radio value="sum">取多列相加（各自穿透后求和）</el-radio>
              </el-radio-group>
              <div class="rowmode-line">
                <span class="rowmode-label">取值列</span>
                <el-select v-model="paramForm.valueCols" multiple size="small" style="flex: 1;" placeholder="选择取值列">
                  <el-option v-for="c in valueColOptions" :key="c.name" :label="colOptionLabel(c)" :value="c.name" />
                </el-select>
              </div>
              <p v-if="paramForm.mode === 'sum' && !numericCols.length" class="strategy-hint warn">这张表没有数值列，不能相加。</p>
              <p class="strategy-hint block">{{ paramForm.mode === 'single'
                ? '按选择顺序，第一个有值的列生效；显式 0 也算值；所有列都取不到时按取不到值提示，不按 0 计。'
                : '只可选数值列；各列分别取第一个有值的再相加，取不到按 0。' }}</p>
            </div>
          </el-form-item>
          <el-form-item v-if="selectedParam && isParamTable" label="查询条件">
            <div class="cond-box">
              <div v-for="(row, i) in paramForm.conds" :key="i" class="cond-row">
                <el-select v-model="row.col" placeholder="条件列" size="small" class="cond-col" @change="onCondColChange(row)">
                  <el-option v-for="c in conditionColOptions(row)" :key="c.name" :label="c.name" :value="c.name" />
                </el-select>
                <el-select v-model="row.op" size="small" class="cond-op">
                  <el-option v-for="o in opsForRow(row)" :key="o.value" :label="`${o.symbol} ${o.label}`" :value="o.value" />
                </el-select>
                <el-select
                  v-model="row.fact"
                  placeholder="传入的值（上下文）"
                  size="small"
                  clearable
                  filterable
                  allow-create
                  default-first-option
                  class="cond-fact"
                >
                  <el-option v-for="f in CONTEXT_FIELDS" :key="f" :label="f" :value="f" />
                </el-select>
                <el-button size="small" link type="danger" @click="removeCondition(i)">删除</el-button>
              </div>
              <div v-if="!paramForm.conds.length" class="cond-empty">还没有查询条件</div>
              <el-button size="small" plain type="primary" :disabled="!conditionColOptions().length" @click="addCondition">+ 添加条件</el-button>
              <p v-if="uncoveredCols.length" class="strategy-hint block warn">
                这些列还没配条件，表里有值的行不会参与：{{ uncoveredCols.join('、') }}
              </p>
              <p class="strategy-hint block">
                按「条件列 符号 传入值」读：行里这一列有值就要传入并命中，留空不约束；都没命中就取条件列全空的通用行。
              </p>
            </div>
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="paramDialogVisible = false">取消</el-button>
          <el-button v-if="paramEditingUid" type="danger" link @click="removeParamFunction">移除</el-button>
          <el-button type="primary" @click="confirmParamFunction">{{ paramEditingUid ? '更新' : '插入参数' }}</el-button>
        </template>
      </el-dialog>

      <!-- 底部按钮：关闭（灰底）+ 提交（品牌色）；详情态隐藏 -->
      <template v-if="!isView" #footer>
        <div class="ci-dialog-footer">
          <el-button class="ci-btn-close" @click="dialogVisible = false">关闭</el-button>
          <el-button type="primary" class="ci-btn-submit" @click="handleSubmit">提交</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { InfoFilled, Search } from '@element-plus/icons-vue'
import TablePagination from '../components/TablePagination.vue'
import { usePager } from '../composables/usePager.js'
import {
  SALARY_TYPES, POST_BELONGS, TARGET_POSTS, COOP_MODES, CALC_LEVELS,
  DATA_OBJECT_TYPES, DATA_OBJECTS, RELATED_TIME_FIELDS,
  FILTER_OPS, FILTER_VALUE_TYPES, ROUNDING_MODES, DATA_FORMATS, PAYMENT_FORMS,
  filterFieldLabel, filterFieldEntries, defaultValueOf,
  filterSalaryItems, validateSalaryItemForm,
  emptyDataObject, emptyFilter, emptyBranch
} from '../mock/salaryItems.js'
import { salaryItemList, saveSalaryItem } from '../mock/salaryItemStore.js'
import { PARAM_VALUES, CHOICE_VALUES } from '../mock/configRuleObjects.js'
import { paramList } from '../mock/generalParamStore.js'
import { opsForType } from '../mock/generalParams.js'

/* ===== 列表：筛选 / 分页 ===== */
const search = reactive({ keyword: '', targetPost: '', type: '' })
const applied = reactive({ keyword: '', targetPost: '', type: '' })

const filtered = computed(() => filterSalaryItems(salaryItemList, applied))
const { page, pageSize, total, rows } = usePager(filtered)

function handleSearch() {
  applied.keyword = search.keyword
  applied.targetPost = search.targetPost
  applied.type = search.type
  page.value = 1
}
function handleReset() {
  search.keyword = ''
  search.targetPost = ''
  search.type = ''
  applied.keyword = ''
  applied.targetPost = ''
  applied.type = ''
  page.value = 1
}

/* ===== 弹窗：新增 / 编辑 / 详情 ===== */
const dialogVisible = ref(false)
const mode = ref('create') // create | edit | view
const editingId = ref('')
const formRef = ref(null)
const isView = computed(() => mode.value === 'view')
const dialogTitle = computed(() => (mode.value === 'create' ? '新增薪酬项' : '薪酬项详情'))

const form = reactive({
  name: '',
  salaryType: '',
  postBelong: '',
  targetPost: '',
  cooperateMode: '',
  calcLevel: 1,
  dataObjects: [],
  filters: [],
  calcRule: { roundingMode: '四舍五入', dataFormat: '保留2位小数', paymentForm: '现金' },
  branches: [emptyBranch()]
})

const rules = {
  name: [{ required: true, message: '请输入薪酬名称', trigger: 'blur' }],
  salaryType: [{ required: true, message: '请选择薪酬类型', trigger: 'change' }],
  postBelong: [{ required: true, message: '请选择岗位归属', trigger: 'change' }],
  targetPost: [{ required: true, message: '请选择岗位对象', trigger: 'change' }],
  cooperateMode: [{ required: true, message: '请选择匹配合作模式', trigger: 'change' }],
  calcLevel: [{ required: true, message: '请选择计算层级', trigger: 'change' }]
}

/** 综合筛选「字段」下拉：按已配置的数据对象带出字段（展示为 字段（对象类型-数据对象）） */
const fieldEntries = computed(() => filterFieldEntries(form.dataObjects))

function resetForm() {
  form.name = ''
  form.salaryType = ''
  form.postBelong = ''
  form.targetPost = ''
  form.cooperateMode = ''
  form.calcLevel = 1
  form.dataObjects = []
  form.filters = []
  form.calcRule = { roundingMode: '四舍五入', dataFormat: '保留2位小数', paymentForm: '现金' }
  form.branches = [emptyBranch()]
  editingId.value = ''
  formRef.value?.clearValidate()
}

/** 行数据 → 弹窗表单（复制一份，别让编辑直接改到列表里的对象） */
function fillFromRow(nextMode, row) {
  mode.value = nextMode
  resetForm()
  editingId.value = row.id
  form.name = row.name || ''
  form.salaryType = row.salaryType || ''
  form.postBelong = row.postBelong || ''
  form.targetPost = row.targetPost || ''
  form.cooperateMode = row.cooperateMode || ''
  form.calcLevel = Number(row.calcLevel) || 1
  form.dataObjects = (row.dataObjects || []).map(o => ({ ...o }))
  form.filters = (row.filters || []).map(f => ({
    ...f,
    fieldLabel: filterFieldLabel(f.field, f.objType, f.objName)
  }))
  form.calcRule = { ...(row.calcRule || { roundingMode: '四舍五入', dataFormat: '保留2位小数', paymentForm: '现金' }) }
  form.branches = (row.branches && row.branches.length
    ? row.branches
    : [emptyBranch()]
  ).map(b => ({
    conditionType: b.conditionType || '所有',
    filterConditions: (b.filterConditions || []).map(c => ({ ...c })),
    formula: b.formula || '',
    paramFunctions: (b.paramFunctions || []).map(p => ({
      ...p,
      valueCols: [...(p.valueCols || [])],
      conds: (p.conds || []).map(c => ({ ...c }))
    }))
  }))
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
function handleDialogClosed() {
  resetForm()
  dialogVisible.value = false
}

/** 类型配置：沿用旧行为的占位提示，新窗口径下不展开新页面 */
function openTypeConfig() {
  ElMessage.info('类型配置：维护薪酬类型下拉选项（本原型不单独展开）')
}

/* ===== 数据对象 / 综合筛选 / 分支操作 ===== */
function addDataObject() {
  form.dataObjects.push(emptyDataObject())
}
function removeDataObject(index) {
  form.dataObjects.splice(index, 1)
  // 数据对象被移除后，字段文案失效的筛选行同步清掉
  const valid = new Set(fieldEntries.value.map(f => f.label))
  form.filters = form.filters.filter(f => !f.fieldLabel || valid.has(f.fieldLabel))
}
function addFilter() {
  form.filters.push(emptyFilter())
}
function removeFilter(index) {
  form.filters.splice(index, 1)
}
function onFieldChange(row, label) {
  const hit = fieldEntries.value.find(e => e.label === label)
  if (!hit) return
  row.field = hit.field
  row.objType = hit.objType
  row.objName = hit.objName
}
function onValueTypeChange(row) {
  row.value = defaultValueOf(row.valueType)
}
function addBranch() {
  form.branches.push(emptyBranch())
}
function removeBranch(index) {
  if (form.branches.length > 1) form.branches.splice(index, 1)
  else ElMessage.warning('至少保留一个分支')
}
function addBranchFilter(bIdx) {
  form.branches[bIdx].filterConditions.push({
    field: '', objType: '', objName: '', fieldLabel: '',
    op: FILTER_OPS[0], valueType: '传参', value: PARAM_VALUES[0]
  })
}
function removeBranchFilter(bIdx, fIdx) {
  form.branches[bIdx].filterConditions.splice(fIdx, 1)
}
function onBranchFieldChange(row, label) {
  const hit = fieldEntries.value.find(e => e.label === label)
  if (!hit) return
  row.field = hit.field
  row.objType = hit.objType
  row.objName = hit.objName
}

/** 运算符条：照截图顺序（括号 / 四则 / 聚合函数 / 上下取整），通用参数是单独的品牌色按钮 */
const OPERATOR_TOKENS = ['(', ')', '+', '-', '*', '/', '求和', '平均值', '最大值', '最小值', '向上取整', '向下取整']
function insertOperator(branch, token) {
  branch.formula = String(branch.formula || '') + token
}

/* ===== 提交 ===== */
async function handleSubmit() {
  if (!formRef.value) return
  const ok = await formRef.value.validate().catch(() => false)
  if (!ok) return
  const err = validateSalaryItemForm(form)
  if (err) { ElMessage.warning(err); return }
  const payload = {
    name: form.name.trim(),
    salaryType: form.salaryType,
    postBelong: form.postBelong,
    targetPost: form.targetPost,
    cooperateMode: form.cooperateMode,
    calcLevel: Number(form.calcLevel) || 1,
    dataObjects: form.dataObjects.map(o => ({ ...o })),
    filters: form.filters.map(f => ({
      field: f.field, objType: f.objType, objName: f.objName,
      op: f.op, valueType: f.valueType, value: String(f.value ?? '')
    })),
    calcRule: { ...form.calcRule },
    branches: form.branches.map(b => ({
      conditionType: b.conditionType,
      filterConditions: (b.filterConditions || []).map(c => ({ ...c })),
      formula: b.formula || '',
      paramFunctions: (b.paramFunctions || []).map(p => ({
        uid: p.uid, paramId: p.paramId, mode: p.mode || '', valueCols: [...(p.valueCols || [])],
        conds: (p.conds || []).map(c => ({ ...c })), token: p.token
      }))
    }))
  }
  if (editingId.value) {
    saveSalaryItem(payload, editingId.value)
    ElMessage.success('已保存')
  } else {
    saveSalaryItem(payload)
    ElMessage.success('已新增')
    page.value = 1
  }
  dialogVisible.value = false
}

/* ===== 通用参数插入弹窗（沿用旧组件既有能力：通用参数取数配置 + 查询条件） ===== */
const paramDialogVisible = ref(false)
const paramTargetBranch = ref(null)
const paramEditingUid = ref(null)
const paramForm = reactive({ paramId: '', mode: 'single', valueCols: [], conds: [] })
let paramUidCounter = 0

/** 插入通用参数只提供数据表：简单值没有取值要求，直接写在公式里 */
const enabledParams = computed(() => paramList.filter(p => p.enabled && p.kind === 'table'))
const selectedParam = computed(() => paramList.find(p => p.id === paramForm.paramId) || null)
const isParamTable = computed(() => selectedParam.value?.kind === 'table')

/** 结算上下文常用字段池（可自由输入扩展） */
const CONTEXT_FIELDS = ['门店所在城市', '门店名称', '门店人数', '当月客次', '回头客次数', '日期类型', '岗位', '员工工号', '结算周']

/** 列名到常用取数上下文的默认映射，减少手选 */
const PARAM_FIELD_DEFAULTS = {
  '城市': '门店所在城市',
  '门店': '门店名称',
  '岗位': '岗位',
  '回头客次数': '回头客次数',
  '日期类型': '日期类型',
  '门店人数': '门店人数',
  '月均客次': '当月客次',
  '客次量档': '当月客次',
  '天均客次档': '当月客次',
  '客次下限': '当月客次',
  '客次上限': '当月客次',
  '次数下限': '回头客次数',
  '次数上限': '回头客次数',
  '人数档': '门店人数',
  '工号': '员工工号'
}

const numericCols = computed(() => (selectedParam.value?.columns || []).filter(c => c.type === 'number'))

const valueColOptions = computed(() => {
  const cols = selectedParam.value?.columns || []
  return paramForm.mode === 'sum' ? cols.filter(c => c.type === 'number') : cols
})

const colOptionLabel = (c) => (paramForm.mode !== 'sum' ? c.name : `${c.name}（数值）`)

const pruneConditions = () => {
  const valueSet = new Set(paramForm.valueCols)
  paramForm.conds = paramForm.conds.filter(m => !valueSet.has(String(m.col ?? '').trim()))
}

const onParamModeChange = () => {
  if (paramForm.mode !== 'sum') return
  const numeric = new Set(numericCols.value.map(c => c.name))
  paramForm.valueCols = paramForm.valueCols.filter(n => numeric.has(n))
  if (!paramForm.valueCols.length && numericCols.value.length) {
    paramForm.valueCols = [numericCols.value[numericCols.value.length - 1].name]
  }
  pruneConditions()
}

const onParamChange = () => {
  const p = selectedParam.value
  if (p && p.kind === 'table') {
    const cols = p.columns || []
    paramForm.mode = 'single'
    paramForm.valueCols = cols.length ? [cols[cols.length - 1].name] : []
    paramForm.conds = []
  } else {
    paramForm.mode = 'single'
    paramForm.valueCols = []
    paramForm.conds = []
  }
}

const colTypeOf = (name) => (selectedParam.value?.columns || []).find(c => c.name === name)?.type
const opsForRow = (row) => opsForType(colTypeOf(row.col))
const conditionColOptions = (current) => {
  const valueSet = new Set(paramForm.valueCols)
  const used = new Set()
  paramForm.conds.forEach(m => {
    if (m === current) return
    if (String(m.col ?? '').trim()) used.add(String(m.col).trim())
  })
  return (selectedParam.value?.columns || []).filter(c => !valueSet.has(c.name) && !used.has(c.name))
}

const uncoveredCols = computed(() => {
  const p = selectedParam.value
  if (!p || p.kind !== 'table') return []
  const valueSet = new Set(paramForm.valueCols)
  const declared = new Set(paramForm.conds.map(c => String(c.col ?? '').trim()).filter(Boolean))
  return (p.columns || [])
    .filter(c => !valueSet.has(c.name) && !declared.has(c.name))
    .filter(c => (p.rows || []).some(r => String(r.cells?.[c.name] ?? '').trim() !== ''))
    .map(c => c.name)
})

const addCondition = () => {
  const next = conditionColOptions()[0]
  paramForm.conds.push({
    col: next?.name || '',
    op: 'eq',
    fact: next ? (PARAM_FIELD_DEFAULTS[next.name] || next.name) : ''
  })
}
const onCondColChange = (row) => {
  row.fact = PARAM_FIELD_DEFAULTS[row.col] || row.col
  if (!opsForRow(row).some(o => o.value === row.op)) row.op = 'eq'
}
const removeCondition = (index) => {
  paramForm.conds.splice(index, 1)
}

const buildParamToken = (param) => {
  if (param.kind !== 'table' || !paramForm.valueCols.length) return param.name
  return `${param.name}.${paramForm.valueCols.join('+')}`
}
const paramOfRef = (pf) => paramList.find(p => p.id === pf.paramId) || null
const paramRefName = (pf) => {
  const p = paramOfRef(pf)
  if (!p) return '（参数已删除）'
  const cols = (pf.valueCols || []).join(' + ')
  return cols ? `${p.name} · ${cols}` : p.name
}
const removeParamRef = (branch, pf) => {
  const list = branch.paramFunctions || []
  const idx = list.findIndex(d => d.uid === pf.uid)
  if (idx < 0) return
  branch.formula = String(branch.formula || '').replace(pf.token, '').replace(/\s{2,}/g, ' ').trim()
  list.splice(idx, 1)
  ElMessage.success('已移除，公式里对应的文字也删掉了')
}

const openParamFunctionDialog = (branch, existing) => {
  paramTargetBranch.value = branch
  if (!branch.paramFunctions) branch.paramFunctions = []
  if (existing) {
    paramEditingUid.value = existing.uid
    paramForm.paramId = existing.paramId
    paramForm.conds = (existing.conds || []).map(c => ({ col: c.col, op: c.op || 'eq', fact: c.fact || '' }))
    paramForm.mode = existing.mode || 'single'
    const numeric = new Set(
      (paramList.find(p => p.id === existing.paramId)?.columns || [])
        .filter(c => c.type === 'number').map(c => c.name)
    )
    paramForm.valueCols = (existing.valueCols || []).filter(n => paramForm.mode !== 'sum' || numeric.has(n))
  } else {
    paramEditingUid.value = null
    paramForm.paramId = ''
    paramForm.mode = 'single'
    paramForm.valueCols = []
    paramForm.conds = []
  }
  paramDialogVisible.value = true
}

const confirmParamFunction = () => {
  const param = selectedParam.value
  if (!param) { ElMessage.warning('请选择通用参数'); return }
  if (param.kind === 'table' && !paramForm.valueCols.length) { ElMessage.warning('请选择取值列'); return }
  if (param.kind === 'table' && paramForm.mode === 'sum') {
    const numeric = new Set(numericCols.value.map(c => c.name))
    if (paramForm.valueCols.some(n => !numeric.has(n))) { ElMessage.warning('相加只支持数值列，请重新选择'); return }
  }
  const branch = paramTargetBranch.value
  if (!branch.paramFunctions) branch.paramFunctions = []
  const token = buildParamToken(param)
  const mode = param.kind === 'table' ? paramForm.mode : ''
  const valueCols = param.kind === 'table' ? [...paramForm.valueCols] : []
  const condRows = paramForm.conds.filter(c => String(c.col ?? '').trim())
  const badCond = condRows.find(c => !String(c.fact ?? '').trim())
  if (param.kind === 'table' && badCond) { ElMessage.warning(`「${badCond.col}」这条条件要指定传入的值`); return }
  const conds = param.kind === 'table'
    ? condRows.map(c => ({ col: String(c.col).trim(), op: c.op || 'eq', fact: String(c.fact).trim() }))
    : []

  if (paramEditingUid.value) {
    const idx = branch.paramFunctions.findIndex(d => d.uid === paramEditingUid.value)
    if (idx > -1) {
      const oldToken = branch.paramFunctions[idx].token
      branch.formula = branch.formula.replaceAll(oldToken, token)
      branch.paramFunctions[idx] = {
        uid: paramEditingUid.value, paramId: param.id, mode, valueCols, conds, token
      }
    }
    ElMessage.success('已更新通用参数')
  } else {
    paramUidCounter++
    branch.formula += (branch.formula ? ' ' : '') + token
    branch.paramFunctions.push({ uid: 'pf_' + paramUidCounter, paramId: param.id, mode, valueCols, conds, token })
    ElMessage.success('已插入通用参数')
  }
  paramDialogVisible.value = false
}

const removeParamFunction = () => {
  const branch = paramTargetBranch.value
  if (!branch.paramFunctions || !paramEditingUid.value) return
  const idx = branch.paramFunctions.findIndex(d => d.uid === paramEditingUid.value)
  if (idx > -1) {
    const oldToken = branch.paramFunctions[idx].token
    branch.formula = branch.formula.replaceAll(oldToken, '').trim()
    branch.paramFunctions.splice(idx, 1)
  }
  ElMessage.success('已移除通用参数')
  paramDialogVisible.value = false
}

// 取值列改动后，条件行里不能留着同一列（值列与条件列互斥）
watch(() => paramForm.valueCols.slice(), pruneConditions)
</script>

<style scoped>
.salary-item-management {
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
.filter-bar .w-sm { width: 150px; }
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
.type-config-btn {
  border-color: hsl(var(--primary));
  color: hsl(var(--primary));
  background: hsl(var(--background));
}
.type-config-btn:hover,
.type-config-btn:focus {
  background: hsl(var(--primary) / 0.06);
  border-color: hsl(var(--primary));
  color: hsl(var(--primary));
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

</style>


