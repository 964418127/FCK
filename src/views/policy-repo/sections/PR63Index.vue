<template>
  <DocShell
    :toc-items="tocItems"
    title="6.3 加工状态与生效口径"
    subtitle="被向量化才对 Agent 生效；照询问时的生效版本回答"
    version="v1.0"
    date="2026-12-02"
    :breadcrumbs="breadcrumbs"
  >
    <div id="pr-63-def" class="section">
      <div class="section-header">
        <h2>生效的唯一定义</h2>
        <DocCopyButton section-id="pr-63-def" />
      </div>
      <div class="note lead-note">
        <strong>生效 = 被向量化、进入知识面、可被 Agent 检索使用。</strong>
        维护动作改变的是仓库内容，生效改变的是 Agent 知识面 —— 两者隔一道加工工序，<strong>更新本身不生效</strong>。
      </div>
      <DocScreens
        mode="desktop"
        :images="[
          { src: imgList, label: '四态在列表页直接可见：「规则说明正文」待索引（v2 → v2 待生效）、「政策正文」已索引（v2 生效中）、两条档位图标疑似冲突 —— 不用翻详情' }
        ]"
      />
      <table class="data-table">
        <thead>
          <tr><th style="width: 110px;">状态</th><th style="width: 210px;">含义</th><th>对 Agent 的意义</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>待索引</strong></td><td>有新版本等待加工</td><td>新内容不在知识面；生效版本不变</td></tr>
          <tr><td><strong>索引中</strong></td><td>切分 → 向量化 → 建索引进行中</td><td>完成后自动升「已索引」</td></tr>
          <tr><td><strong>已索引</strong></td><td>加工完成</td><td>成为生效版本，可被检索应答</td></tr>
          <tr><td><strong>冲突</strong></td><td>与既有内容口径不一致（覆盖态）</td><td>本内容未生效；Agent 按此前已生效版本应答</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>冲突为什么覆盖加工态：</strong>冲突的本质是新内容对错未定论 —— 与其让存疑版本进入知识面，
        不如让<strong>已生效的版本继续执行</strong>；处理完（更新文件 / 更新内容，或停用不再适用的一份）自动回落真实加工态。
      </div>
    </div>

    <div id="pr-63-answer" class="section">
      <div class="section-header">
        <h2>应答口径：照当前询问时刻的生效版本回答</h2>
        <DocCopyButton section-id="pr-63-answer" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 240px;">情形</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>索引滞后期内员工问到</strong></td>
            <td>Agent 手里只有生效版本（旧版）→ <strong>照旧回答，不打折、不加预告</strong>。旧版是此刻唯一生效的政策，Agent 按它答没有说错</td>
          </tr>
          <tr>
            <td><strong>不做「可能有更新」的提醒</strong></td>
            <td>让 Agent 提醒"存在未生效的新版本" = 把加工机制泄进应答（违背员工侧表达原则：内部机制不上墙）；且提醒了也答不了新内容，是纯噪音</td>
          </tr>
          <tr>
            <td><strong>应答引用的命中依据</strong></td>
            <td>引用的是<strong>回答那一刻的生效版本</strong> —— 版本号随答案一并留痕，事后对账能对上"当时用的是哪版"</td>
          </tr>
          <tr>
            <td><strong>滞后期的责任闭环</strong></td>
            <td>滞后期长短不承诺服务级别；但维护侧可以<strong>看见</strong>哪些资料在滞后（状态列 + 待生效提示）并跟进 —— 可见性就是本期对滞后期唯一的处理方式</td>
          </tr>
        </tbody>
      </table>
      <svg viewBox="0 0 680 190" class="doc-svg" role="img" aria-label="时序图：t1 更新内容（仓库变新版本，状态待索引，生效版本仍为 vN）→ t2 员工询问（Agent 按生效版本 vN 回答）→ t3 加工完成（状态已索引，vN+1 成为生效版本）→ t4 员工再问（Agent 按 vN+1 回答）。全程应答一致：永远答生效版本">
        <title>更新到生效的时序：应答永远跟生效版本走</title>
        <defs>
          <marker id="prTArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#8c8c8c" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
        </defs>
        <line x1="40" y1="60" x2="640" y2="60" stroke="#8c8c8c" stroke-width="1.5" marker-end="url(#prTArr)"/>
        <text x="42" y="48" font-size="11" fill="#888780">时间 →</text>

        <circle cx="120" cy="60" r="5" fill="#BA7517"/>
        <text x="120" y="88" text-anchor="middle" font-size="11" font-weight="500" fill="#633806">t1 薪酬侧更新</text>
        <text x="120" y="104" text-anchor="middle" font-size="10" fill="#854F0B">仓库 → vN+1</text>
        <text x="120" y="119" text-anchor="middle" font-size="10" fill="#A32D2D">生效版本仍是 vN</text>

        <circle cx="300" cy="60" r="5" fill="#185FA5"/>
        <text x="300" y="88" text-anchor="middle" font-size="11" font-weight="500" fill="#0C447C">t2 员工询问</text>
        <text x="300" y="104" text-anchor="middle" font-size="10" fill="#185FA5">按生效版本 vN 回答</text>
        <text x="300" y="119" text-anchor="middle" font-size="10" fill="#888780">不留预告 · 不打折</text>

        <circle cx="470" cy="60" r="5" fill="#3B6D11"/>
        <text x="470" y="88" text-anchor="middle" font-size="11" font-weight="500" fill="#27500A">t3 加工完成</text>
        <text x="470" y="104" text-anchor="middle" font-size="10" fill="#3B6D11">状态 → 已索引</text>
        <text x="470" y="119" text-anchor="middle" font-size="10" fill="#3B6D11">vN+1 成为生效版本</text>

        <circle cx="600" cy="60" r="5" fill="#185FA5"/>
        <text x="600" y="88" text-anchor="middle" font-size="11" font-weight="500" fill="#0C447C">t4 再问</text>
        <text x="600" y="104" text-anchor="middle" font-size="10" fill="#185FA5">按 vN+1 回答</text>

        <rect x="216" y="140" width="168" height="26" rx="6" fill="#FAEEDA" stroke="#854F0B" stroke-width="0.5"/>
        <text x="300" y="157" text-anchor="middle" font-size="10" fill="#854F0B">索引滞后期（可见 · 不承诺时长）</text>
      </svg>
      <p class="arch-cap">图注：应答规则只有一条 —— 永远答生效版本。t1–t3 之间维护侧从状态列看到滞后并跟进，Agent 侧无感知、无特例。</p>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'
import DocScreens from '../../../docs/components/DocScreens.vue'
import imgList from '../../../docs/assets/pages/pr-01-list.png'

const tocItems = [
  { id: 'pr-63-def', label: '6.3 加工与生效' },
  { id: 'pr-63-answer', label: '应答口径', indent: true }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '政策资料仓库', to: '/docs/policy-repo' },
  { label: '六、功能详细说明' },
  { label: '6.3 加工状态与生效口径' }
]
</script>

<style scoped>
.doc-svg { width: 100%; height: auto; display: block; margin: 4px 0 8px; }
.arch-cap { font-size: 12px; color: #6a6a75; margin: 4px 0 8px; line-height: 1.6; }
</style>
