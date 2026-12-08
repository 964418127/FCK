<template>
  <DocShell
    :toc-items="tocItems"
    title="6.5 敏感裁剪"
    subtitle="围墙第二道在维护侧生效：不在场不是藏着"
    version="v1.0"
    date="2026-12-02"
    :breadcrumbs="breadcrumbs"
  >
    <div id="pr-65" class="section">
      <div class="section-header">
        <h2>敏感裁剪</h2>
        <DocCopyButton section-id="pr-65" />
      </div>
      <p class="doc-p">
        围墙第二道「敏感信息不在场」对政策资料同样生效：敏感段落在<strong>维护侧就不进仓库</strong> ——
        不是存了再对 Agent 隐藏，是维护时就不写进来。没喂进去的东西，Agent 被诱导也造不出来。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 220px;">条目</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>裁剪时机</strong></td>
            <td>维护动作发生时（新增 / 更新保存前）—— 维护界面在保存时提示确认「敏感段落已剔除」，这是维护动作的一部分，不是事后清洗</td>
          </tr>
          <tr>
            <td><strong>裁什么</strong></td>
            <td>沿用各域围墙清单：常乐豆相关操作说明、内部账务口径、内部名称与策略模板名、他人数据维度 —— 清单由域文档维护，仓库界面引用</td>
          </tr>
          <tr>
            <td><strong>为什么在维护侧裁</strong></td>
            <td>与围墙同一可靠性：数据裁剪绕不过（没喂进去的造不出来），提示词约束绕得过。裁剪位置离内容产生越近，漏进知识面的口子越小</td>
          </tr>
          <tr>
            <td><strong>留痕不含敏感内容</strong></td>
            <td>版本留痕记「改了什么」的摘要；敏感段落的具体内容连留痕也不进 —— 留痕系统与知识面共用同一套裁剪边界</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>与员工侧表达原则的衔接：</strong>维护侧裁掉的内容，员工问起时 Agent 的表现是
        「查不到 / 给转人事动作」—— 不解释"其实有但被裁了"。围墙不预告，仓库是围墙的执行位置之一，
        不是例外。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'pr-65', label: '6.5 敏感裁剪' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '政策资料仓库', to: '/docs/policy-repo' },
  { label: '六、功能详细说明' },
  { label: '6.5 敏感裁剪' }
]
</script>

<style scoped src="./doc-base.css"></style>
