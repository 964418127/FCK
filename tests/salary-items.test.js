// 配置规则管理 · 薪酬项配置：种子规模（96 条 / 首屏 10 条照截图）、筛选、编号、校验、字段展示
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  SALARY_TYPES, POST_BELONGS, TARGET_POSTS, COOP_MODES, CALC_LEVELS,
  FILTER_OPS, FILTER_VALUE_TYPES,
  seedSalaryItems, nextSalaryItemId, filterSalaryItems, validateSalaryItemForm,
  filterFieldLabel, filterFieldOptions, filterFieldEntries, defaultValueOf,
  emptyDataObject, emptyFilter, emptyBranch, firstItemConfig
} from '../src/mock/salaryItems.js'

test('薪酬项种子 96 条，编号唯一', () => {
  const list = seedSalaryItems()
  assert.equal(list.length, 96)
  assert.equal(new Set(list.map(x => x.id)).size, 96)
})

test('首屏 10 条照截图（第一页）', () => {
  const rows = seedSalaryItems().slice(0, 10).map(x => [x.id, x.salaryType, x.name, x.calcLevel, x.postBelong, x.targetPost, x.updateTime])
  assert.deepEqual(rows, [
    ['1175113311742648320', '兼职推拿师收入47', '一类门店冷门时段订单补贴', 1, '业务', '调理师', '2026-11-17T16:40:46'],
    ['1172584630784729088', '常乐豆', '新入职推拿师客户经理获豆', 1, '业务', '客户经理', '2026-11-10T17:12:42'],
    ['1172513301221871616', '兼职推拿师收入47', '兼职推拿师面试激励47', 1, '业务', '调理师', '2026-11-10T12:29:15'],
    ['1170011464623226880', '常乐豆', '采购物资验收获豆', 1, '业务', '客户经理', '2026-11-03T14:47:51'],
    ['1170009669096210432', '常乐豆', '布草送洗获豆', 1, '业务', '客户经理', '2026-11-03T14:40:43'],
    ['1165351560927096832', '客户经理收入', '2级运算客户经理保底', 2, '业务', '客户经理', '2026-10-21T18:11:03'],
    ['1165298641670352896', '常乐豆', '客户经理盘点获豆', 1, '业务', '客户经理', '2026-10-21T14:40:46'],
    ['1162443692968013824', '常乐豆', '2级计算保底获豆', 2, '业务', '调理师', '2026-10-13T17:36:14'],
    ['1157646483974029312', '常乐豆', '全职推拿师保底获豆', 2, '业务', '调理师', '2026-09-30T11:53:50'],
    ['1154845709967659008', '兼职推拿师收入47', '非全日制基础提成36', 1, '业务', '调理师', '2026-09-22T18:24:33']
  ])
})

test('首条（详情样本）带完整配置：1 个数据对象 / 4 条综合筛选 / 现金 / 分支1', () => {
  const first = seedSalaryItems()[0]
  assert.equal(first.cooperateMode, '非全日制')
  assert.equal(first.dataObjects.length, 1)
  assert.deepEqual(first.dataObjects[0], { objType: '订单', objName: '一类门店激励', relatedTime: '下钟时间' })
  const rows = first.filters.map(f => [filterFieldLabel(f.field, f.objType, f.objName), f.op, f.valueType, f.value])
  assert.deepEqual(rows, [
    ['人才库ID（订单-一类门店激励）', '等于(=)', '传参', '$当前人员'],
    ['是否一类门店（订单-一类门店激励）', '等于(=)', '选择', '是'],
    ['冷门时段订单补贴（订单-一类门店激励）', '大于(>)', '输入', '0'],
    ['订单服务时长（分钟）（订单-一类门店激励）', '大于等于(>=)', '输入', '40']
  ])
  assert.equal(first.calcRule.roundingMode, '四舍五入')
  assert.equal(first.calcRule.dataFormat, '保留2位小数')
  assert.equal(first.calcRule.paymentForm, '现金')
  assert.equal(first.branches.length, 1)
  assert.equal(first.branches[0].conditionType, '所有')
  assert.equal(first.branches[0].formula, '一类门店冷门时段订单补贴')
})

test('枚举：类型 / 岗位归属 / 岗位对象 / 合作模式 / 计算层级 / 筛选值类型', () => {
  assert.deepEqual(SALARY_TYPES, ['兼职推拿师收入47', '常乐豆', '客户经理收入', '全职推拿师收入', '全职客户经理收入'])
  assert.deepEqual(POST_BELONGS, ['业务', '职能', '管理'])
  assert.deepEqual(TARGET_POSTS, ['调理师', '客户经理', '总部岗位'])
  assert.deepEqual(COOP_MODES, ['非全日制', '全日制', '劳务合作'])
  assert.deepEqual(CALC_LEVELS, [1, 2])
  assert.deepEqual(FILTER_OPS, ['等于(=)', '不等于(!=)', '大于(>)', '大于等于(>=)', '小于(<)', '小于等于(<=)'])
  assert.deepEqual(FILTER_VALUE_TYPES, ['传参', '选择', '输入'])
})

test('筛选：关键字（编号/名称）+ 岗位对象 + 类型', () => {
  const list = seedSalaryItems()
  assert.equal(filterSalaryItems(list, { keyword: '1175113311742648320' }).length, 1)
  assert.equal(filterSalaryItems(list, { keyword: '冷门时段' }).length >= 1, true)
  assert.equal(filterSalaryItems(list, { type: '常乐豆' }).length, 29)
  assert.equal(filterSalaryItems(list, { targetPost: '客户经理' }).length, 49)
  assert.equal(filterSalaryItems(list, { type: '常乐豆', targetPost: '客户经理' }).length, 17)
  assert.equal(filterSalaryItems(list, {}).length, 96)
})

test('下一个薪酬项编号：19 位数字且撞号自增', () => {
  const list = seedSalaryItems()
  const id = nextSalaryItemId(list, 1797481689293)
  assert.equal(id.length, 19)
  assert.equal(list.some(x => x.id === id), false)
  const id2 = nextSalaryItemId(list, 1797481689293)
  assert.equal(id2, id)
})

test('表单校验：必填项 + 名称 30 字上限 + 筛选行完整性', () => {
  const ok = { name: '测试项', salaryType: '常乐豆', postBelong: '业务', targetPost: '调理师', cooperateMode: '非全日制', calcLevel: 1, dataObjects: [], filters: [], branches: [] }
  assert.equal(validateSalaryItemForm({}), '请输入薪酬名称')
  assert.equal(validateSalaryItemForm({ ...ok, name: 'a'.repeat(31) }), '薪酬名称不能超过 30 个字')
  assert.equal(validateSalaryItemForm({ ...ok, salaryType: '' }), '请选择薪酬类型')
  assert.equal(validateSalaryItemForm({ ...ok, postBelong: '' }), '请选择岗位归属')
  assert.equal(validateSalaryItemForm({ ...ok, targetPost: '' }), '请选择岗位对象')
  assert.equal(validateSalaryItemForm({ ...ok, cooperateMode: '' }), '请选择匹配合作模式')
  assert.equal(validateSalaryItemForm({ ...ok, calcLevel: 3 }), '请选择计算层级')
  assert.equal(validateSalaryItemForm(ok), '')
  assert.equal(validateSalaryItemForm({ ...ok, dataObjects: [{ objType: '订单', objName: '', relatedTime: '' }] }), '请补全配置数据对象的三项内容')
  assert.equal(validateSalaryItemForm({ ...ok, filters: [{ field: '', op: '等于(=)', valueType: '传参', value: '$当前人员' }] }), '请补全综合筛选条件')
  assert.equal(validateSalaryItemForm({ ...ok, filters: [{ field: 'x', op: '等于(=)', valueType: '输入', value: '' }] }), '请输入筛选值')
  assert.equal(validateSalaryItemForm({ ...ok, filters: [{ field: 'x', op: '大于(>)', valueType: '输入', value: '0' }] }), '')
})

test('字段展示：字段（对象类型-数据对象），按已配置数据对象带出候选', () => {
  assert.equal(filterFieldLabel('人才库ID', '订单', '一类门店激励'), '人才库ID（订单-一类门店激励）')
  const opts = filterFieldOptions([{ objType: '订单', objName: '一类门店激励' }])
  assert.equal(opts.includes('冷门时段订单补贴（订单-一类门店激励）'), true)
  assert.equal(opts.includes('订单服务时长（分钟）（订单-一类门店激励）'), true)
  assert.equal(filterFieldOptions([]).length, 0)
  const entries = filterFieldEntries([{ objType: '订单', objName: '一类门店激励' }])
  assert.equal(entries[0].field, '人才库ID')
  assert.equal(entries[0].objType, '订单')
  assert.equal(entries[0].objName, '一类门店激励')
})

test('值类型切换默认值：传参→$当前人员，选择→是，输入→空', () => {
  assert.equal(defaultValueOf('传参'), '$当前人员')
  assert.equal(defaultValueOf('选择'), '是')
  assert.equal(defaultValueOf('输入'), '')
})

test('空行工厂：数据对象 / 筛选 / 分支', () => {
  assert.deepEqual(emptyDataObject(), { objType: '', objName: '', relatedTime: '' })
  assert.deepEqual(emptyFilter(), { field: '', objType: '', objName: '', op: '等于(=)', valueType: '传参', value: '$当前人员' })
  assert.deepEqual(emptyBranch(), { conditionType: '所有', filterConditions: [], formula: '' })
  assert.equal(firstItemConfig().dataObjects.length, 1)
})
