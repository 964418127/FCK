<template>
  <DocShell
    :toc-items="tocItems"
    title="四、需求背景"
    subtitle="仓库是 Agent 知识面的直接组成部分，但一直只是文档里的一行概念"
    version="v1.0"
    date="2026-12-02"
    :breadcrumbs="breadcrumbs"
  >
    <div id="pr-bg-why" class="section">
      <div class="section-header">
        <h2>仓库卡在哪</h2>
        <DocCopyButton section-id="pr-bg-why" />
      </div>
      <p class="doc-p">
        各场景的深度链路图（薪酬域、请假域）里，「政策资料仓库」都是支撑侧的一张卡片 ——
        Agent 的政策解读能力全部来自它。但回到现实，它只有一行定义："存政策文案、可维护更新"。
        三个必须回答的问题没有落点：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 220px;">问题</th><th>现在为什么答不了</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>这份资料现在是什么状态</strong></td>
            <td>没有列表可看：存了什么、挂在哪几个显示名下、内容是什么、哪个版本在用 —— 都没有一个地方能查</td>
          </tr>
          <tr>
            <td><strong>谁、什么时候动过它</strong></td>
            <td>没有维护留痕：政策改了，改的人是谁、什么时候改的、上一版是什么 —— 无处可查，出了应答争议无法对账</td>
          </tr>
          <tr>
            <td><strong>Agent 用上的是不是最新版</strong></td>
            <td>没有加工状态：文件更新了不等于 Agent 立刻用上，中间隔<strong>索引 / 向量化</strong>这道工序且可能滞后。
                现状下没人知道"这份改了两天了 Agent 还在答旧口径"</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div id="pr-bg-risk" class="section">
      <div class="section-header">
        <h2>不做的风险：两张账</h2>
        <DocCopyButton section-id="pr-bg-risk" />
      </div>
      <p class="doc-p">
        最危险的是<strong>仓库账与知识面账对不上</strong>：薪酬侧以为改完政策就万事大吉，
        Agent 却还在按旧口径回答员工 —— 员工拿到两个说法，就是一起新的薪酬争议。
        这正是本产品要消灭的东西（争议来自信息不一致），不能让知识面自身成为不一致的来源。
      </p>
      <div class="chain">
        <div class="chain-node on">
          <div class="cn-t">政策改了</div>
          <div class="cn-d">薪酬侧更新仓库内容</div>
        </div>
        <div class="chain-arrow">→</div>
        <div class="chain-node on">
          <div class="cn-t">以为生效了</div>
          <div class="cn-d">但加工（向量化）还没完成</div>
        </div>
        <div class="chain-arrow">→</div>
        <div class="chain-node on">
          <div class="cn-t">Agent 答旧口径</div>
          <div class="cn-d">员工拿到与政策相矛盾的说法</div>
        </div>
        <div class="chain-arrow">→</div>
        <div class="chain-node">
          <div class="cn-t">一起新争议</div>
          <div class="cn-d">知识面自身成了不一致的源头</div>
        </div>
      </div>
      <div class="note">
        <strong>结论：</strong>仓库必须从一个"被引用的概念"变成一个<strong>可维护、可观察的功能</strong>——
        维护有留痕、加工有状态、生效有定义。这就是本文档的范围。
      </div>
    </div>

    <div id="pr-bg-common" class="section">
      <div class="section-header">
        <h2>为什么是通用能力，不是薪酬域子章节</h2>
        <DocCopyButton section-id="pr-bg-common" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 240px;">消费方</th><th>用到仓库什么</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>薪酬域</strong>（人事服务 v1 / v2）</td><td>政策解读类回答的主要来源：住宿获豆政策、客次提成规则说明、补贴说明等</td></tr>
          <tr><td><strong>请假域</strong></td><td>假期制度说明、审核界线文案 —— 告知「为什么超了要人审」这类规则出处</td></tr>
          <tr><td><strong>调班顶班 / 离职等其他域</strong></td><td>各自域内的制度说明与流程文案，随第 2 段减量拆解逐步挂载</td></tr>
          <tr><td><strong>围墙（三道通用）</strong></td><td>敏感裁剪在维护侧生效 —— 仓库是围墙第二道的执行位置之一</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>收口原则：</strong>维护留痕、加工状态、生效口径是横切所有域的制度，放任何单一域的子章节都说不全、
        也说不对（请假域挂载的资料同样要留痕、要等加工）。所以独立成文档、独立成功能，各域只声明"我挂了什么"。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'pr-bg-why', label: '仓库卡在哪' },
  { id: 'pr-bg-risk', label: '不做的风险' },
  { id: 'pr-bg-common', label: '为什么是通用能力' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '政策资料仓库', to: '/docs/policy-repo' },
  { label: '四、需求背景' }
]
</script>

<style scoped src="./doc-base.css"></style>
