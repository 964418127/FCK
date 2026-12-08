<template>
  <DocShell
    :toc-items="tocItems"
    title="五、需求范围"
    subtitle="一条主线：维护 → 加工 → 生效；两端一库（维护端 / Agent 消费 / 仓库本体）"
    version="v1.0"
    date="2026-12-02"
    :breadcrumbs="breadcrumbs"
  >
    <div id="pr-scope-lead" class="section">
      <div class="section-header">
        <h2>五、需求范围</h2>
        <DocCopyButton section-id="pr-scope-lead" />
      </div>
      <div class="note lead-note">
        <strong>一句话定位：</strong>政策资料仓库是所有场景共用的支撑侧资料维护中心。
        本文档定它的管理制度 —— <strong>维护有留痕、加工有状态、生效有定义</strong>，
        并提供 Web 端维护功能让薪酬侧的"日常动作"真正落得了地。
      </div>
    </div>

    <div id="pr-scope-map" class="section">
      <div class="section-header">
        <h2>5.1 一张图看全局：两端一库</h2>
        <DocCopyButton section-id="pr-scope-map" />
      </div>
      <p class="doc-p">
        左端是<strong>维护侧</strong>（薪酬侧等业务维护人，Web 端操作），右端是<strong>消费侧</strong>
        （Agent 检索使用），中间是<strong>仓库本体</strong>与一道加工工序。
        内容的变更与 Agent 的可用是两件事 —— 中间永远隔着一道加工。
      </p>
      <svg viewBox="0 0 680 330" class="doc-svg" role="img" aria-label="两端一库结构图（按组）：维护侧（业务维护人，Web 端新增组/组内新增内容/编辑/停用，产生版本与留痕）→ 仓库本体（资料组按政策主题分组，组下多形态内容：富文本/文件/图片/表格；组挂显示名薪酬项与场景域，敏感裁剪在维护侧生效）→ 加工工序（内容级：切分向量化建索引，三态：待索引/索引中/已索引，组状态=组内最落后内容）→ 消费侧（Agent 只检索已索引的生效版本，员工询问照当前生效版本回答）">
        <title>两端一库：维护侧 → 仓库 → 加工 → 消费侧（资料按组）</title>
        <defs>
          <marker id="prArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#8c8c8c" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
        </defs>

        <rect x="30" y="36" width="150" height="112" rx="10" fill="#E1F5EE" stroke="#1D9E75" stroke-width="0.5"/>
        <text x="105" y="60" text-anchor="middle" font-size="13" font-weight="500" fill="#085041">维护侧</text>
        <text x="105" y="78" text-anchor="middle" font-size="10.5" fill="#0F6E56">业务维护人（Web 端）</text>
        <text x="105" y="94" text-anchor="middle" font-size="10.5" fill="#0F6E56">新增组 / 组内新增内容</text>
        <text x="105" y="110" text-anchor="middle" font-size="10.5" fill="#0F6E56">编辑 / 停用 / 恢复</text>
        <text x="105" y="126" text-anchor="middle" font-size="10.5" fill="#0F6E56">产生版本 + 留痕</text>
        <text x="105" y="142" text-anchor="middle" font-size="10" fill="#993556">敏感裁剪在这里生效</text>

        <line x1="182" y1="92" x2="206" y2="92" stroke="#8c8c8c" stroke-width="1.2" fill="none" marker-end="url(#prArr)"/>
        <text x="194" y="83" text-anchor="middle" font-size="10" fill="#888780">保存</text>

        <rect x="208" y="36" width="180" height="112" rx="10" fill="#FAECE7" stroke="#993C1D" stroke-width="0.5"/>
        <text x="298" y="60" text-anchor="middle" font-size="13" font-weight="500" fill="#712B13">仓库本体</text>
        <text x="298" y="80" text-anchor="middle" font-size="11" font-weight="500" fill="#712B13">资料组（一个政策主题一组）</text>
        <text x="298" y="96" text-anchor="middle" font-size="10" fill="#993C1D">组下多形态内容：富文本 / 文件</text>
        <text x="298" y="111" text-anchor="middle" font-size="10" fill="#993C1D">图片 / 表格 · 各自版本留痕</text>
        <text x="298" y="126" text-anchor="middle" font-size="10" fill="#993C1D">挂载在组级 · 显示名 + 场景域</text>
        <text x="298" y="142" text-anchor="middle" font-size="10" fill="#A32D2D">内容在这里，生效不在这里</text>

        <line x1="390" y1="92" x2="414" y2="92" stroke="#8c8c8c" stroke-width="1.2" fill="none" marker-end="url(#prArr)"/>
        <text x="402" y="83" text-anchor="middle" font-size="10" fill="#888780">加工</text>

        <rect x="416" y="36" width="130" height="112" rx="10" fill="#FAEEDA" stroke="#854F0B" stroke-width="0.5"/>
        <text x="481" y="60" text-anchor="middle" font-size="13" font-weight="500" fill="#633806">加工工序</text>
        <text x="481" y="80" text-anchor="middle" font-size="10.5" fill="#854F0B">内容级三态可观察：</text>
        <text x="481" y="96" text-anchor="middle" font-size="10.5" fill="#854F0B">待索引 / 索引中 / 已索引</text>
        <text x="481" y="114" text-anchor="middle" font-size="10.5" fill="#854F0B">组状态 = 组内最落后内容</text>
        <text x="481" y="132" text-anchor="middle" font-size="10" fill="#A32D2D">更新 ≠ 生效</text>

        <line x1="548" y1="92" x2="572" y2="92" stroke="#8c8c8c" stroke-width="1.2" fill="none" marker-end="url(#prArr)"/>
        <text x="560" y="83" text-anchor="middle" font-size="10" fill="#888780">生效</text>

        <rect x="574" y="36" width="76" height="112" rx="10" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/>
        <text x="612" y="64" text-anchor="middle" font-size="13" font-weight="500" fill="#0C447C">消费侧</text>
        <text x="612" y="84" text-anchor="middle" font-size="10.5" fill="#185FA5">Agent</text>
        <text x="612" y="100" text-anchor="middle" font-size="10.5" fill="#185FA5">只检索</text>
        <text x="612" y="116" text-anchor="middle" font-size="10.5" fill="#185FA5">已索引的</text>
        <text x="612" y="132" text-anchor="middle" font-size="10.5" fill="#185FA5">生效版本</text>

        <rect x="30" y="172" width="620" height="56" rx="10" fill="#F1EFE8" stroke="#888780" stroke-width="0.5"/>
        <text x="340" y="192" text-anchor="middle" font-size="11.5" font-weight="500" fill="#5F5E5A">员工询问时的应答口径：照「当前询问时刻的生效版本」回答</text>
        <text x="340" y="210" text-anchor="middle" font-size="10.5" fill="#888780">索引滞后期内旧版本仍是生效版本 —— Agent 照旧回答，不是故障；组状态取最落后内容，滞后在组头可见</text>

        <text x="30" y="258" font-size="10.5" fill="#888780">为什么按组：一个政策主题的资料从来不是一份文件 —— 正文、通知原件、对照表、示意图共同构成员工问的那件事；</text>
        <text x="30" y="276" font-size="10.5" fill="#888780">组是「资料全不全」的容器，内容是「生效没生效」的单位 —— 两个粒度各管一件事。</text>
        <text x="30" y="294" font-size="10.5" fill="#888780">维护侧的期望从「改完就行」改为「改完并跟踪到已索引」—— 状态可见，责任才可落实。</text>
      </svg>
      <p class="arch-cap">图注：内容流从左到右单向走，任何环节可观察。生效的判定只认「已索引」状态，不认维护动作。</p>
    </div>

    <div id="pr-scope-func" class="section">
      <div class="section-header">
        <h2>5.2 功能清单与边界</h2>
        <DocCopyButton section-id="pr-scope-func" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 60px;">块</th><th style="width: 190px;">功能</th><th>口径</th><th style="width: 70px;">详见</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>1</strong></td><td>资料列表（按组）</td><td>组卡片 + 组内内容清单；新增组 / 组内新增内容 / 编辑 / 停用恢复都在这一层</td><td>6.1</td></tr>
          <tr><td><strong>2</strong></td><td>维护留痕</td><td>内容级版本时间线：谁、何时、什么动作、备注；历史版本只读可回看</td><td>6.2</td></tr>
          <tr><td><strong>3</strong></td><td>加工状态与生效口径</td><td>内容级三态流转可观察，组状态取最落后；生效语义 = 被向量化；滞后期应答口径</td><td>6.3</td></tr>
          <tr><td><strong>4</strong></td><td>挂载与分类</td><td>组级挂载：按显示名薪酬项与场景域；挂载决定知识面边界</td><td>6.4</td></tr>
          <tr><td><strong>5</strong></td><td>敏感裁剪</td><td>围墙第二道在维护侧生效：敏感段落在维护侧就不进仓库</td><td>6.5</td></tr>
        </tbody>
      </table>
      <table class="data-table" style="margin-top: 16px;">
        <thead>
          <tr><th style="width: 220px;">不做</th><th>原因</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>向量检索的技术选型与实现</strong></td><td>本文档定「加工工序存在且状态可观察」，不定用什么技术做 —— 那是研发方案的事</td></tr>
          <tr><td><strong>各域具体挂载哪些资料</strong></td><td>由各域文档自定（薪酬见 v1 7.2 / v2 6.3.1.2；请假域随第 2 段拆解补）—— 仓库只提供挂载能力</td></tr>
          <tr><td><strong>索引时长的服务承诺</strong></td><td>滞后期是客观存在，本文档让它可观察，不承诺"几分钟内完成" —— 那是服务级别问题，另行约定</td></tr>
          <tr><td><strong>自动改写 / 校对政策文案</strong></td><td>维护侧写什么仓库存什么，Agent 侧的应答质量由挂载与裁剪保证 —— 不做内容生产工具</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么"照生效版本回答"是唯一应答口径：</strong>滞后期内新旧两个版本都真实存在，
        但 Agent 的知识面里只有一个 —— 生效版本。让 Agent 自己"提醒可能有更新"需要它知道存在未生效版本，
        这就把内部机制泄进了应答（违背员工侧表达原则）。所以口径就是简单的一条：<strong>答生效版本，没有例外</strong>。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'pr-scope-lead', label: '五、需求范围' },
  { id: 'pr-scope-map', label: '5.1 两端一库' },
  { id: 'pr-scope-func', label: '5.2 功能清单与边界' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '政策资料仓库', to: '/docs/policy-repo' },
  { label: '五、需求范围' }
]
</script>

<style scoped>
.doc-svg { width: 100%; height: auto; display: block; margin: 4px 0 8px; }
.arch-cap { font-size: 12px; color: #6a6a75; margin: 4px 0 8px; line-height: 1.6; }
</style>
