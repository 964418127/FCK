<template>
  <DocShell
    :toc-items="tocItems"
    title="七、附录"
    subtitle="7.1 待决事项 · 7.2 总部岗位与薪酬构成对照"
    version="v0.2"
    date="2026-12-15"
    :breadcrumbs="breadcrumbs"
  >
    <!-- 7.1 待决 -->
    <div id="hq-7-1" class="section">
      <div class="section-header">
        <h2>7.1 待决事项</h2>
        <DocCopyButton section-id="hq-7-1" />
      </div>
      <p class="doc-p">
        财务口径里没写死、但进系统算薪必须补齐的几条。这些不拍板，6.1 / 6.2 的配置与公式就填不满；
        其余岗位后续梳理时同样会撞上，先在这里集中挂起。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 60px;">编号</th><th style="width: 220px;">待决事项</th><th>卡在哪 / 要谁定</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>7.1.1</strong></td>
            <td>各岗位「计件 / 保密 / 常乐豆」的月度标准金额</td>
            <td>财务表只给了生成比例（0~25% 等），没给基准额。需财务 / 薪酬侧按岗位给出标准额，才能算出实际金额</td>
          </tr>
          <tr>
            <td><strong>7.1.2</strong></td>
            <td>「生成 0%~25%」的具体档位映射</td>
            <td>财务口径只说"验收通过生成 0%~25%"，没写什么验收结果对应哪个比例。需业务定：通过=25%？部分通过按几档？</td>
          </tr>
          <tr>
            <td><strong>7.1.3</strong></td>
            <td>保密工资是否真无业务量依赖</td>
            <td>口径写"每周定时生成 25%"，是否意味着只要在岗就发满、与绩效无关？需确认保密工资的发放前提（在岗 / 无违纪）</td>
          </tr>
          <tr>
            <td><strong>7.1.4</strong></td>
            <td>超额奖金 20% 封顶的计算基数时点</td>
            <td>封顶 =（计件＋保密＋豆）×20%，但月内三类收入是逐周生成、月末才齐。需确认封顶校验在月末一次做，还是逐周滚动校验</td>
          </tr>
          <tr>
            <td><strong>7.1.5</strong></td>
            <td>离职 / 入职当月折算规则</td>
            <td>按周释放的固定金额不足一周怎么算、按天释放的缺勤怎么扣，需统一口径</td>
          </tr>
          <tr>
            <td><strong>7.1.6</strong></td>
            <td>「录入日程」缺漏的后果（按天释放的固定金额）</td>
            <td>财务口径只说「每天录入工作日程，次日生成」，没写<strong>没录怎么办</strong>：扣当天份额？默认按满额发？还是不算出勤？这直接决定少发的口子开多大，必须业务拍板</td>
          </tr>
          <tr>
            <td><strong>7.1.7</strong></td>
            <td>总裁办三人年终奖的金额与计算口径</td>
            <td>原文只写「随 2028 年 1 月 1 日自动生成」，<strong>给多少、按什么算、是否与年度考核挂钩</strong>全没写。与数据架构师「2 万 ÷ 12 月摊」不是一回事，不能套用</td>
          </tr>
          <tr>
            <td><strong>7.1.8</strong></td>
            <td>绩效的关账日与补算口径</td>
            <td>次月几号算上月绩效、业务系统几号前录齐；关账后数据改了走补发还是滚动进下月。财务表未写，直接影响 6.1.5 / 6.2 的结算时序</td>
          </tr>
          <tr>
            <td><strong>7.1.9</strong></td>
            <td>法定节假日是否计入月天数基数</td>
            <td>6.1.7 已定默认 = 自然天数 − 双休天数；长假月份节假日多，是否也从分母剔除需确认（剔除会抬高每日预估与每日释放额）</td>
          </tr>
          <tr>
            <td><strong>7.1.10</strong></td>
            <td>门店人事豆的单价</td>
            <td>原文写「达标门店数×单价 <strong>XX 元</strong>」，单价没给。需业务定每店单价（见 6.3.6）</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>处理原则：</strong>能用现行规则直接定的直接写进 6.x，不往这里塞；只有财务表确实没写、又必须业务拍板的，才挂这里。
      </div>
    </div>

    <!-- 7.2 岗位与薪酬模式对照 -->
    <div id="hq-7-2" class="section">
      <div class="section-header">
        <h2>7.2 总部岗位与薪酬构成对照</h2>
      </div>
      <p class="doc-p">
        把财务预算表全部 89 人按「事件（部门）→ 岗位」摊开，标注每岗的薪酬构成与是否有保底 / 补贴，作为逐项梳理的底账。
        本表按部门排（便于对着财务原表查），第六章按职责边界组织——通用机制在 6.1、各岗位差异在 6.2 按岗位类归拢、
        逐薪酬项的数据对象与公式在 <strong>6.3</strong>，靠下方读法 note 对应。
      </p>
      <div class="ledger-wrap">
        <table class="data-table ledger">
          <thead>
            <tr>
              <th class="group" colspan="2">事件 / 岗位</th>
              <th>人数</th>
              <th>薪酬模式</th>
              <th>计件触发</th>
              <th>常乐豆规则</th>
              <th>其他</th>
            </tr>
          </thead>
          <tbody>
            <tr><td rowspan="4" class="group">总裁办</td><td>董事长</td><td>1</td><td>计件＋保密＋豆</td><td>按天自动（不凭日程）</td><td>按天自动（不凭日程）</td><td>年终奖 2028-01-01 一次性</td></tr>
            <tr><td>总经理</td><td>1</td><td>计件＋保密＋豆</td><td>按天自动（不凭日程）</td><td>按天自动（不凭日程）</td><td>年终奖 2028-01-01 一次性</td></tr>
            <tr><td>运营副总裁</td><td>1</td><td>计件＋保密＋豆</td><td>按天自动（不凭日程）</td><td>按天自动（不凭日程）</td><td>年终奖 2028-01-01 一次性</td></tr>
            <tr><td>首席信息官</td><td>1</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>按天录入日程</td><td>—</td></tr>

            <tr><td rowspan="3" class="group">财务</td><td>预算规划及部署</td><td>1</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>按天录入日程</td><td>—</td></tr>
            <tr><td>税务</td><td>1</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>按天录入日程</td><td>—</td></tr>
            <tr><td>银行</td><td>1</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>按天录入日程</td><td>—</td></tr>

            <tr><td rowspan="5" class="group">供应链管理</td><td>供应链总监</td><td>1</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>月度（新店＋采购）结余×3%</td><td>装修工期 KPI 扣款</td></tr>
            <tr><td>CAD 设计</td><td>1</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>（装修包干价−成本）×2%</td><td>装修工期 KPI 扣款</td></tr>
            <tr><td>新店采购</td><td>1</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>（装修包干价−成本）×3%</td><td>装修工期 KPI 扣款</td></tr>
            <tr><td>消耗品采购</td><td>1</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>（消耗品布草结余）×3%</td><td>—</td></tr>
            <tr><td>资产专员</td><td>7</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>按天录入日程</td><td>—</td></tr>

            <tr><td rowspan="3" class="group">研发</td><td>推拿之家总监</td><td>1</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>回头率达标人数×100 元等</td><td>—</td></tr>
            <tr><td>技术总监</td><td>4</td><td>计件＋保密＋豆</td><td>培训场次×单价</td><td>回头率×200 元，含保底豆</td><td>—</td></tr>
            <tr><td>技术副总</td><td>14</td><td>计件＋保密＋豆</td><td>培训场次×900 元</td><td>回头率 / 新人达标×单价，含保底豆</td><td>—</td></tr>

            <tr><td rowspan="4" class="group">招聘</td><td>人才库运营</td><td>1</td><td>计件＋保密＋豆</td><td>剪辑时长×10 元/分</td><td>—</td><td>—</td></tr>
            <tr><td>招聘经理</td><td>1</td><td>计件＋保密＋豆</td><td>周生成 25%</td><td>回头客×0.8 元等</td><td>—</td></tr>
            <tr><td>新媒体运营</td><td>1</td><td>计件＋保密＋豆</td><td>阶梯招生人数</td><td>回头客合计×1.2 元</td><td>—</td></tr>
            <tr><td>招生老师</td><td>3</td><td>计件＋保密＋豆</td><td>阶梯招生人数</td><td>回头客×3 元等</td><td>—</td></tr>

            <tr><td rowspan="2" class="group">人事</td><td>门店人事</td><td>3</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>配置比达标门店数×单价</td><td>保底薪资 KPI 扣款</td></tr>
            <tr><td>总部人事</td><td>1</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>按天录入日程</td><td>—</td></tr>

            <tr><td rowspan="5" class="group">用户中心</td><td>城市总</td><td>8</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>拓店提成＋利润提成＋住宿豆（川渝外 3000）</td><td>—</td></tr>
            <tr><td>城市总助理（何彦 / 刘思琪 / 谭淋方）</td><td>3</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>评价率达标门店数×140，保底 3000（刘思琪单独 200 / 250 无保底）</td><td>—</td></tr>
            <tr><td>城市总助理（房美 / 刘庆）</td><td>2</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>单店（实际−目标营业额）×5%</td><td>—</td></tr>
            <tr><td>会员运营</td><td>3</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>按天录入日程</td><td>—</td></tr>
            <tr><td>品质主管</td><td>2</td><td>计件＋保密＋豆</td><td>按天录入日程</td><td>按天录入日程</td><td>投诉留存率 KPI 扣款</td></tr>

            <tr><td rowspan="4" class="group">数字化中心</td><td>产品经理 / 产品设计</td><td>5</td><td>计件＋保密＋豆</td><td>周任务验收</td><td>文档交付 / 设计验收，0~25% 或 0~100%</td><td>超额奖金 20% 封顶</td></tr>
            <tr><td>架构师 / 基建开发 / 智能体 / 开发工程师</td><td>11</td><td>计件＋保密＋豆</td><td>周代码/文档验收</td><td>测试用例验收 0~25%</td><td>超额奖金 20% 封顶</td></tr>
            <tr><td>运维组组长 / 自动化测试 / 运维工程师</td><td>4</td><td>计件＋保密＋豆</td><td>按天（组长）/ 周验收</td><td>周任务确认 0~25%</td><td>—</td></tr>
            <tr><td>数据架构师 / 数据开发师</td><td>4</td><td>计件＋保密＋豆</td><td>周任务签收</td><td>任务签收 0~25%</td><td>数据架构师有年终奖</td></tr>
          </tbody>
        </table>
      </div>
      <div class="note">
        <strong>读法：</strong>「计件触发」列写的是这一项计件工资按什么业务事实生成（按天日程 / 周任务验收 / 培训场次 / 阶梯人数）；
        「常乐豆规则」列是财务口径里常乐豆的具体公式（结余×比例、回头率×单价、达标人数×单价等）。
        本表按部门排，便于对着财务原表查；第六章按职责边界组织，两者靠这张表对应：
        通用的配置 / 数据对象 / 试用期 / 看板机制归 <strong>6.1</strong>（所有岗位共用）；
        每类岗位的金额配置、专属数据对象、试用期时长与释放节奏归 <strong>6.2</strong>（按岗位类逐类说明，见 6.2.1~6.2.7）。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'hq-7-1', label: '7.1 待决事项' },
  { id: 'hq-7-2', label: '7.2 总部岗位与薪酬构成对照' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '模块化薪酬', to: '/docs/hq-salary' },
  { label: '七、附录' }
]
</script>

<style scoped src="./doc-base.css"></style>
