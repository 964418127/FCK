/*
  模块化薪酬 · 配置规则管理 → 扣缴项配置（纯数据 + 纯函数，node 测试可直接 import）

  口径（照 3 张交互截图）：
  · 列表列：编号 / 扣缴项类型 / 扣缴项名称 / 计算层级 / 岗位归属 / 岗位对象 / 更新时间 / 操作（详情·编辑）
    共 42 条，首屏 10 条照截图；工具条只有「+ 新增扣缴项」，没有「类型配置」。
  · 弹窗「新增扣缴项」（详情/编辑标题：扣缴项详情）：基础信息 3 列 × 2 行（扣缴名称 0/30 计数、扣缴类型、岗位归属、
    岗位对象、匹配合作模式、计算层级）→ 灰底分隔条「扣缴条件计算公式配置」→
    ① 配置数据对象（编号 / 数据对象类型 / 数据对象 / 关联数据时间 / 删除）
    ② 综合筛选（编号 / 字段[字段（对象类型-对象名）] / 判断符 / 值类型[传参·选择·输入] / 筛选值 / 删除）
    ③ 扣缴计算公式（数据取整模式 / 数据格式 / 发放形式；*扣缴项公式 → 分支1：分支条件[所有·字段筛选] + 提示 + 运算符条 + 通用参数）
    ③ 标题与提示始终可见，配置数据对象后才展示计算项。
*/
import { CONDITION_OPS, PARAM_VALUES, nowIsoText } from './configRuleObjects.js'

/* 与薪酬项同源的通用枚举 / 字段展示函数 */
export {
  POST_BELONGS, TARGET_POSTS, COOP_MODES, CALC_LEVELS,
  DATA_OBJECT_TYPES, FILTER_VALUE_TYPES,
  ROUNDING_MODES, DATA_FORMATS, PAYMENT_FORMS,
  filterFieldLabel
} from './salaryItems.js'

/** 综合筛选判断符（本地绑定，供空行工厂使用） */
export const FILTER_OPS = [...CONDITION_OPS]

/** 扣缴项类型（列表「扣缴项类型」列 / 筛选「类型」 / 弹窗「扣缴类型」同源，按截图已出现的值） */
export const DEDUCTION_TYPES = ['客户经理收入', '兼职推拿师收入47', '全职推拿师提成13', '常乐豆']

/** 配置数据对象下拉：首项为截图编辑示例引用的对象 */
export const DATA_OBJECTS = [
  '服务圈失效常乐豆13',
  '大额投诉扣款账单表',
  '物资用量',
  '考勤打卡记录',
  '客户经理客次计算相关413',
  '全职推拿师月度信息',
  '系统标准参数'
]
export const RELATED_TIME_FIELDS = ['日期', '下钟时间', '上钟时间', '订单日期', '结算日期', '创建日期', '完成日期']

/** 选择类型筛选项：截图示例为「房间卫生未打扫扣豆」，保留业务值 + 通用布尔值 */
export const DEDUCTION_CHOICE_VALUES = [
  '房间卫生未打扫扣豆',
  '离店卫生未打扫扣豆',
  '物资超标扣豆',
  '投诉扣豆',
  '考勤扣豆',
  '是',
  '否'
]

/* ===== 字段池（按数据对象带出可筛选字段） ===== */
export const OBJECT_FIELD_POOL = {
  '服务圈失效常乐豆13': ['失效类型', '人才id', '失效日期', '失效数量'],
  '大额投诉扣款账单表': ['实际扣款主体编码', '实扣金额', '投诉类型', '批次号'],
  '物资用量': ['人才库ID', '物资名称', '领用数量', '超标金额'],
  '考勤打卡记录': ['人才库ID', '出勤天数', '迟到次数', '缺卡次数'],
  '客户经理客次计算相关413': ['客户经理userid', '新员工补贴标识', '客次数', '订单数'],
  '全职推拿师月度信息': ['人才库ID', '出勤天数', '客次数', '计件提成金额'],
  '系统标准参数': ['$当前人员', '月标准工作天数', '最低工资标准']
}

/** 字段候选明细：label / field / objType / objName（给筛选行的字段下拉用） */
export function filterFieldEntries(dataObjects = []) {
  const seen = new Set()
  const list = []
  for (const o of dataObjects) {
    const fields = OBJECT_FIELD_POOL[o.objName] || []
    for (const f of fields) {
      const label = `${f}（${o.objType}-${o.objName}）`
      if (!seen.has(label)) {
        seen.add(label)
        list.push({ label, field: f, objType: o.objType, objName: o.objName })
      }
    }
  }
  return list
}

export function filterFieldOptions(dataObjects = []) {
  return filterFieldEntries(dataObjects).map(e => e.label)
}

/** 值类型切换后的默认值：传参 → $当前人员，选择 → 首个业务枚举，输入 → 空串 */
export function defaultValueOf(valueType) {
  if (valueType === '传参') return PARAM_VALUES[0]
  if (valueType === '选择') return DEDUCTION_CHOICE_VALUES[0]
  return ''
}

/* ===== 种子：首屏 10 条照截图 ===== */
const FIRST_PAGE = [
  ['1185259608868913152', '客户经理收入', '客户经理A类大额投诉扣款', 2, '业务', '客户经理', '非全日制', '2026-12-15T16:38:32'],
  ['1185259543798480896', '兼职推拿师收入47', '非全日制A类大额投诉扣款', 2, '业务', '调理师', '非全日制', '2026-12-15T16:38:16'],
  ['1185259376974233600', '全职推拿师提成13', '全日制A类大额投诉扣款', 2, '业务', '调理师', '全日制', '2026-12-15T16:37:37'],
  ['1165348437567320064', '常乐豆', '物资超标扣豆', 1, '业务', '客户经理', '非全日制', '2026-10-21T17:58:39'],
  ['1144315755450335232', '兼职推拿师收入47', '兼职房间卫生未打扫扣款20', 1, '业务', '调理师', '非全日制', '2026-08-24T17:02:16'],
  ['1144315682226176000', '兼职推拿师收入47', '兼职离店卫生打扫扣款20', 1, '业务', '调理师', '非全日制', '2026-08-24T17:01:59'],
  ['1134534607530741760', '客户经理收入', '考勤扣款', 1, '业务', '客户经理', '非全日制', '2026-07-28T17:15:29'],
  ['1134167149548523520', '客户经理收入', '出勤不达标扣款', 1, '业务', '客户经理', '非全日制', '2026-07-27T16:55:20'],
  ['1129683862275330048', '全职推拿师提成13', '已发上半月计件提成为20', 2, '业务', '调理师', '全日制', '2026-07-15T08:00:21'],
  ['1129683724521803776', '全职推拿师提成13', '已发上半月计件提成为24', 2, '业务', '调理师', '全日制', '2026-07-15T07:59:48']
]

/** 补足到 42 条的其余 32 条 */
const MORE_ROWS = [
  ['客户经理收入', '客户经理物资盘亏扣款', 1, '客户经理', '非全日制'],
  ['客户经理收入', '客户经理洗涤验收不通过扣款', 1, '客户经理', '非全日制'],
  ['客户经理收入', '客户经理投诉扣款50', 1, '客户经理', '非全日制'],
  ['客户经理收入', '客户经理迟到扣款20', 1, '客户经理', '非全日制'],
  ['客户经理收入', '客户经理卫生未打扫扣款20', 1, '客户经理', '非全日制'],
  ['兼职推拿师收入47', '兼职物资超标扣豆', 1, '调理师', '非全日制'],
  ['兼职推拿师收入47', '兼职忘打卡扣豆', 1, '调理师', '非全日制'],
  ['兼职推拿师收入47', '兼职差评扣豆', 1, '调理师', '非全日制'],
  ['兼职推拿师收入47', '兼职布草未送洗扣豆', 1, '调理师', '非全日制'],
  ['兼职推拿师收入47', '兼职离店卫生未打扫扣豆', 1, '调理师', '非全日制'],
  ['全职推拿师提成13', '全职物资超标扣豆', 1, '调理师', '全日制'],
  ['全职推拿师提成13', '全职忘打卡扣豆', 1, '调理师', '全日制'],
  ['全职推拿师提成13', '全职差评扣豆', 1, '调理师', '全日制'],
  ['全职推拿师提成13', '全职布草未送洗扣豆', 1, '调理师', '全日制'],
  ['全职推拿师提成13', '全职离店卫生未打扫扣豆', 1, '调理师', '全日制'],
  ['常乐豆', '房间卫生未打扫扣豆', 1, '调理师', '非全日制'],
  ['常乐豆', '离店卫生未打扫扣豆', 1, '调理师', '非全日制'],
  ['常乐豆', '客户投诉扣豆', 1, '客户经理', '非全日制'],
  ['常乐豆', '考勤异常扣豆', 1, '调理师', '非全日制'],
  ['常乐豆', '盘点差异扣豆', 1, '客户经理', '非全日制'],
  ['常乐豆', '服务差评扣豆', 1, '调理师', '非全日制'],
  ['常乐豆', '未送洗布草扣豆', 1, '调理师', '非全日制'],
  ['常乐豆', '门店卫生不达标扣豆', 1, '客户经理', '非全日制'],
  ['常乐豆', '迟到早退扣豆', 1, '调理师', '非全日制'],
  ['常乐豆', '缺卡扣豆', 1, '调理师', '非全日制'],
  ['常乐豆', '物资超领扣豆', 1, '客户经理', '非全日制'],
  ['常乐豆', '客户差评扣豆', 1, '客户经理', '非全日制'],
  ['常乐豆', '房间整理不合格扣豆', 1, '调理师', '非全日制'],
  ['常乐豆', '物资未归还扣豆', 1, '调理师', '非全日制'],
  ['常乐豆', '工服未清洗扣豆', 1, '调理师', '非全日制'],
  ['常乐豆', '排班未到岗扣豆', 1, '调理师', '非全日制'],
  ['常乐豆', '盘点数量不符扣豆', 1, '客户经理', '非全日制']
]

/** 截图编辑示例：兼职房间卫生未打扫扣款20 */
export function sampleItemConfig() {
  const objType = '订单'
  const objName = '服务圈失效常乐豆13'
  return {
    dataObjects: [{ objType, objName, relatedTime: '日期' }],
    filters: [
      { field: '失效类型', objType, objName, op: '等于(=)', valueType: '选择', value: '房间卫生未打扫扣豆' },
      { field: '人才id', objType, objName, op: '等于(=)', valueType: '传参', value: '$当前人员' }
    ],
    calcRule: { roundingMode: '四舍五入', dataFormat: '保留2位小数', paymentForm: '现金' },
    branches: [{ conditionType: '所有', filterConditions: [], formula: '' }]
  }
}

export function emptyDataObject() {
  return { objType: '', objName: '', relatedTime: '' }
}
export function emptyFilter() {
  return { field: '', objType: '', objName: '', op: FILTER_OPS[0], valueType: '传参', value: PARAM_VALUES[0] }
}
export function emptyBranch() {
  return { conditionType: '所有', filterConditions: [], formula: '' }
}

function defaultConfig() {
  return {
    dataObjects: [{ objType: '系统', objName: '系统标准参数', relatedTime: '结算日期' }],
    filters: [],
    calcRule: { roundingMode: '四舍五入', dataFormat: '保留2位小数', paymentForm: '现金' },
    branches: [{ conditionType: '所有', filterConditions: [], formula: '' }]
  }
}

function splitIso(iso) {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})$/)
  if (!m) return new Date(iso)
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), Number(m[6]))
}

export function seedDeductionItems() {
  const items = FIRST_PAGE.map(([id, deductionType, name, calcLevel, postBelong, targetPost, cooperateMode, updateTime], i) => ({
    id, deductionType, name, calcLevel, postBelong, targetPost, cooperateMode, updateTime,
    ...(i === 4 ? sampleItemConfig() : defaultConfig())
  }))
  let cursor = splitIso('2026-07-10T09:30:00')
  let idSeed = BigInt('1129683724521803776')
  MORE_ROWS.forEach(([deductionType, name, calcLevel, targetPost, cooperateMode], i) => {
    cursor = new Date(cursor.getTime() - (3 * 24 * 3600 + 2 * 3600 + 11 * 60) * 1000)
    idSeed = idSeed - 1000000000n - BigInt(i * 137)
    items.push({
      id: String(idSeed), deductionType, name, calcLevel,
      postBelong: '业务', targetPost, cooperateMode,
      updateTime: nowIsoText(cursor),
      ...defaultConfig()
    })
  })
  return items
}

/* ===== 纯函数：编号 / 筛选 / 校验 ===== */
export function nextDeductionItemId(list, now = Date.now()) {
  const ids = new Set(list.map(o => String(o.id)))
  let n = BigInt(Number(now)) * 1000000n
  while (ids.has(String(n))) n += 1n
  return String(n)
}

/** 列表筛选：编号/名称 关键字 + 岗位对象 + 类型（扣缴项类型） */
export function filterDeductionItems(list, { keyword = '', targetPost = '', type = '' } = {}) {
  const kw = String(keyword || '').trim().toLowerCase()
  return list.filter(it => {
    if (targetPost && it.targetPost !== targetPost) return false
    if (type && it.deductionType !== type) return false
    if (kw && !String(it.id).toLowerCase().includes(kw) && !String(it.name).toLowerCase().includes(kw)) return false
    return true
  })
}

/** 校验扣缴项表单：返回第一条错误文案（无错误返回空串） */
export function validateDeductionItemForm(form) {
  const name = String(form.name || '').trim()
  if (!name) return '请输入扣缴名称'
  if (name.length > 30) return '扣缴名称不能超过 30 个字'
  if (!form.deductionType) return '请选择扣缴类型'
  if (!form.postBelong) return '请选择岗位归属'
  if (!form.targetPost) return '请选择岗位对象'
  if (!form.cooperateMode) return '请选择匹配合作模式'
  if (![1, 2].includes(Number(form.calcLevel))) return '请选择计算层级'
  for (const o of (form.dataObjects || [])) {
    if (!o.objType || !o.objName || !o.relatedTime) return '请补全配置数据对象的三项内容'
  }
  for (const f of (form.filters || [])) {
    if (!f.field || !f.op || !f.valueType) return '请补全综合筛选条件'
    if (f.valueType === '输入' && !String(f.value || '').trim()) return '请输入筛选值'
    if (f.valueType !== '输入' && !String(f.value || '').trim()) return '请选择筛选值'
  }
  for (const b of (form.branches || [])) {
    if (!b.conditionType) return '请选择分支条件'
  }
  return ''
}
