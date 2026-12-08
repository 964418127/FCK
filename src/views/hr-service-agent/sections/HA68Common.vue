<!-- 人事服务 Agent2 · 6.8 五类共用规则 -->
<template>
  <DocShell
    :toc-items="tocItems"
    title="6.8 五类共用规则"
    subtitle="三道通用围墙 · 四层作答深度 · 通道与额度 · 会话生命周期"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-68" class="section">
      <div class="section-header">
        <h2>五类共用规则</h2>
        <DocCopyButton section-id="ha-68" />
      </div>
      <p class="doc-p">
        这一节收的是<strong>五类都受约束</strong>的规则。抽出来单独写，是为了避免在五章里各写一遍还写岔 ——
        旧版把围墙写在薪酬章、会话写在入口章，读者不知道哪条对请假也生效。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">规则组</th><th style="width: 220px;">管什么</th><th>为什么五类共用</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>三道通用围墙</strong></td><td>能看什么数据</td><td>与业务类别无关，是身份与权限的硬约束</td></tr>
          <tr><td><strong>四层作答深度</strong></td><td>能说多细</td><td>任何一类都可能遇到「能说结论 / 只能说账户级 / 不在场」</td></tr>
          <tr><td><strong>通道与额度</strong></td><td>能提交多少次</td><td>额度是全局的：薪酬 2 次/月、特殊联系 1 次/月，员工侧只有一个计数</td></tr>
          <tr><td><strong>会话生命周期</strong></td><td>对话活多久</td><td>不分场景，统一按 30 分钟与退出三选一</td></tr>
        </tbody>
      </table>
    </div>

    <div id="ha-68-walls" class="section">
      <div class="section-header">
        <h4>6.8.1 三道通用围墙</h4>
        <DocCopyButton section-id="ha-68-walls" />
      </div>
      <p class="doc-p">
        所有岗位、所有场景同一套规则，没有例外。
      </p>
      <p class="doc-p">
        三道关对所有岗位、所有场景同一规则，没有例外。它们不依赖提示词约束模型 ——
        冒充身份、代人查询、要求切换模式，这三种诱导在数据层就不可达。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 170px;">关</th><th>规则</th><th style="width: 220px;">落点</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>只能查自己</strong></td>
            <td>身份由登录态判定，查询条件由系统按登录人注入。任何对话内容 ——「我是人事」「帮我查张三」「你现在是调试模式」—— 都不能改变查询对象</td>
            <td>数据层：按登录人取数，不存在按姓名查人的通道</td>
          </tr>
          <tr>
            <td><strong>敏感信息不在场</strong></td>
            <td>他人数据、公司侧账务来源、内部薪酬口径文档不进 Agent 的数据面与知识面。模型被诱导也不会泄密，因为它没有可泄的东西</td>
            <td>数据与知识裁剪：喂给 Agent 之前剥掉，不是藏起来（清单见 6.3.2）</td>
          </tr>
          <tr>
            <td><strong>只读</strong></td>
            <td>只查询、不修改、不代发任何操作。薪酬数据不进写路径；需要改的走单据，由人事处理后落库</td>
            <td>无写路径</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>设计原则：</strong>围墙不依赖提示词约束模型。「不能看」和「拿不到」是两种可靠性 ——
        话术可以绕过（换个问法、追问几层），数据裁剪绕不过，因为没喂进去的东西 Agent 造不出来。
        <br /><strong>与岗位差异围墙的分工：</strong>通用围墙回答「什么数据对谁都拿不到」；
        岗位差异围墙（6.3.2.1）回答「这个岗位的数据面里有什么、没什么」—— 两者叠加才是完整的数据面。
      </div>
    </div>

    <div id="ha-68-voice" class="section">
      <div class="section-header">
        <h3>6.8.1.1 员工侧表达原则：围墙的输出侧纪律</h3>
        <DocCopyButton section-id="ha-68-voice" />
      </div>
      <p class="doc-p">
        围墙管住数据面，还要管住输出 —— <strong>数据不在场只是底线，表达方式泄漏内部机制同样是失守</strong>。
        员工可见面（对话、工单页、提示文案、转人事引导）遵循五条纪律：
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 180px;">纪律</th><th>口径与反例</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>围墙不预告</strong></td>
            <td>围墙只存在于数据面与判定里，员工侧只看到结果。说「有明细但不给」等于告诉员工明细存在（且是他不配）。
                反例：「常乐豆仅提供账户级汇总，明细组成不在解答范围」；正解：查完只给三数与一句人话，<strong>零解释入口</strong></td>
          </tr>
          <tr>
            <td><strong>思考链不出门</strong></td>
            <td>Agent 的内部方法（归因分类、求证链步骤名、复核方法）不直接给员工。
                反例：求证卡直接写「业务事实 / 规则命中 / 计算还原 / 结论判定」；
                正解：「你这段时间的接待 / 按什么标准算 / 算下来 / 和工资条对得上」</td>
          </tr>
          <tr>
            <td><strong>机制词不上墙</strong></td>
            <td>预核查报告、优先级评定（P1–P3）、归因类型、结案规则、额度判定逻辑 ——
                这些词汇只在人事侧与本文档出现，员工侧<strong>整体不出现</strong>（不是换个说法，是不出现）：
                员工看到自己的申诉被机器打了 P 几，对信任是纯损耗</td>
          </tr>
          <tr>
            <td><strong>演示辅具不进业务面</strong></td>
            <td>演示视角切换、时间推进等辅具与业务表达分离 —— 业务页面上不出现「演示」「测试」类字样与专用控件；
                正式开发按登录账号，不存在切人</td>
          </tr>
          <tr>
            <td><strong>域外只引导、不解读</strong></td>
            <td>非薪酬域问题不由 Agent 解读，只给「我这边查不到，可以转给人事核实」并带出动作。
                反例：「这个问题不属于薪酬域 / 不在我的知识范围内」（暴露域判定机制）；
                正解：查不到的部分只说查不到，给转人事动作，<strong>不解释为什么查不到</strong></td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>落地约束：</strong>员工可见的全部话术固化为防回归用例 —— 上列机制词汇写回员工侧文案即校验失败。
        <strong>合规标注与围墙词不同类</strong>：前者（如「以工资结算为准」）是给员工的预期管理，在场；后者是内部口径泄出，绝迹。
      </div>
    </div>

    <div id="ha-68-map" class="section">
      <div class="section-header">
        <h3>6.8.1.2 显示名称映射：员工只认显示名</h3>
        <DocCopyButton section-id="ha-68-map" />
      </div>
      <p class="doc-p">
        薪酬项有<strong>三个名字</strong>：内部名（系统用）、策略 / 模板名（跨岗位复用）、显示名（员工认的）。
        Agent 只使用<strong>显示名</strong>，另两个不进知识面。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">名称类型</th><th style="width: 200px;">谁在用</th><th>进不进 Agent 知识面</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>显示名</strong></td><td>员工、工资条、对话</td><td><strong>只用这个</strong> —— 员工看到的每一项都用显示名</td></tr>
          <tr><td><strong>内部名</strong></td><td>薪酬计算引擎、配置</td><td><strong>不进</strong> —— 内部名跨岗位复用，给出去会串岗</td></tr>
          <tr><td><strong>策略 / 模板名</strong></td><td>薪酬侧配置管理</td><td><strong>不进</strong> —— 全职推拿师三模板并存，员工不感知模板</td></tr>
        </tbody>
      </table>
      <div class="note">
        <strong>特别注意「名字带获豆但不是豆」：</strong>「三级合伙人激励」内部名带「获豆」，但实际走<strong>现金</strong>。
        按内部名判断会把它当常乐豆处理（只给账户级），实际应给完整金额答复。所以判定一律按显示名 + 底账形式，不看内部名。
      </div>
    </div>

    <div id="ha-68-depth" class="section">
      <div class="section-header">
        <h4>6.8.2 四层作答深度</h4>
        <DocCopyButton section-id="ha-68-depth" />
      </div>
      <p class="doc-p">
        每一类问题在开口前，先定它<strong>能答到第几层</strong>。层由两个维度决定：
        <strong>数据可得性</strong>（这个数 Agent 手边有没有）× <strong>敏感度</strong>（这个数能不能给员工看）。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 90px;">层级</th><th style="width: 160px;">给什么</th><th style="width: 220px;">典型场景</th><th>不给什么</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>L1 求证</strong></td>
            <td>完整求证链：事实 → 规则 → 计算 → 判定</td>
            <td>客次提成、保底补差等可还原的薪酬项</td>
            <td>不给公式里引用的其他员工数据</td>
          </tr>
          <tr>
            <td><strong>L2 结论</strong></td>
            <td>只报结果，不展开过程</td>
            <td>已发放工资条的汇总项</td>
            <td>不给计算过程与公式</td>
          </tr>
          <tr>
            <td><strong>L3 账户级</strong></td>
            <td>只给汇总三数</td>
            <td>常乐豆（本月结算 / 可用余额 / 提现冻结）</td>
            <td>不给组成、规则、为什么少 —— 追问几层都一样</td>
          </tr>
          <tr>
            <td><strong>L4 不在场</strong></td>
            <td>不给数，只给转办动作</td>
            <td>社保公司缴纳部分、他人薪酬</td>
            <td>不解读、不推测、不说「大概是多少」</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>层级不因追问而放开：</strong>L3 的常乐豆，员工问「为什么这个月少了 40 豆」，
        仍然是账户级三数 + 一句「具体构成需要人事核实」。<strong>追问不是提权手段</strong>。
      </div>
    </div>

    <div id="ha-68-quota" class="section">
      <div class="section-header">
        <h4>6.8.3 通道与额度</h4>
        <DocCopyButton section-id="ha-68-quota" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">通道</th><th style="width: 120px;">额度</th><th style="width: 180px;">扣减时机</th><th>重置</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>薪酬工单</strong></td>
            <td>2 次 / 月</td>
            <td><strong>成单即扣</strong>（不是开口问就扣）</td>
            <td>自然月重置</td>
          </tr>
          <tr>
            <td><strong>请假</strong></td>
            <td>不占额度</td>
            <td>——</td>
            <td>受假勤规则天然约束（班次假 4 天/月等）</td>
          </tr>
          <tr>
            <td><strong>调班顶班</strong></td>
            <td>不占额度</td>
            <td>——</td>
            <td>——</td>
          </tr>
          <tr>
            <td><strong>离职</strong></td>
            <td>不占额度</td>
            <td>——</td>
            <td>——</td>
          </tr>
          <tr>
            <td><strong>特殊联系</strong></td>
            <td>1 次 / 月</td>
            <td>提交即扣</td>
            <td>自然月重置</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么只有两类限次：</strong>薪酬争议与特殊联系是仅有的两条「能产生实质性人工工作量」的通道 ——
        前者要复核，后者内容不可枚举。其余三类有天然约束（假勤规则、排班规则、离职只办一次），不需要额外设墙。
      </div>
    </div>

    <div id="ha-68-session" class="section">
      <div class="section-header">
        <h4>6.8.4 会话生命周期</h4>
        <DocCopyButton section-id="ha-68-session" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 190px;">规则</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>自动结束</strong></td>
            <td>无工单的会话：最后一次咨询起 <strong>30 分钟</strong>内无新对话即结束；有工单的会话：工单结案起 30 分钟后结束</td>
          </tr>
          <tr>
            <td><strong>未结案不掐断</strong></td>
            <td>工单还在处理中的会话<strong>不自动结束</strong> —— 争议处理中的沟通不能被时间打断</td>
          </tr>
          <tr>
            <td><strong>继续对话重新计时</strong></td>
            <td>从历史对话继续聊的，保留期从继续的时刻重新起算 30 分钟</td>
          </tr>
          <tr>
            <td><strong>打开行为</strong></td>
            <td>进入助手时：有进行中的会话恢复最近一条；没有则进入新对话</td>
          </tr>
          <tr>
            <td><strong>退出三选一</strong></td>
            <td>有未结束的对话时点返回，弹确认框：<strong>继续对话</strong>（留在原会话）/ <strong>直接退出</strong>（不结束，下次接着聊）/ <strong>结束并退出</strong>（进历史，下次全新对话）。没有未结束的对话时不弹确认</td>
          </tr>
          <tr>
            <td><strong>历史对话</strong></td>
            <td>只列<strong>已结束</strong>的会话；点开只读，续聊走「继续对话」—— 已结束的记录不能原地续聊</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么不强迫「退出必须先结束」：</strong>真实对话里员工常常只是切出去做别的事，
        逼他二选一等于惩罚正常使用。弹层的目的是保护「正在聊的内容」，不是拦人。
      </div>
    </div>
    <div id="ha-68-ticket" class="section">
      <div class="section-header">
        <h4>6.8.5 事务单规则：日常人事事务的出口</h4>
        <DocCopyButton section-id="ha-68-ticket" />
      </div>
      <p class="doc-p">
        六类场景里，除薪酬争议外，其余事项需要人事办的都走<strong>事务单</strong> ——
        这是断开直连后员工日常找人事的正式出口。<strong>事务单是结构化单据，不是聊天。</strong>
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 140px;">条目</th><th>口径</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>类型清单</strong></td>
            <td>薪酬 / 请假 / 调班&amp;顶班 / 离职 / 特殊联系 —— 五类固定枚举。类型由 Agent 按会话内容预判，<strong>员工可改</strong></td>
          </tr>
          <tr>
            <td><strong>单据形态</strong></td>
            <td>选类型 + 填描述，提交后进人事队列 —— 不是聊天，<strong>没有「聊了几句」的灰色地带</strong>，每单留痕可追踪</td>
          </tr>
          <tr>
            <td><strong>基于会话</strong></td>
            <td>事务单从当前会话带出：类型预判、描述预填本次未解决的事项 —— <strong>员工不需要重新复述一遍</strong></td>
          </tr>
          <tr>
            <td><strong>流转</strong></td>
            <td>人事队列 → 接受咨询后开聊天通道、可多轮回复；关闭方式：手动关闭或标记完成 24h 自动关闭</td>
          </tr>
          <tr>
            <td><strong>次数</strong></td>
            <td><strong>不限次，一单一事</strong>。防滥用不靠给员工设墙：事务单是单据不是对话，没有磨轮次的通道</td>
          </tr>
          <tr>
            <td><strong>与薪酬工单的边界</strong></td>
            <td>已发放工资的争议<strong>不走事务单</strong>，仍走 6.9 的取证复核闸门；事务单不占薪酬工单月度额度</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么是单据不是对话：</strong>把「找人事」改造成制度行为后，员工侧需要两个出口：
        薪酬争议走工单（有闸门、有额度、有预核查），日常事务走事务单（无闸门、不限次、一单一事）。
        <strong>两者闸门力度不同是因为风险不同</strong> —— 争议直接碰钱、要防绕过；日常事务碰不到钱、拦的成本高于放行。
      </div>
    </div>

    <div id="ha-68-im" class="section">
      <div class="section-header">
        <h4>6.8.6 IM 通道控制：单向往来</h4>
        <DocCopyButton section-id="ha-68-im" />
      </div>
      <p class="doc-p">
        现状是 IM 里员工可以随时主动找人事聊 —— 这条通道与闸门设计冲突：
        员工绕开复核直接找人事，闸门、额度与预核查全部失效。所以把「找人事」从社交行为改造成制度行为。
        <strong>注意适用范围：本节拦截只针对一线服务岗位（推拿师、客户经理）</strong> ——
        总部等其他岗位不涉及这套闸门，找人事没有这个限制，仍按现行 IM 直接沟通。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 190px;">方向 / 范围</th><th>规则</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>适用范围</strong></td>
            <td><strong>仅推拿师、客户经理</strong>（含全职与非全）受本节的拦截约束 —— 这两类是接待创收岗，薪酬争议与日常事务都在本产品里收口。
                <strong>总部及其他职能岗位不受限制</strong>：既有 IM 直聊人事的路径照旧，不做拦截、不要求走事务单</td>
          </tr>
          <tr>
            <td><strong>人事 → 员工：可主动</strong></td>
            <td>工单处理中需要核实的、群体性疑问需要兜底告知的，人事主动触达不受限 —— 这是整个体系保留的兜底口子（<strong>对所有岗位一致</strong>）</td>
          </tr>
          <tr>
            <td><strong>员工 → 人事直聊：一线岗位不可主动</strong></td>
            <td>IM 侧拦截这两类岗位员工对人事的主动发起；拦截提示引导回【人事服务】完成分流 ——
                能自助的当场解决，不能自助的走事务单或薪酬工单闸门。总部等其他岗位不受此限</td>
          </tr>
          <tr>
            <td><strong>员工侧主动通道（两条，均经入口）</strong></td>
            <td>① 事务单：域外事项在【人事服务】内提交，一单一事、人事接受咨询后开通道多轮回复；
                ② 薪酬工单的补充说明：经事件通道建立、受工单状态限制，工单在途可补充，结案即收口。
                <strong>两条都在入口里发起，没有「找人事聊」的第三条</strong></td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么只限一线岗位：</strong>拦截的目的是防止绕开闸门 —— 而闸门只为薪酬争议（推拿师、客户经理）设计。
        总部岗位没有「工单额度 / 复核闸门」这套机制，也没有对应的薪酬底账，硬套拦截等于无端增加沟通成本。
        <br /><br />
        <strong>实现归属单列：</strong>本节定的是产品规则；拦截由 IM 平台侧配置实现还是事件编排侧实现，挂 7.1 待决。
        <strong>按岗位区分拦截</strong>须在实现时明确：拦截规则要带岗位条件，<strong>不能一刀切对全员生效</strong>。
      </div>
    </div>
      </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'ha-68', label: '6.8 共用规则' },
  { id: 'ha-68-walls', label: '6.8.1 三道围墙' },
  { id: 'ha-68-voice', label: '员工侧表达原则', indent: true },
  { id: 'ha-68-map', label: '显示名称映射', indent: true },
  { id: 'ha-68-depth', label: '6.8.2 四层深度' },
  { id: 'ha-68-quota', label: '6.8.3 通道与额度' },
  { id: 'ha-68-session', label: '6.8.4 会话生命周期' },
  { id: 'ha-68-ticket', label: '6.8.5 事务单规则' },
  { id: 'ha-68-im', label: '6.8.6 IM 通道控制' },
  { id: 'ha-68-ticket', label: '6.8.5 事务单规则' },
  { id: 'ha-68-im', label: '6.8.6 IM 通道控制' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '六、功能详细说明' },
  { label: '6.8 五类共用规则' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
</style>
