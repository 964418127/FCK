<!-- 人事服务 Agent2 · 6.10 移动端界面与人事侧 -->
<template>
  <DocShell
    :toc-items="tocItems"
    title="6.10 移动端界面与人事侧"
    subtitle="员工侧三个模块 + 人事侧两个模块，各自的界面与走位"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-610" class="section">
      <div class="section-header">
        <h2>移动端界面与人事侧</h2>
        <DocCopyButton section-id="ha-610" />
      </div>
      <p class="doc-p">
        五个页面各司其职，不是一个大页面塞所有功能。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">模块</th><th style="width: 175px;">路由</th><th>职责</th><th style="width: 65px;">详见</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>人事服务</strong>（对话页）</td><td><code>/mobile-salary-agent</code></td><td>员工唯一入口：五类场景都从这里发起</td><td>6.10.1</td></tr>
          <tr><td><strong>我的事项与工单</strong></td><td><code>/tickets</code></td><td>查自己提交的全部事项：双额度、状态、沟通记录</td><td>6.10.2</td></tr>
          <tr><td><strong>历史对话</strong></td><td><code>/history</code></td><td>只列已结束的咨询，点开只读</td><td>6.10.3</td></tr>
          <tr><td><strong>人事事务处理</strong></td><td><code>/hr</code></td><td>人事办单：队列、看板、筛选、详情</td><td>6.10.4</td></tr>
          <tr><td><strong>工单沟通</strong>（IM）</td><td><code>/hr-chat</code></td><td>独立聊天页，通道 scoped 只聊本单</td><td>6.10.5</td></tr>
        </tbody>
      </table>
    </div>

    <div id="ha-6101" class="section">
      <div class="section-header">
        <h4>6.10.1 人事服务（对话页）</h4>
        <DocCopyButton section-id="ha-6101" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>移动端 → 人事 → <strong>人事服务</strong></div>
      <p class="doc-p">
        员工侧唯一的入口形态。界面的原则是<strong>「像对话产品、不像表单」</strong>：
        打开先看到助手的一条消息，而不是一屏功能块。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgWelcome, label: '首屏：只有助手的一条欢迎消息，不预置任何功能块' },
        { src: imgQuick, label: '点输入框才弹出候选问题，点一句直接发起对话' }
      ]" />
      <table class="data-table">
        <thead>
          <tr><th style="width: 140px;">元素</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>首屏</strong></td>
            <td>助手一条消息：能接哪几类事、只查本人、30 分钟自动结束、本月工单剩余次数。<strong>不预置按钮或问题列表</strong></td>
          </tr>
          <tr>
            <td><strong>输入框</strong></td>
            <td>主体、默认空、可直接打字。<strong>点它才弹出候选问题</strong>；开始打字时自动收起</td>
          </tr>
          <tr>
            <td><strong>候选问题</strong></td>
            <td>欢迎态给五类各一条；对话中给当前节点的候选回复。点选<strong>即发送</strong>，不填进输入框等第二次操作</td>
          </tr>
          <tr>
            <td><strong>「+」号功能区</strong></td>
            <td>上传截图 / 历史对话 / 我的事项与工单 / 新建对话 —— 不占输入行、不与输入框并列</td>
          </tr>
          <tr>
            <td><strong>思考态</strong></td>
            <td>发送后先出「正在查询…」，再出答复 —— 对齐真实 Agent 的响应节奏</td>
          </tr>
          <tr>
            <td><strong>员工可见面禁止出现</strong></td>
            <td>内部机制词（围墙 / 证据包 / 归因类型 / 优先级）、Agent 思考链、演示辅具</td>
          </tr>
        </tbody>
      </table>
      <DocScreens mode="phone" large :images="[
        { src: imgTools, label: '「+」号功能区：上传截图 / 历史对话 / 我的事项 / 新建对话' },
        { src: imgUpload, label: '上传截图：从预设图选一张，带脱敏提醒' }
      ]" />
    </div>

    <div id="ha-6102" class="section">
      <div class="section-header">
        <h4>6.10.2 我的事项与工单</h4>
        <DocCopyButton section-id="ha-6102" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>人事服务 → 「+」→ <strong>我的事项与工单</strong></div>
      <p class="doc-p">
        员工查自己提交的全部事项。顶部是<strong>双额度</strong>，列表按场景标签区分。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgMine, label: '我的事项与工单：双额度 + 场景标签 + 事项列表' }
      ]" />
      <table class="data-table">
        <thead>
          <tr><th style="width: 130px;">区域</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>双额度</strong></td><td>薪酬工单 2 次/月（成单才扣）、特殊联系 1 次/月（提交即扣）；其余三类不占额度</td></tr>
          <tr><td><strong>列表项</strong></td><td>场景标签 + 标题 + 状态；薪酬单显「主张 X · 系统 Y」，事务单显事项摘要；有沟通显「N 条沟通」</td></tr>
          <tr><td><strong>薪酬单详情</strong></td><td>三件套：你的主张 / 证据 / 助手复核 / 人事答复</td></tr>
          <tr><td><strong>事务单详情</strong></td><td>事项说明 + 沟通记录；处理中可补充说明</td></tr>
        </tbody>
      </table>
      <DocScreens mode="phone" large :images="[
        { src: imgMineSalary, label: '薪酬单详情：你的主张 / 证据 / 助手复核 / 人事答复' },
        { src: imgMineTask, label: '事务单详情：说明 / 沟通记录 / 处理结果' }
      ]" />
    </div>

    <div id="ha-6103" class="section">
      <div class="section-header">
        <h4>6.10.3 历史对话</h4>
        <DocCopyButton section-id="ha-6103" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>人事服务 → 「+」→ <strong>历史对话</strong></div>
      <p class="doc-p">
        历史只列<strong>已结束</strong>的会话；点开是只读查看，要续聊得点「继续对话」。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgHistory, label: '历史列表：只列已结束的咨询，点「查看记录」进入' },
        { src: imgHistoryDetail, label: '只读记录：顶部提示「已结束」，底部「继续对话」显式续聊' }
      ]" />
      <div class="note">
        <strong>为什么不能原地续聊：</strong>已结束的记录可以随便接着聊，「30 分钟自动结束」就形同虚设了。
      </div>
    </div>

    <div id="ha-6104" class="section">
      <div class="section-header">
        <h4>6.10.4 人事事务处理</h4>
        <DocCopyButton section-id="ha-6104" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>移动端 → 人事 → <strong>人事事务处理</strong></div>
      <p class="doc-p">
        人事侧办单入口。顶部指标看板一眼看完，搜索常驻，筛选收在右上角抽屉里。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgHrList, label: '队列：指标看板（全部/待处理/处理中/已结案）+ 搜索 + 按大类主题分组' },
        { src: imgHrFilter, label: '筛选抽屉：状态 / 分类 / 提交日期，纯条件不带数字' }
      ]" />
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">区域</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>指标看板</strong></td><td>四格横排：全部 / 待处理 / 处理中 / 已结案。数字跟随筛选范围变；<strong>点格子即按该状态筛选</strong></td></tr>
          <tr><td><strong>搜索</strong></td><td>常驻页面顶部，支持工号或姓名</td></tr>
          <tr><td><strong>筛选抽屉</strong></td><td>右上角「筛选」进入。<strong>里面只放条件，不放任何统计数字</strong>；已选条件在页面上以标签显示，可单个移除</td></tr>
          <tr><td><strong>分组</strong></td><td>按大类主题：调班顶班 → 请假 → 离职 → 薪酬（特殊联系单列），薪酬组内按 P1–P3</td></tr>
        </tbody>
      </table>
      <DocScreens mode="phone" large :images="[
        { src: imgHrFiltered, label: '筛选后：页面显示结果数 + 状态分布，条件以标签形式可移除' },
        { src: imgHrDetail, label: '工单详情：材料 + 沟通概况 + 「接受咨询并开始处理」' }
      ]" />
      <div class="note">
        <strong>为什么详情不内嵌聊天：</strong>详情页是「看材料的地方」，聊天是「对话的地方」。
        混在一起会让人事在读材料时被输入框打断，也会让沟通记录失去独立位置。
      </div>
    </div>

    <div id="ha-6105" class="section">
      <div class="section-header">
        <h4>6.10.5 工单沟通（IM）</h4>
        <DocCopyButton section-id="ha-6105" />
      </div>
      <div class="func-entry"><strong>功能入口：</strong>工单详情 → <strong>进入沟通 / 开始沟通</strong></div>
      <p class="doc-p">
        独立聊天页，不嵌在详情弹层里。顶部常驻事由与员工信息，下方一条边界提示。
      </p>
      <DocScreens mode="phone" large :images="[
        { src: imgChat, label: '聊天页：事由边界条 + 员工在左 / 人事在右 + 多轮输入' },
        { src: imgChatSent, label: '人事回复后：消息进通道，员工侧同步可见' }
      ]" />
      <table class="data-table">
        <thead>
          <tr><th style="width: 140px;">规则</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>通道边界</strong></td><td><strong>只聊本单事由</strong>：边界提示常驻在顶部，发无关消息会被提示</td></tr>
          <tr><td><strong>消息排布</strong></td><td>员工在左（白气泡）、人事在右（品牌色），带时间</td></tr>
          <tr><td><strong>关闭后</strong></td><td>通道转<strong>只读</strong>，输入区显示「本单已关闭，通道只读」</td></tr>
          <tr><td><strong>与工单状态联动</strong></td><td>未接受咨询的工单没有通道；接受后才开；结案即收口</td></tr>
        </tbody>
      </table>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'
import DocScreens from '../../../docs/components/DocScreens.vue'
import imgWelcome from '../../../docs/assets/pages/sa-01-welcome.png'
import imgQuick from '../../../docs/assets/pages/sa-02-quick-options.png'
import imgTools from '../../../docs/assets/pages/sa-03-tools.png'
import imgUpload from '../../../docs/assets/pages/sa-04-upload.png'
import imgMine from '../../../docs/assets/pages/sa-86-my-tickets.png'
import imgMineSalary from '../../../docs/assets/pages/sa-88-my-ticket-salary.png'
import imgMineTask from '../../../docs/assets/pages/sa-87-my-ticket-detail.png'
import imgHistory from '../../../docs/assets/pages/sa-85-history.png'
import imgHistoryDetail from '../../../docs/assets/pages/sa-85b-history-detail.png'
import imgHrList from '../../../docs/assets/pages/sa-90-hr-list.png'
import imgHrFilter from '../../../docs/assets/pages/sa-91-hr-filter.png'
import imgHrFiltered from '../../../docs/assets/pages/sa-92-hr-filtered.png'
import imgHrDetail from '../../../docs/assets/pages/sa-93-hr-detail-pending.png'
import imgChat from '../../../docs/assets/pages/sa-95-hr-chat.png'
import imgChatSent from '../../../docs/assets/pages/sa-96-hr-chat-sent.png'

const tocItems = [
  { id: 'ha-610', label: '6.10 界面总览' },
  { id: 'ha-6101', label: '6.10.1 人事服务（对话页）' },
  { id: 'ha-6102', label: '6.10.2 我的事项与工单' },
  { id: 'ha-6103', label: '6.10.3 历史对话' },
  { id: 'ha-6104', label: '6.10.4 人事事务处理' },
  { id: 'ha-6105', label: '6.10.5 工单沟通（IM）' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '六、功能详细说明' },
  { label: '6.10 移动端界面与人事侧' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
</style>
