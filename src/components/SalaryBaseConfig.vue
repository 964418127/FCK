<template>
  <div class="detail-config-block">
    <h5>{{ title }}</h5>
    <div class="info-grid">
      <div class="info-item">
        <span class="info-label">计算周期频次</span>
        <span class="info-value" v-if="!editable">{{ slip.frequency }}</span>
        <el-select v-else v-model="slip.frequency" style="width: 110px;">
          <el-option v-for="f in FREQUENCIES" :key="f" :label="f" :value="f" />
        </el-select>
      </div>
      <div class="info-item">
        <span class="info-label">计算日期节点</span>
        <span class="info-value" v-if="!editable">{{ formatPath(calcPath) }}</span>
        <el-cascader
          v-else
          v-model="calcPath"
          :options="calcOptions"
          :props="cascaderProps"
          separator=" / "
          style="width: 150px;"
        />
      </div>
      <div class="info-item">
        <span class="info-label">数据日期起</span>
        <span class="info-value" v-if="!editable">{{ formatPath(startPath) }}</span>
        <el-cascader
          v-else
          v-model="startPath"
          :options="startOptions"
          :props="cascaderProps"
          separator=" / "
          style="width: 150px;"
        />
      </div>
      <div class="info-item">
        <span class="info-label">数据日期止</span>
        <span class="info-value" v-if="!editable">{{ formatPath(endPath) }}</span>
        <el-cascader
          v-else
          v-model="endPath"
          :options="endOptions"
          :props="cascaderProps"
          separator=" / "
          style="width: 150px;"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, watch } from 'vue'

const props = defineProps({
  slip: { type: Object, required: true },
  editable: { type: Boolean, default: false },
  title: { type: String, default: '基础配置' }
})

// 周期频次取值与顺序：日 / 周 / 月
const FREQUENCIES = ['日', '周', '月']
const cascaderProps = {
  value: 'value',
  label: 'label',
  children: 'children',
  expandTrigger: 'click'
}

const MONTH_DAYS = Array.from({ length: 31 }, (_, i) => `${i + 1}日`)
const WEEK_DAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
const DAY_UNIT = ['当日', '次日']

const periodLabel = (freq) => ({ 日: '次日', 周: '次周', 月: '次月' }[freq] || '次月')
const currentLabel = (freq) => ({ 日: '当日', 周: '本周', 月: '本月' }[freq] || '本月')
const innerUnits = (freq) => {
  if (freq === '日') return DAY_UNIT
  if (freq === '周') return WEEK_DAYS
  return MONTH_DAYS
}

// 计算日期节点：可选 次周期 / 本周期
const calcOptions = computed(() => {
  const freq = props.slip.frequency || '月'
  const units = innerUnits(freq)
  return [
    { value: periodLabel(freq), label: periodLabel(freq), children: units.map(u => ({ value: u, label: u })) },
    { value: currentLabel(freq), label: currentLabel(freq), children: units.map(u => ({ value: u, label: u })) }
  ]
})
// 数据日期起止：只在本周期内选节点
const withinOptions = computed(() => {
  const freq = props.slip.frequency || '月'
  const units = innerUnits(freq)
  const cur = currentLabel(freq)
  return [{ value: cur, label: cur, children: units.map(u => ({ value: u, label: u })) }]
})
const startOptions = computed(() => withinOptions.value)
const endOptions = computed(() => withinOptions.value)

const defaultsOf = (freq) => {
  if (freq === '日') return { calc: ['次日', '次日'], start: ['当日', '当日'], end: ['当日', '当日'] }
  const p = periodLabel(freq)
  const c = currentLabel(freq)
  const units = innerUnits(freq)
  return {
    calc: [p, units[0]],
    start: [c, units[0]],
    end: [c, units[units.length - 1]]
  }
}

const splitPath = (text) => {
  if (!text) return []
  return String(text).split('/').map(s => s.trim()).filter(Boolean)
}
const formatPath = (arr) => (arr && arr.length ? arr.join(' / ') : '')

const isValidPath = (options, arr) => {
  if (!arr || arr.length !== 2) return false
  const parent = options.find(o => o.value === arr[0])
  if (!parent) return false
  return parent.children.some(c => c.value === arr[1])
}

const toPath = (field, options) => {
  const arr = splitPath(props.slip[field])
  if (isValidPath(options.value, arr)) return arr
  const d = defaultsOf(props.slip.frequency || '月')
  const fallback = field === 'calculateDate' ? d.calc : field === 'dataDateStart' ? d.start : d.end
  return fallback
}

const calcPath = computed({
  get: () => toPath('calculateDate', calcOptions),
  set: (v) => { props.slip.calculateDate = formatPath(v) }
})
const startPath = computed({
  get: () => toPath('dataDateStart', startOptions),
  set: (v) => { props.slip.dataDateStart = formatPath(v) }
})
const endPath = computed({
  get: () => toPath('dataDateEnd', endOptions),
  set: (v) => { props.slip.dataDateEnd = formatPath(v) }
})

// 频次变化或初始值不在当前频次的可选范围时，补成该频次的标准取值
watch(() => props.slip.frequency, (freq) => {
  if (!freq) return
  const d = defaultsOf(freq)
  if (!isValidPath(calcOptions.value, splitPath(props.slip.calculateDate))) {
    props.slip.calculateDate = formatPath(d.calc)
  }
  if (!isValidPath(startOptions.value, splitPath(props.slip.dataDateStart))) {
    props.slip.dataDateStart = formatPath(d.start)
  }
  if (!isValidPath(endOptions.value, splitPath(props.slip.dataDateEnd))) {
    props.slip.dataDateEnd = formatPath(d.end)
  }
}, { immediate: true })
</script>


<style scoped>
.detail-config-block {
  background: hsl(var(--muted) / 0.15);
  border-radius: 6px;
  padding: 12px;
  margin-bottom: 16px;
}

.detail-config-block h5 {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 12px 0;
  color: hsl(var(--foreground));
}

.info-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.info-label {
  font-size: 13px;
  color: hsl(var(--muted-foreground));
}

.info-value {
  font-size: 14px;
  font-weight: 500;
  color: hsl(var(--foreground));
}
</style>


<style scoped>
.detail-config-block {
  background: hsl(var(--muted) / 0.15);
  border-radius: 6px;
  padding: 12px;
  margin-bottom: 16px;
}

.detail-config-block h5 {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 12px 0;
  color: hsl(var(--foreground));
}

.info-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.info-label {
  font-size: 13px;
  color: hsl(var(--muted-foreground));
}

.info-value {
  font-size: 14px;
  font-weight: 500;
  color: hsl(var(--foreground));
}
</style>
