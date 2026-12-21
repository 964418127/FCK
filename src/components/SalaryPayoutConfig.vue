<template>
  <div class="detail-config-block">
    <h5>{{ title }}</h5>
    <div class="info-grid">
      <div v-for="f in fields" :key="f.key" class="info-item">
        <span class="info-label">{{ f.label }}</span>
        <span class="info-value" v-if="!editable">{{ displayOf(f) }}</span>
        <template v-else>
          <!-- 日期类：周期（本月/次月）+ 日 两段下拉 -->
          <div v-if="f.type === 'date'" class="period-pair">
            <el-select v-model="datePart(f.key).period" class="pair-sel">
              <el-option v-for="p in PERIODS" :key="p" :label="p" :value="p" />
            </el-select>
            <span class="pair-divider" />
            <el-select v-model="datePart(f.key).day" class="pair-sel pair-day">
              <el-option v-for="d in DAYS" :key="d" :label="d" :value="d" />
            </el-select>
          </div>
          <!-- 普通下拉 -->
          <el-select v-else v-model="slip[f.key]" style="width: 120px;">
            <el-option v-for="o in f.options" :key="o" :label="o" :value="o" />
          </el-select>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  slip: { type: Object, required: true },
  editable: { type: Boolean, default: false },
  variant: { type: String, default: 'payroll' } // payroll | bean | comp
})

const PERIODS = ['本月', '次月']
const DAYS = Array.from({ length: 31 }, (_, i) => `${i + 1}日`)

const title = computed(() => '发放策略配置')

const ENTITY_OPTIONS = ['合同主体']

const fields = computed(() => {
  if (props.variant === 'bean') {
    return [
      { key: 'notifyDate', label: '结算通知', type: 'date' },
      { key: 'paymentDate', label: '到账时间', type: 'date' },
      { key: 'paymentEntity', label: '发放主体', type: 'select', options: ENTITY_OPTIONS },
      { key: 'settlementAccount', label: '结算账户', type: 'select', options: ['余额账户', '合同主体', '新员工关系（银行卡）'] }
    ]
  }
  // 工资单与补偿金同一套发放配置：合同主体怎么取由系统按用工类型定，不做成配置项（见 6.3.4）
  return [
    { key: 'notifyDate', label: props.variant === 'comp' ? '补偿金单通知' : '工资单通知', type: 'date' },
    { key: 'paymentDate', label: props.variant === 'comp' ? '补偿金发放时间' : '工资发放时间', type: 'date' },
    { key: 'delayConfirm', label: '延迟确认发放', type: 'select', options: ['下批次发放', '次日发放'] },
    { key: 'paymentEntity', label: '发放主体', type: 'select', options: ENTITY_OPTIONS }
  ]
})

const parseDate = (text) => {
  const s = String(text || '')
  const m = s.match(/^(本月|次月)(.*)$/)
  if (m && m[2]) return { period: m[1], day: m[2] }
  // 旧数据「本月/1日」等格式兜底
  const parts = s.split('/').map(x => x.trim())
  if (parts.length === 2) return { period: parts[0] || '次月', day: parts[1] || '1日' }
  return { period: '次月', day: '1日' }
}

const datePart = (key) => {
  const parsed = parseDate(props.slip[key])
  return {
    get period() { return parsed.period },
    set period(v) { props.slip[key] = `${v}${parseDate(props.slip[key]).day}` },
    get day() { return parsed.day },
    set day(v) { props.slip[key] = `${parseDate(props.slip[key]).period}${v}` }
  }
}

const displayOf = (f) => {
  if (f.type === 'date') {
    const d = parseDate(props.slip[f.key])
    return `${d.period}${d.day}`
  }
  return props.slip[f.key] || ''
}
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

.period-pair {
  display: inline-flex;
  align-items: center;
  width: 164px;
  height: 32px;
  border: 1px solid hsl(var(--border));
  border-radius: 4px;
  background: hsl(var(--muted) / 0.45);
  box-sizing: border-box;
}

.pair-divider {
  width: 1px;
  align-self: stretch;
  background: hsl(var(--border));
  flex: none;
}

.pair-sel {
  flex: 1;
  min-width: 0;
}

.pair-day {
  flex: 1.1;
}

.period-pair :deep(.el-select__wrapper) {
  box-shadow: none !important;
  background: transparent !important;
  min-height: 30px;
  height: 30px;
  padding: 0 6px 0 10px;
  font-size: 13px;
}

.period-pair :deep(.el-select__selected-item) {
  white-space: nowrap;
}
</style>
