<template>
  <DocShell
    :toc-items="tocItems"
    title="二、变更日志"
    subtitle="本轮成文只留一条日志，之后同轮修订就地更新"
    version="v0.2"
    date="2026-12-15"
    :breadcrumbs="breadcrumbs"
  >
    <div id="hq-log" class="section">
      <div class="section-header">
        <h2>变更日志</h2>
        <DocCopyButton section-id="hq-log" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 110px;">版本</th><th style="width: 110px;">日期</th><th>变更</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>v0.2</strong></td>
            <td>2026-12-15</td>
            <td>口径修正 + 数据对象设计成章：明确一笔钱两条落地路径（按数据对象算 / 按调整发放，6.1.1、6.1.4），超额奖金、年终奖、KPI 扣款归调整发放、不建数据对象；确认固定起始值（基础 / 保密 / 计件标准额 / 豆基数 / 试用期金额）全部走通用配置-数据表；第六章新增 <strong>6.3 分岗位薪酬项与数据对象</strong>（数据对象设计主章节，逐薪酬项：定义 → 计算逻辑 → 数据对象 &amp; 元数据 → 示例公式带分支）；术语统一——「元数据」专指数据对象的取数指标（含默认筛选），人事静态属性改称「任职信息」（6.1.2、5.3 全文同步）；修正 7.2 底账两处（消耗品采购与资产专员拆行、城市总助理按两组规则拆行）；新增 7.1.10 门店人事豆单价待决</td>
          </tr>
          <tr>
            <td><strong>v0.1</strong></td>
            <td>2026-12-09</td>
            <td>首版成文：搭出七章骨架；第五章按设计架构重写（四层全景 + 一套通用计算逻辑 + 一条职责边界）；第六章按职责边界重写为两节——6.1 通用说明（所有岗位共用机制）、6.2 分岗位专属说明（按岗位类逐类差异）；讲清薪酬侧配算与外部系统供数（元数据 / 事实数据）的分工；附录落岗位与薪酬构成对照表</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>维护约定：</strong>同一轮里的修订直接改正文、不回写日志；只有对外发布一个版本时，才在表里追加一行。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'hq-log', label: '二、变更日志' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/hq-salary' },
  { label: '二、变更日志' }
]
</script>

<style scoped src="./doc-base.css"></style>
