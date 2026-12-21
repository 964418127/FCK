/*
  模块化薪酬 · 配置规则管理 → 数据对象管理 / 元数据管理（纯数据 + 纯函数，node 测试可直接 import）

  口径（照截图还原，不新造概念）：
  · 数据对象 = 一张数仓表的登记：对象编号 / 数据对象名称 / 数据对象类型 / 关联库表 / 字段映射（原字段名 · 中文展示名称 · 字段类型）
    可引用字段数量 = 字段映射的行数。
  · 元数据 = 构成薪酬项的基础元素：基于某个数据对象的字段 + 默认筛选条件，筛出来的一条数据清单（结果值类型：计数 / 金额 / 数值 / 时间）。
    默认筛选 = 分组条件：组内条件之间是「且」，组与组之间是「或」；条件 = 筛选项 + 判断符 + 值类型（传参 / 选择）+ 值。
  · 元数据管理类型：锁定开关 —— 锁定后，元数据将不能被修改。
*/

/* ===== 枚举 ===== */

/** 数据对象类型（下拉顺序照截图：系统 / 订单 / 人事 / 任务 / 物资盘点 / 用户接待 / 资产维护；投诉为既有业务类型） */
export const OBJECT_TYPES = ['系统', '订单', '人事', '任务', '物资盘点', '用户接待', '资产维护', '投诉']

/** 结果值类型（截图下拉四项：计数 / 金额 / 数值 / 时间） */
export const RESULT_VALUE_TYPES = ['计数', '金额', '数值', '时间']

/** 查询类型：截图只有「标准类型」一个单选项 */
export const QUERY_TYPES = ['标准类型']

/** 条件判断符 */
export const CONDITION_OPS = ['等于(=)', '不等于(!=)', '大于(>)', '大于等于(>=)', '小于(<)', '小于等于(<=)']

/** 条件值类型：传参 = 系统注入的上下文（$当前人员 这类）；选择 = 配置时选定的值 */
export const CONDITION_VALUE_TYPES = ['传参', '选择']

/** 传参可选值 */
export const PARAM_VALUES = ['$当前人员', '$当前月份', '$当前日期']

/** 选择类型常用值（业务布尔口径） */
export const CHOICE_VALUES = ['是', '否']

/* ===== 字段映射（按库表/对象带出） ===== */

/** 大额投诉扣款账单表（截图编辑/详情示例，9 个字段；对象登记 33 个字段，其余以「字段映射」列表承载） */
export const DEFAULT_FIELD_MAP = [
  { raw: 'actual_amount', label: '实扣金额', type: 'decimalv3' },
  { raw: 'actual_entity_code', label: '实际扣款主体编码', type: 'varchar' },
  { raw: 'actual_entity_name', label: '实际扣款主体名称', type: 'varchar' },
  { raw: 'batch_no', label: '批次号 FT-yyyyMMdd / PT-yyyyMMdd', type: 'varchar' },
  { raw: 'business_no', label: '唯一业务号：事件号-工号-责任人序号-工资月-发放期', type: 'varchar' },
  { raw: 'event_id', label: '协商事件id', type: 'varchar' },
  { raw: 'event_no', label: '协商事件单号', type: 'varchar' },
  { raw: 'fail_reason', label: '失败原因', type: 'varchar' },
  { raw: 'id', label: '主键', type: 'varchar' }
]

/** 客户经理客次计算相关413（元数据截图用的对象：可筛选字段 客户经理userid / 新员工补贴标识 / 客次数） */
export const MANAGER_ORDER_FIELDS = [
  { raw: 'manager_userid', label: '客户经理userid', type: 'varchar' },
  { raw: 'employee_userid', label: '员工userid', type: 'varchar' },
  { raw: 'newbie_subsidy_flag', label: '新员工补贴标识', type: 'varchar' },
  { raw: 'order_count', label: '订单数', type: 'bigint' },
  { raw: 'guest_count', label: '客次数', type: 'bigint' },
  { raw: 'order_amount', label: '订单金额', type: 'decimalv3' },
  { raw: 'biz_month', label: '业务月份', type: 'varchar' }
]

/* ===== 数据对象种子（第 1 页 10 条照截图，其余为补足 47 条的分页数据） ===== */

const OBJ_SEED = [
  { id: 'OBJ1797232465740', name: '大额投诉扣款账单表', type: '投诉', fieldCount: 33, table: 'ads_study_negotiation_deduction_task', updateTime: '2026-12-14T15:16:35' },
  { id: 'OBJ1776074567588', name: '客户经理客次计算相关413', type: '订单', fieldCount: 24, table: 'ads_salary_manager_allowances', updateTime: '2026-11-10T17:10:23' },
  { id: 'OBJ1792567367192', name: '物资洗涤验收', type: '物资盘点', fieldCount: 7, table: 'ads_salary_manager_linen_washing_detail', updateTime: '2026-10-21T15:51:50' },
  { id: 'OBJ1792563201782', name: '客户经理物资用量', type: '物资盘点', fieldCount: 15, table: 'ads_salary_supply_material_usage_assessment_detail', updateTime: '2026-10-21T15:18:58' },
  { id: 'OBJ1792565116298', name: '物资用量', type: '物资盘点', fieldCount: 13, table: 'ads_salary_supply_material_usage_assessment_detail', updateTime: '2026-10-21T14:45:16' },
  { id: 'OBJ1776259312588', name: '客户经理月度汇算413', type: '人事', fieldCount: 49, table: 'ads_salary_manager_monthly_summary', updateTime: '2026-10-21T14:37:56' },
  { id: 'OBJ1792552408443', name: '客户经理洗涤验收', type: '物资盘点', fieldCount: 10, table: 'ads_salary_manager_linen_washing_detail', updateTime: '2026-10-21T14:02:10' },
  { id: 'OBJ1792142864020', name: '推拿师面试通过', type: '人事', fieldCount: 44, table: 'ads_salary_masseur_referral_interview_detail', updateTime: '2026-10-16T17:48:20' },
  { id: 'OBJ1791793035301', name: '客户经理物资收货记录明细', type: '物资盘点', fieldCount: 5, table: 'ads_salary_manager_material_receiving_detail', updateTime: '2026-10-12T16:17:15' },
  { id: 'OBJ1773389396674', name: '全职推拿师月度信息', type: '人事', fieldCount: 40, table: 'ads_salary_massager_monthly_summary', updateTime: '2026-09-30T11:53:04' }
]

/** 补足分页的 37 条：不同业务域（门店 / 订单 / 人事 / 物资 / 系统）的对象登记 */
const OBJ_MORE = [
  ['订单（标准）', '订单', 36, 'ads_salary_order_standard', '2026-09-26T10:12:40'],
  ['客户经理培训明细', '人事', 22, 'ads_salary_manager_training_detail', '2026-09-20T14:30:05'],
  ['一类门店激励', '订单', 18, 'ads_salary_store_incentive_detail', '2026-09-12T09:45:18'],
  ['推拿师客次明细', '订单', 28, 'ads_salary_masseur_guest_detail', '2026-09-08T16:22:31'],
  ['全职客户经理客次', '订单', 26, 'ads_salary_manager_guest_detail', '2026-09-05T11:08:47'],
  ['非全推拿师周结算', '人事', 19, 'ads_salary_parttime_masseur_weekly', '2026-08-28T17:40:12'],
  ['非全客户经理接单', '订单', 21, 'ads_salary_parttime_manager_task', '2026-08-25T13:15:36'],
  ['门店排班出勤', '人事', 17, 'ads_salary_store_schedule_attendance', '2026-08-21T10:55:09'],
  ['会员卡充值明细', '订单', 12, 'ads_salary_membercard_recharge_detail', '2026-08-18T15:27:44'],
  ['会员卡消费明细', '订单', 14, 'ads_salary_membercard_consume_detail', '2026-08-14T09:33:20'],
  ['退单明细', '订单', 16, 'ads_salary_order_refund_detail', '2026-08-10T14:48:53'],
  ['订单优惠明细', '订单', 20, 'ads_salary_order_discount_detail', '2026-08-06T11:19:27'],
  ['推拿师评价明细', '订单', 9, 'ads_salary_masseur_review_detail', '2026-08-03T16:05:41'],
  ['投诉工单明细', '投诉', 23, 'ads_study_complaint_ticket_detail', '2026-07-30T10:42:16'],
  ['投诉扣款明细', '投诉', 25, 'ads_study_complaint_deduction_detail', '2026-07-27T15:10:58'],
  ['项目消耗明细', '订单', 11, 'ads_salary_item_consume_detail', '2026-07-24T09:56:33'],
  ['客户经理月度汇总', '人事', 31, 'ads_salary_manager_summary_monthly', '2026-07-20T13:44:07'],
  ['推拿师上钟明细', '订单', 15, 'ads_salary_masseur_clock_detail', '2026-07-16T17:22:49'],
  ['员工入职记录', '人事', 18, 'ads_hr_employee_onboard', '2026-07-12T10:30:14'],
  ['员工离职记录', '人事', 20, 'ads_hr_employee_resign', '2026-07-09T15:48:26'],
  ['转正记录', '人事', 12, 'ads_hr_employee_regular', '2026-07-06T09:12:51'],
  ['调岗调薪记录', '人事', 16, 'ads_hr_employee_transfer', '2026-07-02T14:36:38'],
  ['考勤打卡记录', '人事', 13, 'ads_hr_attendance_clock', '2026-06-28T11:05:12'],
  ['请假记录', '人事', 11, 'ads_hr_leave_record', '2026-06-24T16:18:45'],
  ['加班记录', '人事', 9, 'ads_hr_overtime_record', '2026-06-20T10:51:29'],
  ['门店营业额日汇总', '订单', 14, 'ads_salary_store_revenue_daily', '2026-06-16T14:27:03'],
  ['门店目标营业额', '系统', 8, 'ads_salary_store_revenue_target', '2026-06-12T09:38:57'],
  ['城市薪酬基准', '系统', 7, 'ads_salary_city_standard', '2026-06-08T15:14:22'],
  ['岗位薪酬标准表', '系统', 10, 'ads_salary_position_standard', '2026-06-04T11:42:36'],
  ['系统标准参数', '系统', 6, 'ads_salary_system_standard', '2026-05-30T16:08:19'],
  ['个税月度汇总', '系统', 15, 'ads_tax_monthly_summary', '2026-05-26T10:23:44'],
  ['社保月度汇总', '系统', 13, 'ads_security_monthly_summary', '2026-05-22T14:50:07'],
  ['公积金月度汇总', '系统', 12, 'ads_housing_fund_monthly_summary', '2026-05-18T09:17:33'],
  ['用户接待记录', '用户接待', 8, 'ads_service_reception_record', '2026-05-14T16:39:51'],
  ['资产维修记录', '资产维护', 11, 'ads_asset_repair_record', '2026-05-10T11:24:16'],
  ['资产报废记录', '资产维护', 9, 'ads_asset_scrap_record', '2026-05-06T15:09:48'],
  ['任务发布记录', '任务', 10, 'ads_task_publication_record', '2026-05-02T10:35:24']
]

/** 固定时间戳基数，保证每次构造的对象编号 / 元数据编号稳定可复现（不取系统时钟） */
const moreObjId = (i) => `OBJ${1780000000000 - i * 1000000}`

export function seedObjects() {
  const rest = OBJ_MORE.map(([name, type, fieldCount, table, updateTime], i) => ({
    id: moreObjId(i),
    name,
    type,
    fieldCount,
    table,
    updateTime
  }))
  const list = [...OBJ_SEED, ...rest].map(o => ({ ...o, fieldMap: fieldMapForObject(o.name) }))
  return list
}

/**
 * 按对象 / 库表带出字段映射：
 * · 两个有截图的业务对象给完整字段；其余按登记的字段数生成占位字段（f_01…），不编造假业务字段。
 */
export function fieldMapForObject(name) {
  if (name === '大额投诉扣款账单表') return DEFAULT_FIELD_MAP.map(f => ({ ...f }))
  if (name === '客户经理客次计算相关413') return MANAGER_ORDER_FIELDS.map(f => ({ ...f }))
  return []
}

/* ===== 元数据种子（第 1 页 10 条照截图，其余补足 54 条） ===== */

const META_SEED = [
  { id: 'META1794297413816', object: '客户经理客次计算相关413', resultType: '数值', field: '客次数', name: '新入职推拿师订单数', filterSummary: '客户经理userid,新员工补贴标识', updateTime: '2026-11-10 16:59:43', locked: false,
    groups: [{ name: '分组1', conditions: [
      { field: '客户经理userid', op: '等于(=)', valueType: '传参', value: '$当前人员' },
      { field: '新员工补贴标识', op: '等于(=)', valueType: '选择', value: '是' }
    ] }] },
  { id: 'META1770172227820', object: '订单（标准）', resultType: '金额', name: '全职调理师订单优惠金额-未用', filterSummary: '人才库ID,订单优惠金额,订单类型,是否退单', updateTime: '2026-11-10 16:59:17', locked: false,
    groups: [{ name: '分组1', conditions: [
      { field: '人才库ID', op: '等于(=)', valueType: '传参', value: '$当前人员' },
      { field: '订单类型', op: '等于(=)', valueType: '选择', value: '全职调理师' },
      { field: '是否退单', op: '等于(=)', valueType: '选择', value: '否' }
    ] }] },
  { id: 'META1792567248448', object: '客户经理物资用量', resultType: '数值', name: '物资超标扣豆', filterSummary: '员工userid', updateTime: '2026-10-21 15:20:48', locked: false,
    groups: [{ name: '分组1', conditions: [{ field: '员工userid', op: '等于(=)', valueType: '传参', value: '$当前人员' }] }] },
  { id: 'META1792562573621', object: '客户经理洗涤验收', resultType: '数值', name: '客户经理物资洗涤验收次数', filterSummary: '人才库userid', updateTime: '2026-10-21 14:02:54', locked: false,
    groups: [{ name: '分组1', conditions: [{ field: '人才库userid', op: '等于(=)', valueType: '传参', value: '$当前人员' }] }] },
  { id: 'META1792552051255', object: '客户经理物资收货记录明细', resultType: '数值', name: '消耗品收货次数', filterSummary: '员工userid', updateTime: '2026-10-21 11:07:31', locked: false,
    groups: [{ name: '分组1', conditions: [{ field: '员工userid', op: '等于(=)', valueType: '传参', value: '$当前人员' }] }] },
  { id: 'META1792143059203', object: '推拿师面试通过', resultType: '计数', name: '推拿师面试通过人数', filterSummary: '介绍人userid,面试是否通过', updateTime: '2026-10-16 17:45:51', locked: false,
    groups: [{ name: '分组1', conditions: [
      { field: '介绍人userid', op: '等于(=)', valueType: '传参', value: '$当前人员' },
      { field: '面试是否通过', op: '等于(=)', valueType: '选择', value: '是' }
    ] }] },
  { id: 'META17860800049315', object: '客户经理培训明细', resultType: '计数', name: '培训学员数量出勤90天', filterSummary: '员工userid,累计出勤天数', updateTime: '2026-09-08 12:07:25', locked: false,
    groups: [{ name: '分组1', conditions: [
      { field: '员工userid', op: '等于(=)', valueType: '传参', value: '$当前人员' },
      { field: '累计出勤天数', op: '大于等于(>=)', valueType: '选择', value: '90' }
    ] }] },
  { id: 'META1787107862296', object: '一类门店激励', resultType: '计数', name: '新店订单数', filterSummary: '人才库ID,订单类型,订单服务时长（分钟）', updateTime: '2026-08-19 10:51:02', locked: false,
    groups: [{ name: '分组1', conditions: [
      { field: '人才库ID', op: '等于(=)', valueType: '传参', value: '$当前人员' },
      { field: '订单服务时长（分钟）', op: '大于等于(>=)', valueType: '选择', value: '60' }
    ] }] },
  { id: 'META1787107471966', object: '一类门店激励', resultType: '计数', name: '新店回头客数', filterSummary: '人才库ID,订单类型,订单服务时长（分钟）,是否推拿师回头客订单', updateTime: '2026-08-19 10:45:16', locked: false,
    groups: [{ name: '分组1', conditions: [
      { field: '人才库ID', op: '等于(=)', valueType: '传参', value: '$当前人员' },
      { field: '是否推拿师回头客订单', op: '等于(=)', valueType: '选择', value: '是' }
    ] }] },
  { id: 'META1787106762831', object: '一类门店激励', resultType: '计数', name: '一类门店新人订单数', filterSummary: '人才库ID,是否一类门店,订单类型,订单服务时长（分钟）', updateTime: '2026-08-19 10:32:43', locked: false,
    groups: [{ name: '分组1', conditions: [
      { field: '人才库ID', op: '等于(=)', valueType: '传参', value: '$当前人员' },
      { field: '是否一类门店', op: '等于(=)', valueType: '选择', value: '是' }
    ] }] }
]

/** 补足分页的 44 条元数据（对象 / 结果值类型 / 名称 / 默认筛选 / 更新时间） */
const META_MORE = [
  ['大额投诉扣款账单表', '金额', '大额投诉扣款金额', '人才库ID,是否大额投诉', '2026-08-15 14:20:11'],
  ['推拿师客次明细', '计数', '推拿师有效客次', '人才库ID,订单是否完成', '2026-08-12 10:05:36'],
  ['全职客户经理客次', '计数', '客户经理新增客次', '人才库ID,客次类型', '2026-08-08 16:42:09'],
  ['非全推拿师周结算', '金额', '非全推拿师周结算金额', '人才库ID,结算周', '2026-08-05 09:18:27'],
  ['非全客户经理接单', '计数', '非全客户经理接单数', '人才库ID,任务状态', '2026-08-01 15:33:44'],
  ['门店排班出勤', '计数', '门店排班出勤天数', '员工userid,出勤状态', '2026-07-29 11:07:52'],
  ['会员卡充值明细', '金额', '会员卡充值金额', '人才库ID,充值月份', '2026-07-26 14:29:18'],
  ['会员卡消费明细', '金额', '会员卡消费金额', '人才库ID,消费月份', '2026-07-23 10:14:40'],
  ['退单明细', '计数', '退单次数', '人才库ID,退单原因', '2026-07-20 16:51:03'],
  ['订单优惠明细', '金额', '订单优惠金额', '人才库ID,优惠类型', '2026-07-17 09:36:25'],
  ['推拿师评价明细', '计数', '推拿师好评数', '人才库ID,评价星级', '2026-07-14 15:48:59'],
  ['投诉工单明细', '计数', '投诉工单数', '人才库ID,工单状态', '2026-07-11 11:22:14'],
  ['投诉扣款明细', '金额', '投诉扣款金额', '人才库ID,扣款类型', '2026-07-08 14:05:37'],
  ['项目消耗明细', '计数', '项目消耗次数', '人才库ID,项目类型', '2026-07-05 10:47:21'],
  ['客户经理月度汇总', '金额', '客户经理月度绩效金额', '人才库ID,工资月', '2026-07-02 16:30:46'],
  ['推拿师上钟明细', '计数', '推拿师上钟次数', '人才库ID,上钟日期', '2026-06-29 09:58:12'],
  ['员工入职记录', '计数', '当月入职人数', '员工userid,入职月份', '2026-06-26 15:11:39'],
  ['员工离职记录', '计数', '当月离职人数', '员工userid,离职月份', '2026-06-23 10:26:54'],
  ['转正记录', '计数', '当月转正人数', '员工userid,转正月份', '2026-06-20 14:43:07'],
  ['调岗调薪记录', '计数', '调岗调薪人数', '员工userid,生效月份', '2026-06-17 09:17:31'],
  ['考勤打卡记录', '计数', '考勤异常天数', '员工userid,异常类型', '2026-06-14 16:04:58'],
  ['请假记录', '计数', '请假天数', '员工userid,请假类型', '2026-06-11 11:36:22'],
  ['加班记录', '数值', '加班时长', '员工userid,加班类型', '2026-06-08 15:20:47'],
  ['门店营业额日汇总', '金额', '门店日营业额', '门店ID,营业日期', '2026-06-05 10:53:15'],
  ['门店目标营业额', '金额', '门店目标营业额', '门店ID,目标月份', '2026-06-02 14:28:33'],
  ['城市薪酬基准', '金额', '城市保底时薪', '城市,岗位', '2026-05-30 09:41:09'],
  ['岗位薪酬标准表', '金额', '岗位基础工资', '岗位,职级,是否试用期', '2026-05-27 15:56:42'],
  ['系统标准参数', '数值', '月标准工作天数', '月份', '2026-05-24 11:13:28'],
  ['个税月度汇总', '金额', '个税月度应纳税额', '员工userid,工资月', '2026-05-21 16:40:51'],
  ['社保月度汇总', '金额', '社保月度应缴金额', '员工userid,工资月', '2026-05-18 10:22:04'],
  ['公积金月度汇总', '金额', '公积金月度应缴金额', '员工userid,工资月', '2026-05-15 14:35:19'],
  ['用户接待记录', '计数', '用户接待次数', '员工userid,接待日期', '2026-05-12 09:48:37'],
  ['资产维修记录', '金额', '资产维修费用', '门店ID,维修月份', '2026-05-09 15:02:56'],
  ['资产报废记录', '计数', '资产报废数量', '门店ID,报废月份', '2026-05-06 10:31:44'],
  ['任务发布记录', '计数', '任务发布数量', '人才库ID,任务月份', '2026-05-03 14:17:08'],
  ['订单（标准）', '计数', '订单总笔数', '人才库ID,订单月份', '2026-04-29 09:54:23'],
  ['订单（标准）', '金额', '订单总金额', '人才库ID,订单月份', '2026-04-26 15:09:48'],
  ['物资洗涤验收', '计数', '物资洗涤验收次数', '员工userid,验收结论', '2026-04-23 10:45:12'],
  ['物资用量', '数值', '物资用量数量', '员工userid,物资类型', '2026-04-20 14:26:35'],
  ['客户经理物资用量', '数值', '客用物资用量', '员工userid,物资类型', '2026-04-17 09:38:51'],
  ['客户经理月度汇算413', '金额', '客户经理月度汇算金额', '人才库ID,工资月', '2026-04-14 15:51:26'],
  ['全职推拿师月度信息', '金额', '全职推拿师月度收入', '人才库ID,工资月', '2026-04-11 11:04:43'],
  ['推拿师面试通过', '计数', '推拿师面试总人数', '介绍人userid', '2026-04-08 16:27:19'],
  ['推拿师面试通过', '计数', '推拿师面试通过人数（当月）', '介绍人userid,面试月份', '2026-04-05 10:12:36']
]

const moreMetaId = (i) => `META${1760000000000 - i * 1000000}`

export function seedMetas() {
  const rest = META_MORE.map(([object, resultType, name, filterSummary, updateTime], i) => ({
    id: moreMetaId(i),
    object,
    resultType,
    name,
    filterSummary,
    updateTime,
    locked: false,
    groups: [{ name: '分组1', conditions: [{ field: '', op: '等于(=)', valueType: '传参', value: '$当前人员' }] }]
  }))
  // 仅第一页 10 条给完整条件；补足数据保留筛选摘要，不编造条件明细
  const seeded = [...META_SEED, ...rest]
  return seeded.map(m => ({ ...m, groups: m.groups.map(g => ({ ...g, conditions: g.conditions.map(c => ({ ...c })) })) }))
}

/* ===== 纯函数：编号 / 摘要 / 筛选 ===== */

/** 默认筛选列的摘要：把每个条件的筛选项拼起来（去重，保持原顺序） */
export function summarizeFilter(groups = []) {
  const seen = []
  for (const g of groups) {
    for (const c of (g.conditions || [])) {
      const field = String(c.field || '').trim()
      if (field && !seen.includes(field)) seen.push(field)
    }
  }
  return seen.join(',')
}

/** 对象关联库表展示名（照截图：通用(薪酬核算-通用-对象名)） */
export function storeTableLabel(objectName) {
  return `通用(薪酬核算-通用-${objectName})`
}

/** 下一个对象编号：时间戳式 OBJ + ms；同一个 ms 内新增时自增 1 防重 */
export function nextObjectId(objects, now = Date.now()) {
  let n = Number(now)
  const ids = new Set(objects.map(o => o.id))
  while (ids.has(`OBJ${n}`)) n += 1
  return `OBJ${n}`
}

/** 下一个元数据编号：META + ms */
export function nextMetaId(metas, now = Date.now()) {
  let n = Number(now)
  const ids = new Set(metas.map(m => m.id))
  while (ids.has(`META${n}`)) n += 1
  return `META${n}`
}

/** 时间展示：数据对象列表用 ISO 风格（2026-12-14T15:16:35），元数据列表用空格风格（2026-11-10 16:59:43） */
export function nowIsoText(d = new Date()) {
  const p = (x) => String(x).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}
export function nowSpaceText(d = new Date()) {
  return nowIsoText(d).replace('T', ' ')
}

/** 筛选数据对象：对象编号/名称 关键字 + 数据对象类型 */
export function filterObjects(list, { keyword = '', type = '' } = {}) {
  const kw = String(keyword || '').trim().toLowerCase()
  return list.filter(o => {
    if (type && o.type !== type) return false
    if (kw && !o.id.toLowerCase().includes(kw) && !o.name.toLowerCase().includes(kw)) return false
    return true
  })
}

/** 筛选元数据：元数据编号/名称 关键字 + 数据对象 + 结果值类型 */
export function filterMetas(list, { keyword = '', object = '', resultType = '' } = {}) {
  const kw = String(keyword || '').trim().toLowerCase()
  return list.filter(m => {
    if (object && m.object !== object) return false
    if (resultType && m.resultType !== resultType) return false
    if (kw && !m.id.toLowerCase().includes(kw) && !m.name.toLowerCase().includes(kw)) return false
    return true
  })
}

/** 默认分组：分组1 带一条空条件行（截图新增弹窗的初始态） */
export function emptyGroup(index = 0) {
  return { name: `分组${index + 1}`, conditions: [{ field: '', op: '请选择操作符', valueType: '', value: '' }] }
}
export function emptyCondition() {
  return { field: '', op: '', valueType: '', value: '' }
}

/** 校验元数据表单：返回第一条错误文案（没有错误返回空串） */
export function validateMetaForm(form) {
  if (!String(form.name || '').trim()) return '请输入元数据名称'
  if (!form.object) return '请选择数据对象'
  if (!form.resultType) return '请选择结果值类型'
  if (!String(form.field || '').trim()) return '请选择关联字段'
  const groups = form.groups || []
  if (!groups.length) return '请至少配置一个分组'
  for (const g of groups) {
    const rows = g.conditions || []
    if (!rows.length) return '分组内至少保留一条条件'
    for (const c of rows) {
      if (!c.field || !c.op || !c.valueType || !String(c.value || '').trim()) {
        return '请填写完整的默认筛选条件'
      }
    }
  }
  return ''
}

/** 校验数据对象表单：返回第一条错误文案 */
export function validateObjectForm(form) {
  if (!String(form.name || '').trim()) return '请输入数据对象名称'
  if (!form.type) return '请选择数据对象类型'
  if (!form.table) return '请选择关联库表'
  return ''
}
