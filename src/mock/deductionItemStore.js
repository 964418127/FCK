// 配置规则管理 · 扣缴项配置的运行期数据源：
// 列表页、新增/编辑/详情弹窗共用同一份扣缴项；mock/deductionItems.js 只放种子与纯函数。
import { reactive } from 'vue'
import { seedDeductionItems, nextDeductionItemId } from './deductionItems.js'
import { nowIsoText } from './configRuleObjects.js'

export const deductionItemList = reactive(seedDeductionItems())

/** 扣缴项的新增 / 修改 */
export function saveDeductionItem(payload, editId = '') {
  if (editId) {
    const target = deductionItemList.find(o => o.id === editId)
    if (!target) return null
    Object.assign(target, payload, { updateTime: nowIsoText() })
    return target
  }
  const record = {
    id: nextDeductionItemId(deductionItemList),
    ...payload,
    updateTime: nowIsoText()
  }
  deductionItemList.unshift(record)
  return record
}
