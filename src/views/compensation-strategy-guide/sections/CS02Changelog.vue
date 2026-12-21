<template>
  <DocShell
    :toc-items="tocItems"
    title="二、变更日志"
    subtitle="原地升级 v0.2 + 同轮修订，均就地更新本表"
    version="v0.2"
    date="2026-12-16"
    :breadcrumbs="breadcrumbs"
  >
    <div id="cs-log" class="section">
      <div class="section-header">
        <h2>变更日志</h2>
        <DocCopyButton section-id="cs-log" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 80px;">版本</th><th style="width: 120px;">日期</th><th>变更内容</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>v0.2</strong></td>
            <td>2026-12-16</td>
            <td>原地升级为「发放策略」：① 发放策略加【策略类型】内部枚举——工资 / 常乐豆 / 补偿金，一条策略只属一类、只挂本类单据，列表加类型列与按类型新增，详情去掉三页签只渲染本类映射区；② 人员薪酬明细按【单据类型】拆行（同一员工同月几类单据拆几行），新增「单据类型」列，原「工资单」列改「单据」，补偿金金额显示在【单据】列，删去补偿金 / 补偿金小计两列，收入合计只并工资单 + 常乐豆；③ 匹配人员条件保留为三类通用功能</td>
          </tr>
          <tr>
            <td><strong>v0.1</strong></td>
            <td>2026-12-16</td>
            <td>首版成文。分工调整后，把「薪酬侧如何接住补偿金」从《离职流程》6.5 的端到端链路里独立出来：以「数仓落两个数据对象」为边界，只写薪酬侧配算发那一段——两个数据对象配薪酬项 / 扣减项（按条件取值）+ 新增【补偿金个税】系统项 + 发放策略配计算发放 + 产出补偿金单</td>
          </tr>
          <tr>
            <td><strong>v0.1</strong></td>
            <td>2026-12-16</td>
            <td>同轮修订：① 术语统一——发放主体「合作主体 / 合同主体」两种叫法并入<strong>合同主体</strong>（工资 / 常乐豆 / 补偿金一致）；② 新增 6.3.4「合同主体的来源」——<strong>不做成配置项</strong>，由系统按用工类型取：全职取员工档案合同主体（单值），非全取补偿金协议载明的签署主体（协议未载明时取存续中最早签约的合同主体）；③ 结算账户选项「合作主体」并入合同主体</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>同轮修订就地更新本表：</strong>不新增版本号，除非口径发生方向性变化（如职责边界重划、计算逻辑改写）。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'cs-log', label: '二、变更日志' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/compensation-strategy' },
  { label: '二、变更日志' }
]
</script>

<style scoped src="./doc-base.css"></style>
