// 配置规则管理 · 数据对象 / 元数据：种子规模（照截图分页总数 47 / 54）、筛选、编号、校验
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  seedObjects, seedMetas, filterObjects, filterMetas, summarizeFilter,
  storeTableLabel, nextObjectId, nextMetaId, validateObjectForm, validateMetaForm,
  emptyGroup
} from '../src/mock/configRuleObjects.js'

test('数据对象种子 47 条、元数据 54 条（对齐截图分页总数）', () => {
  assert.equal(seedObjects().length, 47)
  assert.equal(seedMetas().length, 54)
})

test('首行数据照截图：大额投诉扣款账单表 / 投诉 / 33 / ads_study_negotiation_deduction_task', () => {
  const o = seedObjects()[0]
  assert.equal(o.id, 'OBJ1797232465740')
  assert.equal(o.name, '大额投诉扣款账单表')
  assert.equal(o.type, '投诉')
  assert.equal(o.fieldCount, 33)
  assert.equal(o.table, 'ads_study_negotiation_deduction_task')
  assert.equal(o.fieldMap.length, 9)
  assert.equal(o.fieldMap[0].raw, 'actual_amount')
  assert.equal(o.fieldMap[0].label, '实扣金额')
  assert.equal(o.fieldMap[0].type, 'decimalv3')
  assert.equal(o.fieldMap[8].raw, 'id')
  assert.equal(o.fieldMap[8].label, '主键')
})

test('元数据首行照截图：新入职推拿师订单数 / 数值 / 客户经理客次计算相关413', () => {
  const m = seedMetas()[0]
  assert.equal(m.id, 'META1794297413816')
  assert.equal(m.name, '新入职推拿师订单数')
  assert.equal(m.resultType, '数值')
  assert.equal(m.object, '客户经理客次计算相关413')
  assert.equal(m.filterSummary, '客户经理userid,新员工补贴标识')
  const conds = m.groups[0].conditions
  assert.equal(conds.length, 2)
  assert.equal(conds[0].valueType, '传参')
  assert.equal(conds[0].value, '$当前人员')
  assert.equal(conds[1].value, '是')
})

test('编号与种子编号不撞车', () => {
  const objs = seedObjects()
  const ms = seedMetas()
  assert.notEqual(objs.some(o => o.id === 'OBJ1799000000000'), true)
  assert.equal(nextObjectId(objs, 1799000000000), 'OBJ1799000000000')
  const exist = ms[0].id
  assert.notEqual(nextMetaId(ms, exist), exist)
})

test('筛选：数据对象 编号/名称 关键字 + 类型', () => {
  const objs = seedObjects()
  assert.equal(filterObjects(objs, { keyword: '大额投诉' }).length, 1)
  assert.equal(filterObjects(objs, { keyword: 'obj1797232465740' }).length, 1)
  assert.equal(filterObjects(objs, { type: '物资盘点' }).every(o => o.type === '物资盘点'), true)
  assert.ok(filterObjects(objs, { type: '物资盘点' }).length > 0)
})

test('筛选：元数据 关键字 + 数据对象 + 结果值类型', () => {
  const ms = seedMetas()
  assert.equal(filterMetas(ms, { keyword: '新入职' }).length, 1)
  assert.equal(filterMetas(ms, { object: '客户经理客次计算相关413' }).length >= 1, true)
  assert.equal(filterMetas(ms, { resultType: '计数' }).every(m => m.resultType === '计数'), true)
})

test('默认筛选摘要：组内且 / 组间或，只列去重后的筛选项字段名', () => {
  const groups = [
    { conditions: [{ field: '客户经理userid' }, { field: '新员工补贴标识' }] },
    { conditions: [{ field: '客户经理userid' }, { field: '通道' }] }
  ]
  assert.equal(summarizeFilter(groups), '客户经理userid,新员工补贴标识,通道')
  assert.equal(summarizeFilter(emptyGroup(0).conditions.map(() => ({}))), '')
})

test('校验：新增数据对象与元数据的必填拦截', () => {
  assert.equal(validateObjectForm({ name: '', type: '投诉', table: 'x' }), '请输入数据对象名称')
  assert.equal(validateObjectForm({ name: 'x', type: '', table: 'x' }), '请选择数据对象类型')
  assert.equal(validateObjectForm({ name: 'x', type: '投诉', table: '' }), '请选择关联库表')
  assert.equal(validateObjectForm({ name: 'x', type: '投诉', table: 't' }), '')

  const base = {
    name: 'x', object: 'o', resultType: '计数', field: '客次数',
    groups: [{ conditions: [{ field: 'a', op: '等于(=)', valueType: '传参', value: '$当前人员' }] }]
  }
  assert.equal(validateMetaForm(base), '')
  assert.equal(validateMetaForm({ ...base, groups: [{ conditions: [{ field: 'a', op: '', valueType: '传参', value: 'x' }] }] }), '请填写完整的默认筛选条件')
  assert.equal(validateMetaForm({ ...base, field: '' }), '请选择关联字段')
})

test('关联库表展示名照截图格式', () => {
  assert.equal(storeTableLabel('大额投诉扣款账单表'), '通用(薪酬核算-通用-大额投诉扣款账单表)')
})
