// 配置规则管理 · 薪酬项配置的运行期数据源：
// 列表页、新增/编辑/详情弹窗共用同一份薪酬项；mock/salaryItems.js 只放种子与纯函数（node 测试直接 import）。
import { reactive } from 'vue'
import { seedSalaryItems, nextSalaryItemId } from './salaryItems.js'
import { nowIsoText } from './configRuleObjects.js'

export const salaryItemList = reactive(seedSalaryItems())

/** 薪酬项的新增 / 修改 */
export function saveSalaryItem(payload, editId = '') {
  if (editId) {
    const target = salaryItemList.find(o => o.id === editId)
    if (!target) return null
    Object.assign(target, payload, { updateTime: nowIsoText() })
    return target
  }
  const record = {
    id: nextSalaryItemId(salaryItemList),
    ...payload,
    updateTime: nowIsoText()
  }
  salaryItemList.unshift(record)
  return record
}
