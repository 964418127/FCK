/*
  模块化薪酬 · 配置规则管理 → 薪酬项配置（纯数据 + 纯函数，node 测试可直接 import）

  口径（照 4 张交互截图升级）：
  · 列表列：编号 / 薪酬项类型 / 薪酬项名称 / 计算层级 / 岗位归属 / 岗位对象 / 更新时间 / 操作（详情·编辑）
    共 96 条、首屏 10 条照截图。
  · 筛选：编号/名称 关键字 + 岗位对象 + 类型（薪酬项类型）。
  · 弹窗「新增薪酬项」（编辑/详情标题：薪酬项详情）：基础信息 3 列 × 2 行（薪酬名称 0/30 计数、薪酬类型、岗位归属、
    岗位对象、匹配合作模式、计算层级）→ 灰底分隔条「薪酬条件计算公式配置」→
    ① 配置数据对象（编号 / 数据对象类型 / 数据对象 / 关联数据时间 / 删除）
    ② 综合筛选（编号 / 字段[字段（对象类型-对象名）] / 判断符 / 值类型[传参·选择·输入] / 筛选值 / 删除）
    ③ 薪酬计算公式（数据取整模式 / 数据格式 / 发放形式；*薪酬项公式 → 分支1：分支条件[所有·字段筛选] + 提示 + 运算符条 + 通用参数）
    ③ 标题与提示始终可见；配置数据对象后才展示计算项（截图新增空态止于标题与提示）。
*/
import { CONDITION_OPS, PARAM_VALUES, CHOICE_VALUES, nowIsoText } from './configRuleObjects.js'

/* ===== 枚举 ===== */

/** 薪酬项类型（列表「薪酬项类型」列 / 筛选「类型」 / 弹窗「薪酬类型」同源） */
export const SALARY_TYPES = ['兼职推拿师收入47', '常乐豆', '客户经理收入', '全职推拿师收入', '全职客户经理收入']

export const POST_BELONGS = ['业务', '职能', '管理']
export const TARGET_POSTS = ['调理师', '客户经理', '总部岗位']
export const COOP_MODES = ['非全日制', '全日制', '劳务合作']
export const CALC_LEVELS = [1, 2]

/** 配置数据对象下拉 */
export const DATA_OBJECT_TYPES = ['系统', '订单', '人事', '任务', '物资盘点', '用户接待', '资产维护', '投诉']
export const DATA_OBJECTS = ['一类门店激励', '订单（标准）', '客户经理客次计算相关413', '大额投诉扣款账单表', '全职推拿师月度信息', '系统标准参数']
export const RELATED_TIME_FIELDS = ['下钟时间', '上钟时间', '订单日期', '结算日期', '创建日期', '完成日期']

/** 综合筛选：判断符沿用数据对象口径；值类型新增「输入」 */
export const FILTER_OPS = [...CONDITION_OPS]
export const FILTER_VALUE_TYPES = ['传参', '选择', '输入']

/** 薪酬计算公式：取整模式 / 数据格式 / 发放形式 */
export const ROUNDING_MODES = ['四舍五入', '向上取整', '向下取整']
export const DATA_FORMATS = ['保留2位小数', '保留1位小数', '取整']
export const PAYMENT_FORMS = ['现金', '常乐豆']

/* ===== 字段池（按数据对象带出可筛选字段） ===== */

export const OBJECT_FIELD_POOL = {
  '一类门店激励': ['人才库ID', '是否一类门店', '冷门时段订单补贴', '订单服务时长（分钟）', '订单类型', '订单服务金额', '订单数量', '是否推拿师回头客订单'],
  '订单（标准）': ['人才库ID', '订单类型', '是否退单', '订单优惠金额', '订单服务时长（分钟）', '订单金额'],
  '客户经理客次计算相关413': ['客户经理userid', '新员工补贴标识', '客次数', '订单数'],
  '大额投诉扣款账单表': ['实际扣款主体编码', '实扣金额', '投诉类型', '批次号'],
  '全职推拿师月度信息': ['人才库ID', '出勤天数', '客次数', '计件提成金额'],
  '系统标准参数': ['$当前人员', '月标准工作天数', '最低工资标准']
}

/** 字段展示写法：字段（数据对象类型-数据对象） */
export function filterFieldLabel(field, objType, objName) {
  return `${field}（${objType}-${objName}）`
}

/** 已配置数据对象 → 字段下拉候选（value 即展示文案，确保与筛选行一致） */
export function filterFieldOptions(dataObjects = []) {
  return filterFieldEntries(dataObjects).map(e => e.label)
}

/** 字段候选明细：label / field / objType / objName（给筛选行的字段下拉用） */
export function filterFieldEntries(dataObjects = []) {
  const seen = new Set()
  const list = []
  for (const o of dataObjects) {
    const fields = OBJECT_FIELD_POOL[o.objName] || []
    for (const f of fields) {
      const label = filterFieldLabel(f, o.objType, o.objName)
      if (!seen.has(label)) {
        seen.add(label)
        list.push({ label, field: f, objType: o.objType, objName: o.objName })
      }
    }
  }
  return list
}

/** 值类型切换后的默认值：传参 → $当前人员，选择 → 是，输入 → 空串 */
export function defaultValueOf(valueType) {
  if (valueType === '传参') return PARAM_VALUES[0]
  if (valueType === '选择') return CHOICE_VALUES[0]
  return ''
}

/* ===== 种子：首屏 10 条照截图 ===== */

const FIRST_PAGE = [
  ['1175113311742648320', '兼职推拿师收入47', '一类门店冷门时段订单补贴', 1, '业务', '调理师', '非全日制', '2026-11-17T16:40:46'],
  ['1172584630784729088', '常乐豆', '新入职推拿师客户经理获豆', 1, '业务', '客户经理', '非全日制', '2026-11-10T17:12:42'],
  ['1172513301221871616', '兼职推拿师收入47', '兼职推拿师面试激励47', 1, '业务', '调理师', '非全日制', '2026-11-10T12:29:15'],
  ['1170011464623226880', '常乐豆', '采购物资验收获豆', 1, '业务', '客户经理', '非全日制', '2026-11-03T14:47:51'],
  ['1170009669096210432', '常乐豆', '布草送洗获豆', 1, '业务', '客户经理', '非全日制', '2026-11-03T14:40:43'],
  ['1165351560927096832', '客户经理收入', '2级运算客户经理保底', 2, '业务', '客户经理', '非全日制', '2026-10-21T18:11:03'],
  ['1165298641670352896', '常乐豆', '客户经理盘点获豆', 1, '业务', '客户经理', '非全日制', '2026-10-21T14:40:46'],
  ['1162443692968013824', '常乐豆', '2级计算保底获豆', 2, '业务', '调理师', '非全日制', '2026-10-13T17:36:14'],
  ['1157646483974029312', '常乐豆', '全职推拿师保底获豆', 2, '业务', '调理师', '非全日制', '2026-09-30T11:53:50'],
  ['1154845709967659008', '兼职推拿师收入47', '非全日制基础提成36', 1, '业务', '调理师', '非全日制', '2026-09-22T18:24:33']
]

/** 补足到 96 条的其余 86 条（业务用词沿用既有薪酬项：提成 / 加班费 / 保底 / 激励 / 补贴 / 扣款 / 获豆） */
const MORE_NAMES = [
  ['全职推拿师收入', '全职推拿师计件提成', 1, '调理师'],
  ['全职推拿师收入', '全职推拿师超时加班费', 1, '调理师'],
  ['全职推拿师收入', '全职推拿师超产值奖金', 1, '调理师'],
  ['全职推拿师收入', '全职推拿师节假日加班费', 1, '调理师'],
  ['全职推拿师收入', '全职推拿师全勤奖', 1, '调理师'],
  ['全职推拿师收入', '全职推拿师投诉扣款', 1, '调理师'],
  ['全职推拿师收入', '2级计算全职推拿师保底', 2, '调理师'],
  ['全职推拿师收入', '全职推拿师新店开业激励', 1, '调理师'],
  ['全职推拿师收入', '全职推拿师回头客激励', 1, '调理师'],
  ['全职推拿师收入', '全职推拿师物资用量扣款', 1, '调理师'],
  ['全职客户经理收入', '全职客户经理客次提成', 1, '客户经理'],
  ['全职客户经理收入', '全职客户经理超时加班费', 1, '客户经理'],
  ['全职客户经理收入', '全职客户经理超产值奖金', 1, '客户经理'],
  ['全职客户经理收入', '全职客户经理节假日加班费', 1, '客户经理'],
  ['全职客户经理收入', '全职客户经理全勤奖', 1, '客户经理'],
  ['全职客户经理收入', '全职客户经理投诉扣款', 1, '客户经理'],
  ['全职客户经理收入', '2级计算全职客户经理保底', 2, '客户经理'],
  ['全职客户经理收入', '全职客户经理培训带教激励', 1, '客户经理'],
  ['全职客户经理收入', '全职客户经理物资用量扣款', 1, '客户经理'],
  ['全职客户经理收入', '全职客户经理门店盘点激励', 1, '客户经理'],
  ['客户经理收入', '客户经理客次提成', 1, '客户经理'],
  ['客户经理收入', '客户经理新店支持激励', 1, '客户经理'],
  ['客户经理收入', '客户经理物资收货激励', 1, '客户经理'],
  ['客户经理收入', '客户经理洗涤验收激励', 1, '客户经理'],
  ['客户经理收入', '客户经理物资用量扣款', 1, '客户经理'],
  ['客户经理收入', '客户经理盘点扣款', 1, '客户经理'],
  ['客户经理收入', '客户经理投诉扣款', 1, '客户经理'],
  ['客户经理收入', '客户经理面试激励', 1, '客户经理'],
  ['客户经理收入', '2级运算客户经理保底补贴', 2, '客户经理'],
  ['客户经理收入', '客户经理超产值奖金', 1, '客户经理'],
  ['兼职推拿师收入47', '兼职推拿师计件提成', 1, '调理师'],
  ['兼职推拿师收入47', '兼职推拿师超时加班费', 1, '调理师'],
  ['兼职推拿师收入47', '兼职推拿师超产值奖金', 1, '调理师'],
  ['兼职推拿师收入47', '兼职推拿师节假日加班费', 1, '调理师'],
  ['兼职推拿师收入47', '兼职推拿师投诉扣款', 1, '调理师'],
  ['兼职推拿师收入47', '兼职推拿师回头客激励', 1, '调理师'],
  ['兼职推拿师收入47', '兼职推拿师一类门店补贴', 1, '调理师'],
  ['兼职推拿师收入47', '兼职推拿师冷门时段补贴', 1, '调理师'],
  ['兼职推拿师收入47', '2级运算兼职推拿师保底', 2, '调理师'],
  ['兼职推拿师收入47', '非全日制基础提成47', 1, '调理师'],
  ['常乐豆', '全职推拿师客次获豆', 1, '调理师'],
  ['常乐豆', '全职推拿师超时获豆', 1, '调理师'],
  ['常乐豆', '全职推拿师好评获豆', 1, '调理师'],
  ['常乐豆', '全职推拿师回头客获豆', 1, '调理师'],
  ['常乐豆', '全职客户经理客次获豆', 1, '客户经理'],
  ['常乐豆', '全职客户经理培训获豆', 1, '客户经理'],
  ['常乐豆', '全职客户经理盘点获豆', 1, '客户经理'],
  ['常乐豆', '客户经理物资验收获豆', 1, '客户经理'],
  ['常乐豆', '客户经理洗涤验收获豆', 1, '客户经理'],
  ['常乐豆', '新店开业获豆', 1, '客户经理'],
  ['常乐豆', '兼职推拿师面试激励获豆', 1, '调理师'],
  ['常乐豆', '兼职客户经理接单获豆', 1, '客户经理'],
  ['常乐豆', '员工推荐入职获豆', 1, '总部岗位'],
  ['常乐豆', '门店盘点获豆', 1, '客户经理'],
  ['全职推拿师收入', '全职推拿师培训带教激励', 1, '调理师'],
  ['全职推拿师收入', '全职推拿师新店支持激励', 1, '调理师'],
  ['全职推拿师收入', '全职推拿师社保补贴', 1, '调理师'],
  ['全职推拿师收入', '全职推拿师公积金补贴', 1, '调理师'],
  ['全职客户经理收入', '全职客户经理新店支持激励', 1, '客户经理'],
  ['全职客户经理收入', '全职客户经理社保补贴', 1, '客户经理'],
  ['全职客户经理收入', '全职客户经理公积金补贴', 1, '客户经理'],
  ['全职客户经理收入', '全职客户经理交通补贴', 1, '客户经理'],
  ['客户经理收入', '客户经理交通补贴', 1, '客户经理'],
  ['客户经理收入', '客户经理通讯补贴', 1, '客户经理'],
  ['兼职推拿师收入47', '兼职推拿师交通补贴', 1, '调理师'],
  ['兼职推拿师收入47', '兼职推拿师返聘补贴', 1, '调理师'],
  ['全职推拿师收入', '全职推拿师返聘补贴', 1, '调理师'],
  ['全职推拿师收入', '全职推拿师驻店补贴', 1, '调理师'],
  ['全职客户经理收入', '全职客户经理驻店补贴', 1, '客户经理'],
  ['常乐豆', '推拿师推荐入职获豆', 1, '调理师'],
  ['常乐豆', '客户经理推荐入职获豆', 1, '客户经理'],
  ['常乐豆', '推拿师培训带教获豆', 1, '调理师'],
  ['常乐豆', '客户经理带教获豆', 1, '客户经理'],
  ['常乐豆', '门店布草送洗获豆', 1, '客户经理'],
  ['常乐豆', '门店物资盘亏扣豆', 1, '客户经理'],
  ['常乐豆', '推拿师投诉扣豆', 1, '调理师'],
  ['常乐豆', '客户经理投诉扣豆', 1, '客户经理'],
  ['全职推拿师收入', '全职推拿师节假日加班补贴', 1, '调理师'],
  ['全职客户经理收入', '全职客户经理节假日加班补贴', 1, '客户经理'],
  ['兼职推拿师收入47', '兼职推拿师节假日加班补贴', 1, '调理师'],
  ['客户经理收入', '客户经理新店开业激励', 1, '客户经理'],
  ['全职推拿师收入', '2级计算全职推拿师保底差额', 2, '调理师'],
  ['全职客户经理收入', '2级计算全职客户经理保底差额', 2, '客户经理'],
  ['兼职推拿师收入47', '2级计算兼职推拿师保底差额', 2, '调理师'],
  ['全职客户经理收入', '全职客户经理夜班补贴', 1, '客户经理'],
  ['常乐豆', '推拿师夜班获豆', 1, '调理师']
]

/** 首条（截图 3/4 的详情样本）的完整配置 */
export function firstItemConfig() {
  const dObj = { objType: '订单', objName: '一类门店激励', relatedTime: '下钟时间' }
  return {
    dataObjects: [{ ...dObj }],
    filters: [
      { field: '人才库ID', objType: '订单', objName: '一类门店激励', op: '等于(=)', valueType: '传参', value: '$当前人员' },
      { field: '是否一类门店', objType: '订单', objName: '一类门店激励', op: '等于(=)', valueType: '选择', value: '是' },
      { field: '冷门时段订单补贴', objType: '订单', objName: '一类门店激励', op: '大于(>)', valueType: '输入', value: '0' },
      { field: '订单服务时长（分钟）', objType: '订单', objName: '一类门店激励', op: '大于等于(>=)', valueType: '输入', value: '40' }
    ],
    calcRule: { roundingMode: '四舍五入', dataFormat: '保留2位小数', paymentForm: '现金' },
    branches: [{ conditionType: '所有', filterConditions: [], formula: '一类门店冷门时段订单补贴' }]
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

/** 通用默认配置（非首条的种子只给能演示的占位配置，不编造业务公式） */
function defaultConfig(level) {
  return {
    dataObjects: [{ objType: '系统', objName: '系统标准参数', relatedTime: '结算日期' }],
    filters: [],
    calcRule: { roundingMode: '四舍五入', dataFormat: '保留2位小数', paymentForm: '现金' },
    branches: [{ conditionType: '所有', filterConditions: [], formula: '' }]
  }
}

function splitIso(iso) {
  // 2026-11-17T16:40:46 → 逐条递减的补足时间
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})$/)
  if (!m) return new Date(iso)
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), Number(m[6]))
}

export function seedSalaryItems() {
  const items = []
  // 首屏 10 条
  FIRST_PAGE.forEach(([id, salaryType, name, calcLevel, postBelong, targetPost, cooperateMode, updateTime], i) => {
    const item = { id, salaryType, name, calcLevel, postBelong, targetPost, cooperateMode, updateTime }
    if (i === 0) return items.push({ ...item, ...firstItemConfig() })
    return items.push({ ...item, ...defaultConfig(calcLevel) })
  })
  // 其余 86 条：时间从 2026-09-18 起每条递减 2 天 / 3 小时，编号取递减序号
  let cursor = splitIso('2026-09-18T10:12:00')
  let idSeed = BigInt('1154100000000000000')
  MORE_NAMES.forEach(([salaryType, name, calcLevel, targetPost], i) => {
    cursor = new Date(cursor.getTime() - (2 * 24 * 3600 + 3 * 3600 + 7 * 60) * 1000)
    idSeed = idSeed - 1000000000n - BigInt(i * 137)
    items.push({
      id: String(idSeed),
      salaryType,
      name,
      calcLevel,
      postBelong: '业务',
      targetPost,
      cooperateMode: '非全日制',
      updateTime: nowIsoText(cursor),
      ...defaultConfig(calcLevel)
    })
  })
  return items
}

/* ===== 纯函数：编号 / 筛选 / 校验 ===== */

/** 下一个薪酬项编号：时间戳（ms）× 10^6 起的 19 位数字编号，撞号自增 */
export function nextSalaryItemId(list, now = Date.now()) {
  const ids = new Set(list.map(o => String(o.id)))
  let n = BigInt(Number(now)) * 1000000n
  while (ids.has(String(n))) n += 1n
  return String(n)
}

/** 列表筛选：编号/名称 关键字 + 岗位对象 + 类型（薪酬项类型） */
export function filterSalaryItems(list, { keyword = '', targetPost = '', type = '' } = {}) {
  const kw = String(keyword || '').trim().toLowerCase()
  return list.filter(it => {
    if (targetPost && it.targetPost !== targetPost) return false
    if (type && it.salaryType !== type) return false
    if (kw && !String(it.id).toLowerCase().includes(kw) && !String(it.name).toLowerCase().includes(kw)) return false
    return true
  })
}

/** 校验薪酬项表单：返回第一条错误文案（无错误返回空串） */
export function validateSalaryItemForm(form) {
  const name = String(form.name || '').trim()
  if (!name) return '请输入薪酬名称'
  if (name.length > 30) return '薪酬名称不能超过 30 个字'
  if (!form.salaryType) return '请选择薪酬类型'
  if (!form.postBelong) return '请选择岗位归属'
  if (!form.targetPost) return '请选择岗位对象'
  if (!form.cooperateMode) return '请选择匹配合作模式'
  if (![1, 2].includes(Number(form.calcLevel))) return '请选择计算层级'
  const dObjs = form.dataObjects || []
  for (const o of dObjs) {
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
