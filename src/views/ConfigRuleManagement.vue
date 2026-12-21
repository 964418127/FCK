<template>
  <div class="config-rule-management">
    <el-tabs v-model="activeTab" class="page-tabs crm-tabs">
      <el-tab-pane label="数据对象管理" name="data-object" />
      <el-tab-pane label="元数据管理" name="metadata" />
      <el-tab-pane label="薪酬项配置" name="salary-item" />
      <el-tab-pane label="扣缴项配置" name="deduction-item" />
      <el-tab-pane label="通用参数配置" name="general-param" />
      <el-tab-pane label="数据源策略配置" name="ds-strategy" />
    </el-tabs>

    <DataObjectManagement v-if="activeTab === 'data-object'" />
    <MetadataManagement v-else-if="activeTab === 'metadata'" />
    <SalaryItemManagement v-else-if="activeTab === 'salary-item'" :embedded="true" />
    <DeductionItemManagement v-else-if="activeTab === 'deduction-item'" />
    <GeneralParamManagement v-else-if="activeTab === 'general-param'" />
    <StoreSalaryStrategy v-else-if="activeTab === 'ds-strategy'" :embedded="true" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DataObjectManagement from './config-rule/DataObjectManagement.vue'
import MetadataManagement from './config-rule/MetadataManagement.vue'
import SalaryItemManagement from './SalaryItemManagement.vue'
import DeductionItemManagement from './DeductionItemManagement.vue'
import GeneralParamManagement from './GeneralParamManagement.vue'
import StoreSalaryStrategy from './StoreSalaryStrategy.vue'

const route = useRoute()
const router = useRouter()

const TAB_KEYS = ['data-object', 'metadata', 'salary-item', 'deduction-item', 'general-param', 'ds-strategy']

// 页签跟着 ?tab 走：数据表配置页返回时能回到「通用参数配置」这一页签
const initialTab = TAB_KEYS.includes(route.query.tab) ? route.query.tab : 'data-object'
const activeTab = ref(initialTab)
watch(() => route.query.tab, (tab) => {
  if (tab && TAB_KEYS.includes(tab) && tab !== activeTab.value) activeTab.value = tab
})
watch(activeTab, (tab) => {
  if (route.query.tab === tab) return
  router.replace({ query: { ...route.query, tab } })
})
</script>

<style scoped>
.config-rule-management {
  padding: 0;
  background: hsl(var(--background));
  border-radius: 8px;
  min-height: calc(100vh - 120px);
  padding: 4px 20px 24px;
}

/* 页签样式统一走全局 .page-tabs（theme.css），这里只留配置规则管理的差异：内容区由下方 v-if 渲染 */
.crm-tabs :deep(.el-tabs__content) {
  display: none;
}
</style>
