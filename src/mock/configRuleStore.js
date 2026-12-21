// 配置规则管理 · 数据对象 / 元数据的运行期数据源：
// 列表页、新增/编辑/详情弹窗共用同一份对象；mock/configRuleObjects.js 只放种子与纯函数（node 测试直接 import）。
import { reactive } from 'vue'
import {
  seedObjects, seedMetas,
  nextObjectId, nextMetaId, nowIsoText, nowSpaceText
} from './configRuleObjects.js'

export const objectList = reactive(seedObjects())
export const metaList = reactive(seedMetas())

/** 数据对象的新增 / 修改：只改这里，列表与元数据的「数据对象」下拉同步 */
export function saveObject(payload, editId = '') {
  if (editId) {
    const target = objectList.find(o => o.id === editId)
    if (!target) return null
    Object.assign(target, { ...payload, updateTime: nowIsoText() })
    return target
  }
  const record = {
    id: nextObjectId(objectList),
    ...payload,
    updateTime: nowIsoText()
  }
  objectList.unshift(record)
  return record
}

/** 元数据的新增 / 修改 */
export function saveMeta(payload, editId = '') {
  const clean = {
    name: payload.name,
    queryType: payload.queryType || '标准类型',
    object: payload.object,
    resultType: payload.resultType,
    field: payload.field || '',
    locked: !!payload.locked,
    groups: payload.groups,
    filterSummary: payload.filterSummary || ''
  }
  if (editId) {
    const target = metaList.find(m => m.id === editId)
    if (!target) return null
    Object.assign(target, clean, { updateTime: nowSpaceText() })
    return target
  }
  const record = {
    id: nextMetaId(metaList),
    ...clean,
    updateTime: nowSpaceText()
  }
  metaList.unshift(record)
  return record
}
