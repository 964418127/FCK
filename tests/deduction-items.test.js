// 配置规则管理 · 扣缴项配置：种子规模（42 条 / 首屏 10 条照截图）、筛选、编号、校验、字段展示
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  DEDUCTION_TYPES, DEDUCTION_CHOICE_VALUES,
  POST_BELONGS, TARGET_POSTS, COOP_MODES, CALC_LEVELS,
  FILTER_OPS, FILTER_VALUE_TYPES,
  seedDeductionItems, nextDeductionItemId, filterDeductionItems, validateDeductionItemForm,
  filterFieldLabel, filterFieldOptions, filterFieldEntries, defaultValueOf,
  emptyDataObject, emptyFilter, emptyBranch, sampleItemConfig
} from '../src/mock/deductionItems.js'

test('扣缴项种子 42 条，编号唯一', () => {
  const list = seedDeductionItems()
  assert.equal(list.length, 42)
  assert.equal(new Set(list.map(x => x.id)).size, 42)
})

test('首屏 10 条照截图（第一页）', () => {
  const rows = seedDeductionItems().slice(0, 10).map(x => [x.id, x.deductionType, x.name, x.calcLevel, x.postBelong, x.targetPost, x.updateTime])
  assert.deepEqual(rows, [
    ['1185259608868913152', '客户经理收入', '客户经理A类大额投诉扣款', 2, '业务', '客户经理', '2026-12-15T16:38:32'],
    ['1185259543798480896', '兼职推拿师收入47', '非全日制A类大额投诉扣款', 2, '业务', '调理师', '2026-12-15T16:38:16'],
    ['1185259376974233600', '全职推拿师提成13', '全日制A类大额投诉扣款', 2, '业务', '调理师', '2026-12-15T16:37:37'],
    ['1165348437567320064', '常乐豆', '物资超标扣豆', 1, '业务', '客户经理', '2026-10-21T17:58:39'],
    ['1144315755450335232', '兼职推拿师收入47', '兼职房间卫生未打扫扣款20', 1, '业务', '调理师', '2026-08-24T17:02:16'],
    ['1144315682226176000', '兼职推拿师收入47', '兼职离店卫生打扫扣款20', 1, '业务', '调理师', '2026-08-24T17:01:59'],
    ['1134534607530741760', '客户经理收入', '考勤扣款', 1, '业务', '客户经理', '2026-07-28T17:15:29'],
    ['1134167149548523520', '客户经理收入', '出勤不达标扣款', 1, '业务', '客户经理', '2026-07-27T16:55:20'],
    ['1129683862275330048', '全职推拿师提成13', '已发上半月计件提成为20', 2, '业务', '调理师', '2026-07-15T08:00:21'],
    ['1129683724521803776', '全职推拿师提成13', '已发上半月计件提成为24', 2, '业务', '调理师', '2026-07-15T07:59:48']
  ])
})

test('编辑示例：服务圈失效常乐豆13 / 日期 / 两条综合筛选', () => {
  const item = seedDeductionItems().find(x => x.id === '1144315755450335232')
  assert.equal(item.name, '兼职房间卫生未打扫扣款20')
  assert.deepEqual(item.dataObjects, [{ objType: '订单', objName: '服务圈失效常乐豆13', relatedTime: '日期' }])
  const rows = item.filters.map(f => [filterFieldLabel(f.field, f.objType, f.objName), f.op, f.valueType, f.value])
  assert.deepEqual(rows, [
    ['失效类型（订单-服务圈失效常乐豆13）', '等于(=)', '选择', '房间卫生未打扫扣豆'],
    ['人才id（订单-服务圈失效常乐豆13）', '等于(=)', '传参', '$当前人员']
  ])
  assert.deepEqual(item.calcRule, { roundingMode: '四舍五入', dataFormat: '保留2位小数', paymentForm: '现金' })
  assert.equal(item.branches.length, 1)
})

test('枚举：扣缴类型 / 岗位归属 / 岗位对象 / 合作模式 / 计算层级 / 筛选值类型', () => {
  assert.deepEqual(DEDUCTION_TYPES, ['客户经理收入', '兼职推拿师收入47', '全职推拿师提成13', '常乐豆'])
  assert.deepEqual(POST_BELONGS, ['业务', '职能', '管理'])
  assert.deepEqual(TARGET_POSTS, ['调理师', '客户经理', '总部岗位'])
  assert.deepEqual(COOP_MODES, ['非全日制', '全日制', '劳务合作'])
  assert.deepEqual(CALC_LEVELS, [1, 2])
  assert.deepEqual(FILTER_OPS, ['等于(=)', '不等于(!=)', '大于(>)', '大于等于(>=)', '小于(<)', '小于等于(<=)'])
  assert.deepEqual(FILTER_VALUE_TYPES, ['传参', '选择', '输入'])
  assert.equal(DEDUCTION_CHOICE_VALUES[0], '房间卫生未打扫扣豆')
})

test('筛选：关键字（编号/名称）+ 岗位对象 + 类型', () => {
  const list = seedDeductionItems()
  assert.equal(filterDeductionItems(list, { keyword: '1185259608868913152' }).length, 1)
  assert.equal(filterDeductionItems(list, { keyword: '大额投诉' }).length, 3)
  assert.equal(filterDeductionItems(list, { type: '常乐豆' }).length, 18)
  assert.equal(filterDeductionItems(list, { targetPost: '调理师' }).length, 27)
  assert.equal(filterDeductionItems(list, { type: '兼职推拿师收入47', targetPost: '调理师' }).length, 8)
  assert.equal(filterDeductionItems(list, {}).length, 42)
})

test('下一个扣缴项编号：19 位数字且撞号自增', () => {
  const list = seedDeductionItems()
  const id = nextDeductionItemId(list, 1797481689293)
  assert.equal(id.length, 19)
  assert.equal(list.some(x => x.id === id), false)
  const id2 = nextDeductionItemId([...list, { id }], 1797481689293)
  assert.notEqual(id2, id)
})

test('校验：基础信息必填与长度限制', () => {
  assert.equal(validateDeductionItemForm({}), '请输入扣缴名称')
  assert.equal(validateDeductionItemForm({ name: 'x'.repeat(31) }), '扣缴名称不能超过 30 个字')
  assert.equal(validateDeductionItemForm({ name: '扣款' }), '请选择扣缴类型')
  const base = { name: '扣款', deductionType: '常乐豆', postBelong: '业务', targetPost: '调理师', cooperateMode: '非全日制', calcLevel: 1, dataObjects: [], filters: [], branches: [{ conditionType: '所有' }] }
  assert.equal(validateDeductionItemForm(base), '')
  assert.equal(validateDeductionItemForm({ ...base, postBelong: '' }), '请选择岗位归属')
  assert.equal(validateDeductionItemForm({ ...base, targetPost: '' }), '请选择岗位对象')
  assert.equal(validateDeductionItemForm({ ...base, cooperateMode: '' }), '请选择匹配合作模式')
  assert.equal(validateDeductionItemForm({ ...base, calcLevel: 3 }), '请选择计算层级')
})

test('校验：数据对象 / 综合筛选 / 分支', () => {
  const base = { name: '扣款', deductionType: '常乐豆', postBelong: '业务', targetPost: '调理师', cooperateMode: '非全日制', calcLevel: 1 }
  assert.equal(validateDeductionItemForm({ ...base, dataObjects: [{ objType: '订单', objName: '', relatedTime: '日期' }] }), '请补全配置数据对象的三项内容')
  assert.equal(validateDeductionItemForm({ ...base, filters: [{ field: '', op: '等于(=)', valueType: '传参', value: '$当前人员' }] }), '请补全综合筛选条件')
  assert.equal(validateDeductionItemForm({ ...base, filters: [{ field: '人才id', op: '等于(=)', valueType: '输入', value: '' }] }), '请输入筛选值')
  assert.equal(validateDeductionItemForm({ ...base, filters: [{ field: '人才id', op: '等于(=)', valueType: '传参', value: '' }] }), '请选择筛选值')
  assert.equal(validateDeductionItemForm({ ...base, branches: [{ conditionType: '' }] }), '请选择分支条件')
})

test('字段展示：字段（数据对象类型-数据对象）与候选去重', () => {
  assert.equal(filterFieldLabel('人才id', '订单', '服务圈失效常乐豆13'), '人才id（订单-服务圈失效常乐豆13）')
  const dataObjects = sampleItemConfig().dataObjects
  assert.deepEqual(filterFieldOptions(dataObjects).slice(0, 2), ['失效类型（订单-服务圈失效常乐豆13）', '人才id（订单-服务圈失效常乐豆13）'])
  assert.equal(filterFieldEntries(dataObjects).length, 4)
  assert.equal(filterFieldEntries([...dataObjects, ...dataObjects]).length, 4)
})

test('值类型默认值与空行工厂', () => {
  assert.equal(defaultValueOf('传参'), '$当前人员')
  assert.equal(defaultValueOf('选择'), '房间卫生未打扫扣豆')
  assert.equal(defaultValueOf('输入'), '')
  assert.deepEqual(emptyDataObject(), { objType: '', objName: '', relatedTime: '' })
  assert.deepEqual(emptyFilter(), { field: '', objType: '', objName: '', op: '等于(=)', valueType: '传参', value: '$当前人员' })
  assert.deepEqual(emptyBranch(), { conditionType: '所有', filterConditions: [], formula: '' })
})
