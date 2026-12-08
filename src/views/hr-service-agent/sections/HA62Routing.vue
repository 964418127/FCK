<!-- 人事服务 Agent2 · 6.2 域判定：一句话分到五条路 -->
<template>
  <DocShell
    :toc-items="tocItems"
    title="6.2 域判定"
    subtitle="一句话分到五条路之一：按岗位底账判定，硬规则不靠模型猜"
    version="v1.0"
    date="2026-12-01"
    :breadcrumbs="breadcrumbs"
  >
    <div id="ha-62" class="section">
      <div class="section-header">
        <h2>域判定</h2>
        <DocCopyButton section-id="ha-62" />
      </div>
      <p class="doc-p">
        员工不会说「我要问薪酬」或「我要请假」。他说的是「我这周六的班想调一下」——
        判定这句话属于哪一类，是链路的第一道闸。<strong>判错类别，后面全错</strong>：把调班当请假，会把他带去错的通道。
      </p>
      <div class="note">
        <strong>判定是硬规则，不是模型猜：</strong>按<strong>岗位底账</strong>（该岗位现行有哪些薪酬项）
        判定「是不是薪酬问题」——底账之内算薪酬域，底账之外按关键词归入其余四类。
        这与围墙同一可靠性：同样的输入永远得到同样的判定结果。
      </div>
    </div>

    <div id="ha-62-table" class="section">
      <div class="section-header">
        <h4>6.2.1 五类的识别特征</h4>
        <DocCopyButton section-id="ha-62-table" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 110px;">类别</th><th style="width: 260px;">识别特征</th><th>典型说法</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>薪酬</strong></td>
            <td>指向岗位底账里的<strong>某个薪酬项</strong>（提成、保底、津贴、扣款…），或问「这个月能拿多少」</td>
            <td>「3 号客次提成为什么只有 15 块」「我这个月提成有多少了」</td>
          </tr>
          <tr>
            <td><strong>请假</strong></td>
            <td>要休假，并涉<strong>具体日期</strong></td>
            <td>「我想请假」「12 月 3 日想休一天」</td>
          </tr>
          <tr>
            <td><strong>调班顶班</strong></td>
            <td>要换班次、取消班次、找人顶班</td>
            <td>「我这周六的班想调一下」「28 号下午想和周日对调」</td>
          </tr>
          <tr>
            <td><strong>离职</strong></td>
            <td>提到离职意向、手续、日期</td>
            <td>「我想离职，怎么办」</td>
          </tr>
          <tr>
            <td><strong>特殊联系</strong></td>
            <td>前四类都不覆盖的事</td>
            <td>「我有个别的事想找人事」</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div id="ha-62-edge" class="section">
      <div class="section-header">
        <h4>6.2.2 边界情况怎么判</h4>
        <DocCopyButton section-id="ha-62-edge" />
      </div>
      <table class="data-table">
        <thead>
          <tr><th style="width: 240px;">情况</th><th>判定</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>一句话里有两类</strong></td>
            <td>按<strong>最先出现的诉求</strong>判定，答完再主动提示「你刚还提到另一件事，要不要接着说」</td>
          </tr>
          <tr>
            <td><strong>薪酬项里的扣款有争议</strong></td>
            <td>属<strong>薪酬</strong>，不属特殊联系 —— 只要指向底账内的项，一律走薪酬查证</td>
          </tr>
          <tr>
            <td><strong>社保 / 公积金缴纳状态</strong></td>
            <td>属<strong>薪酬</strong>域内可答部分（个人部分代扣）；<strong>公司缴纳部分不在场</strong>，
                按 6.3.2 的裁剪规则处理：在场部分按层答，不在场部分不解读、给转人事动作</td>
          </tr>
          <tr>
            <td><strong>请假被拒后的申诉</strong></td>
            <td>不重新判为请假 —— 已经是结论争议，转<strong>调班顶班 / 事务单</strong>由人事处理，不在 Agent 内二次判定</td>
          </tr>
          <tr>
            <td><strong>说不出具体类别</strong></td>
            <td>不逼员工选类别 —— 按<strong>特殊联系</strong>处理，但要先问一句「具体是什么事」，
                试图归入前四类；归不进去才走特殊联系（限次，不能浪费在能归类的事上）</td>
          </tr>
          <tr>
            <td><strong>明显不属于人事范围</strong></td>
            <td>不硬转 —— 说明「这不在我能查的范围」，不引导、不建单，直接结束</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div id="ha-62-out" class="section">
      <div class="section-header">
        <h4>6.2.3 判定之后给什么</h4>
        <DocCopyButton section-id="ha-62-out" />
      </div>
      <p class="doc-p">
        判定不做「宣告」。员工不需要知道系统把他归到了哪一类 —— 他只需要得到答复或下一步动作。
      </p>
      <table class="data-table">
        <thead>
          <tr><th style="width: 150px;">不要这样说</th><th>要这样做</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>「这属于请假类问题」</td>
            <td>直接给假期余额与审核界线</td>
          </tr>
          <tr>
            <td>「这不属于薪酬域」</td>
            <td>「我这边查不到这部分，可以转给人事核实」+ 带出转办动作</td>
          </tr>
          <tr>
            <td>「判定为特殊联系」</td>
            <td>「这个每月能提交 1 次，本月还剩 1 次」+ 说明提交后会发生什么</td>
          </tr>
        </tbody>
      </table>
      <div class="note">
        <strong>为什么不宣告类别：</strong>宣告会让员工以为「类别是我自己选的」，
        之后一旦要改口就变成系统错误。判定是内部动作，员工看到的是结果。
      </div>
    </div>
  </DocShell>
</template>

<script setup>
import DocShell from '../../../docs/components/DocShell.vue'
import DocCopyButton from '../../../docs/components/DocCopyButton.vue'

const tocItems = [
  { id: 'ha-62', label: '6.2 域判定' },
  { id: 'ha-62-table', label: '6.2.1 识别特征' },
  { id: 'ha-62-edge', label: '6.2.2 边界情况' },
  { id: 'ha-62-out', label: '6.2.3 判定之后' }
]

const breadcrumbs = [
  { label: '文档中心', to: '/docs' },
  { label: '人事服务 Agent2', to: '/docs/hr-service-agent' },
  { label: '六、功能详细说明' },
  { label: '6.2 域判定' }
]
</script>

<style scoped src="./doc-base.css"></style>

<style scoped>
</style>
