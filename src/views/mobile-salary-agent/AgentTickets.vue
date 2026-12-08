<!--
  移动端 · 人事服务（员工侧 · 我的事项与工单）
  顶部：薪酬工单额度（本月剩 x/2，成单才扣）+ 特殊联系剩余次数（月限 1 次）。
  列表：五类场景全量，按场景标签区分；薪酬单显主张/核算，事务单显事项标题。
  详情：薪酬走三件套（主张/取证/复核/答复）；事务走事项说明 + 沟通通道（人事接单后开启，可多轮）。
  身份切换用 PersonaSwitchSA（演示辅具，不是功能）。
  视觉沿用移动端规范：全屏页、白 sticky 页头、白卡 12px、品牌红 #a40035、自写底部弹层。
-->
<template>
  <div class="m-page">
    <header class="page-header">
      <el-icon class="back-icon" @click="goBack"><ArrowLeft /></el-icon>
      <h1>我的事项与工单</h1>
      <PersonaSwitchSA />
    </header>

    <div class="content-container">
      <!-- 额度卡：薪酬工单额度 + 特殊联系次数 -->
      <div class="quota-card">
        <div class="qc-block">
          <p class="qc-label">本月薪酬工单额度</p>
          <p class="qc-value">{{ monthlyLeft }}<span>/{{ monthlyQuota }} 次</span></p>
        </div>
        <div class="qc-divider"></div>
        <div class="qc-block">
          <p class="qc-label">特殊联系</p>
          <p class="qc-value">{{ specialLeft }}<span>/1 次</span></p>
        </div>
      </div>
      <p class="qc-note">薪酬工单成单才扣次；请假 / 调班顶班 / 离职 不占额度；特殊联系每月限 1 次。</p>

      <div class="section-title-row">
        <span class="red-bar"></span>
        <span class="section-title">事项记录</span>
        <span class="title-count">{{ myEntries.length ? `${myEntries.length} 条` : '' }}</span>
      </div>

      <div v-if="!myEntries.length" class="empty-card">
        <p>还没有提交过事项。</p>
        <p class="empty-sub">有疑问随时和助手聊，需要时会引导你提交。</p>
      </div>

      <button v-for="t in myEntries" :key="t.id" class="ticket-card" @click="openDetail(t)">
        <div class="tc-head">
          <span class="scene-tag" :class="t.scene">{{ sceneLabel(t.scene) }}</span>
          <span class="tc-title">{{ isSalary(t) ? t.salaryItem : t.title }}</span>
          <span class="st-tag" :class="t.status">{{ statusLabel(t.status) }}</span>
        </div>
        <div class="tc-meta">
          <span>{{ t.id }}</span>
          <span>{{ isSalary(t) ? t.period : t.createdAt.slice(0, 16) }}</span>
        </div>
        <div class="tc-foot">
          <span class="tc-brief">{{ briefOf(t) }}</span>
          <span v-if="(t.messages || []).length" class="tc-chat">{{ t.messages.length }} 条沟通</span>
        </div>
      </button>
    </div>

    <!-- 详情弹层 -->
    <div v-if="detail" class="sheet-mask" @click.self="detail = null">
      <div class="sheet">
        <div class="sheet-bar"></div>
        <div class="dt-head">
          <p class="sheet-title">{{ isSalary(detail) ? detail.salaryItem : detail.title }}</p>
          <span class="scene-tag" :class="detail.scene">{{ sceneLabel(detail.scene) }}</span>
          <span class="st-tag" :class="detail.status">{{ statusLabel(detail.status) }}</span>
        </div>
        <p class="dt-sub">{{ detail.id }} · {{ isSalary(detail) ? detail.period : '' }} {{ detail.createdAt.slice(0, 16) }}</p>

        <!-- 薪酬：三件套 -->
        <template v-if="isSalary(detail)">
          <p class="dt-label">你的主张</p>
          <div class="dt-dispute">
            <div class="dd-nums">
              <div class="dd-cell"><span>你认为</span><b>{{ fmtVal(detail.dispute.expected) }}</b></div>
              <div class="dd-cell"><span>系统核算</span><b>{{ fmtVal(detail.dispute.actual) }}</b></div>
            </div>
            <p class="dd-reason">{{ detail.dispute.reason }}</p>
          </div>

          <p class="dt-label">你的证据</p>
          <div class="dt-evi">
            <div v-for="(e, i) in detail.evidence" :key="i" :class="e.kind === 'shot' ? 'evi-shot' : 'evi-desc'">
              <span v-if="e.kind === 'shot'" class="shot-icon"></span>
              {{ e.text || e.label }}
            </div>
          </div>

          <p class="dt-label">助手复核</p>
          <div class="dt-recheck">
            <span class="rc-conclusion" :class="detail.recheck.deviate > 0 ? 'deviate' : 'keep'">
              {{ detail.recheck.conclusion }}<template v-if="detail.recheck.deviate > 0">（{{ detail.recheck.deviate }} 元）</template>
            </span>
            <div v-for="(s, i) in detail.recheck.steps" :key="i" class="rc-step">
              <span class="rc-no">{{ i + 1 }}</span>{{ s }}
            </div>
          </div>

          <template v-if="detail.status === 'closed' && detail.reply">
            <p class="dt-label">人事答复</p>
            <div class="dt-reply">
              <p class="dr-meta">{{ detail.reply.by }} · {{ detail.reply.at }}</p>
              <p class="dr-text">{{ detail.reply.text }}</p>
            </div>
          </template>
          <p v-else-if="detail.status === 'processing'" class="dt-progress">人事已接受咨询，正在处理。</p>
          <p v-else class="dt-progress">已提交，等待人事处理。</p>
        </template>

        <!-- 事务：说明 + 沟通通道 -->
        <template v-else>
          <p class="dt-label">你提交的说明</p>
          <div class="dt-content">{{ detail.content }}</div>
          <template v-if="detail.leaveQuotaNote">
            <p class="dt-label">假期与名额</p>
            <div class="dt-quota">{{ detail.leaveQuotaNote }}</div>
          </template>

          <p class="dt-label">沟通记录</p>
          <div v-if="(detail.messages || []).length" class="chat-box">
            <div v-for="(m, i) in detail.messages" :key="i" class="chat-row" :class="m.from">
              <span class="chat-meta">{{ m.from === 'hr' ? '人事' : '你' }} · {{ m.at }}</span>
              <p class="chat-text">{{ m.text }}</p>
            </div>
          </div>
          <p v-else class="dt-progress">人事接受咨询后会在这里和你沟通，通道只聊本事项。</p>

          <template v-if="detail.status === 'processing'">
            <div class="chat-input-row">
              <textarea v-model="chatText" class="reply-input" rows="2" placeholder="补充说明（只聊本事项）…"></textarea>
            </div>
            <div class="sheet-act">
              <button class="act-btn primary" :disabled="!chatText.trim()" @click="sendChat(detail.id)">发送</button>
            </div>
          </template>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'
import PersonaSwitchSA from '../../components/salary-agent/PersonaSwitchSA.vue'
import { statusLabel, sceneLabel, MONTHLY_QUOTA } from '../../mock/salaryAgentTickets.js'
import { myEntries, monthlyLeft, specialLeft, empSendChat } from '../../mock/salaryAgentTicketsStore.js'

const router = useRouter()

const monthlyQuota = MONTHLY_QUOTA
const detail = ref(null)
const chatText = ref('')

const isSalary = (t) => (t.scene || 'salary') === 'salary'

function openDetail (t) { detail.value = t; chatText.value = '' }

function briefOf (t) {
  if (isSalary(t)) return `主张 ${t.dispute.expected} · 系统 ${t.dispute.actual}`
  return t.content.length > 22 ? t.content.slice(0, 22) + '…' : t.content
}
function fmtVal (v) { return typeof v === 'number' ? `${v} 元` : v }

function sendChat (id) {
  const text = chatText.value.trim()
  if (!text) return
  empSendChat(id, text)
  chatText.value = ''
  detail.value = myEntries.value.find(t => t.id === id)
}

function goBack () { router.push('/mobile-menu') }
</script>

<style scoped>
.m-page { min-height: 100vh; background: #f5f5f5; padding-bottom: 24px; }
.page-header { position: sticky; top: 0; z-index: 10; height: 48px; background: #fff; display: flex; align-items: center; padding: 0 12px; gap: 8px; border-bottom: 1px solid #f0e7ea; }
.page-header h1 { font-size: 16px; font-weight: 500; color: #262626; flex: 1; margin: 0; }
.back-icon { font-size: 20px; color: #595959; }

.content-container { padding: 14px 12px 0; }

.quota-card { background: linear-gradient(135deg, #c31450, #a40035); border-radius: 12px; padding: 14px 16px; color: #fff; display: flex; align-items: center; gap: 16px; }
.qc-block { flex: 1; }
.qc-divider { width: 1px; height: 34px; background: rgba(255, 255, 255, 0.25); }
.qc-label { margin: 0 0 4px; font-size: 12px; opacity: 0.85; }
.qc-value { margin: 0; font-size: 24px; font-weight: 500; }
.qc-value span { font-size: 12px; opacity: 0.85; font-weight: 400; }
.qc-note { margin: 8px 2px 0; font-size: 11px; line-height: 1.6; color: #8c8c8c; }

.section-title-row { display: flex; align-items: center; gap: 8px; margin: 16px 2px 10px; }
.red-bar { width: 3px; height: 14px; border-radius: 2px; background: #a40035; }
.section-title { font-size: 14px; font-weight: 500; color: #262626; }
.title-count { font-size: 12px; color: #8c8c8c; }

.empty-card { background: #fff; border-radius: 12px; padding: 20px 16px; text-align: center; }
.empty-card p { margin: 0; font-size: 13px; color: #595959; }
.empty-sub { margin-top: 6px !important; font-size: 12px; color: #bfbfbf !important; line-height: 1.6; }

.ticket-card { width: 100%; display: block; text-align: left; background: #fff; border: none; border-radius: 12px; padding: 12px 14px; margin-bottom: 10px; }
.tc-head { display: flex; align-items: center; gap: 8px; }
.tc-title { flex: 1; font-size: 14px; font-weight: 500; color: #262626; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tc-meta { display: flex; gap: 10px; font-size: 11px; color: #bfbfbf; margin: 6px 0 8px; }
.tc-foot { display: flex; align-items: center; gap: 8px; }
.tc-brief { flex: 1; font-size: 12px; color: #8c8c8c; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tc-chat { font-size: 11px; color: #854f0b; flex: none; }

.scene-tag { font-size: 11px; padding: 2px 7px; border-radius: 8px; flex: none; background: #f1efe8; color: #5f5e5a; }
.scene-tag.salary { background: #fceff2; color: #a40035; }
.scene-tag.leave { background: #faeeda; color: #854f0b; }
.scene-tag.shift { background: #eaf3de; color: #3b6d11; }
.scene-tag.resign { background: #e6f1fb; color: #185fa5; }
.scene-tag.special { background: #eeedfe; color: #534ab7; }

.st-tag { font-size: 11px; padding: 3px 8px; border-radius: 10px; flex: none; }
.st-tag.pending { background: #fceff2; color: #a40035; }
.st-tag.processing { background: #faeeda; color: #854f0b; }
.st-tag.closed { background: #f1efe8; color: #5f5e5a; }

.sheet-mask { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.45); display: flex; align-items: flex-end; z-index: 200; }
.sheet { width: 100%; max-height: 88vh; overflow-y: auto; background: #fff; border-radius: 16px 16px 0 0; padding: 14px 16px 24px; }
.sheet-bar { width: 36px; height: 4px; border-radius: 2px; background: #e8e8e8; margin: 0 auto 12px; }
.sheet-title { font-size: 16px; font-weight: 500; color: #262626; margin: 0; flex: 1; }
.dt-head { display: flex; align-items: center; gap: 8px; }
.dt-sub { font-size: 11px; color: #bfbfbf; margin: 6px 0 0; }
.dt-label { font-size: 13px; font-weight: 500; color: #262626; margin: 16px 0 8px; }

.dt-dispute { background: #fafafa; border-radius: 10px; padding: 12px; }
.dd-nums { display: flex; gap: 10px; }
.dd-cell { flex: 1; background: #fff; border-radius: 8px; padding: 8px 10px; }
.dd-cell span { display: block; font-size: 11px; color: #8c8c8c; margin-bottom: 4px; }
.dd-cell b { font-size: 15px; color: #262626; font-weight: 500; }
.dd-reason { margin: 8px 0 0; font-size: 12px; color: #595959; line-height: 1.6; }

.dt-evi { display: flex; flex-direction: column; gap: 6px; }
.evi-desc { background: #fff; border: 1px solid #f0f0f0; border-radius: 8px; padding: 8px 10px; font-size: 12px; color: #595959; line-height: 1.6; }
.evi-shot { display: flex; align-items: center; gap: 8px; background: #fff; border: 1px dashed #d9b3bd; border-radius: 8px; padding: 8px 10px; font-size: 12px; color: #595959; }
.shot-icon { width: 14px; height: 14px; border-radius: 3px; background: #f0d5dc; flex: none; }

.dt-recheck { background: #fafafa; border-radius: 10px; padding: 12px; }
.rc-conclusion { font-size: 13px; font-weight: 500; display: block; margin-bottom: 8px; }
.rc-conclusion.deviate { color: #a40035; }
.rc-conclusion.keep { color: #5f5e5a; }
.rc-step { display: flex; gap: 8px; font-size: 12px; color: #595959; line-height: 1.6; padding: 4px 0; }
.rc-no { flex: none; width: 18px; height: 18px; border-radius: 50%; background: #f1efe8; color: #5f5e5a; font-size: 10px; display: flex; align-items: center; justify-content: center; margin-top: 1px; }

.dt-reply { background: #fafafa; border-radius: 10px; padding: 12px; }
.dr-meta { margin: 0 0 6px; font-size: 11px; color: #8c8c8c; }
.dr-text { margin: 0; font-size: 13px; color: #262626; line-height: 1.7; }
.dt-progress { margin: 12px 0 0; font-size: 12px; color: #854f0b; background: #faeeda; border-radius: 8px; padding: 10px 12px; line-height: 1.6; }

.dt-content { background: #fafafa; border-radius: 10px; padding: 12px; font-size: 13px; color: #262626; line-height: 1.7; }
.dt-quota { background: #faeeda; border-radius: 10px; padding: 10px 12px; font-size: 12px; color: #854f0b; line-height: 1.6; }

.chat-box { display: flex; flex-direction: column; gap: 10px; background: #fafafa; border-radius: 10px; padding: 12px; }
.chat-row { max-width: 90%; }
.chat-row.hr { align-self: flex-start; }
.chat-row.emp { align-self: flex-end; text-align: right; }
.chat-meta { font-size: 11px; color: #bfbfbf; }
.chat-text { margin: 4px 0 0; font-size: 13px; color: #262626; background: #fff; border-radius: 8px; padding: 9px 12px; line-height: 1.6; }
.chat-row.emp .chat-text { background: #fceff2; }

.chat-input-row { margin-top: 12px; }
.reply-input { width: 100%; box-sizing: border-box; border: 1px solid #e8e8e8; border-radius: 10px; padding: 10px 12px; font-size: 13px; color: #262626; resize: none; background: #fafafa; }
.reply-input:focus { outline: none; border-color: #a40035; }

.sheet-act { display: flex; gap: 10px; margin-top: 14px; }
.sheet-act .act-btn { flex: 1; }
.act-btn { border-radius: 10px; padding: 12px 0; font-size: 14px; }
.act-btn.primary { background: linear-gradient(135deg, #c31450, #a40035); color: #fff; border: none; }
.act-btn.primary:disabled { opacity: 0.45; }
</style>
