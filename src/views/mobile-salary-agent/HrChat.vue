<!--
  移动端 · 工单沟通（人事侧 · IM 聊天页）
  从「人事事务处理」的工单详情点「进入沟通」进入，是独立的一对一聊天页，不嵌在详情弹层里。
  通道是 scoped 的：只聊本单事由；顶栏常驻事由与员工，提醒边界。
  状态：processing 可发消息；closed 只读。
  视觉沿用移动端规范：全屏页、白 sticky 页头、浅灰底、自写底部输入区、品牌红 #a40035。
-->
<template>
  <div class="m-page chat-page">
    <header class="page-header">
      <el-icon class="back-icon" @click="goBack"><ArrowLeft /></el-icon>
      <div class="hdr-mid">
        <h1>{{ ticket ? (isSalary(ticket) ? ticket.salaryItem : ticket.title) : '沟通' }}</h1>
        <p class="hdr-sub" v-if="ticket">{{ ticket.employeeName }}（{{ ticket.employeeId }}）· 仅限本单事由</p>
      </div>
    </header>

    <div v-if="!ticket" class="empty-wrap">
      <p>找不到这张工单。</p>
      <button class="back-btn" @click="goBack">返回</button>
    </div>

    <template v-else>
      <!-- 事由条：常驻提醒通道边界 -->
      <div class="scope-bar">
        <span class="scope-tag">{{ sceneLabel(ticket.scene) }}</span>
        <span class="scope-text">本通道仅就这件事沟通，其他问题请另提</span>
      </div>

      <div class="chat-scroll" ref="scrollEl">
        <div v-for="(m, i) in ticket.messages" :key="i" class="msg-row" :class="m.from">
          <template v-if="m.from === 'emp'">
            <div class="bubble emp">{{ m.text }}</div>
            <span class="msg-time">{{ m.at.slice(11, 16) }}</span>
          </template>
          <template v-else>
            <div class="hr-head"><span class="hr-avatar">人</span><span class="hr-name">你 · 人事</span></div>
            <div class="bubble hr">{{ m.text }}</div>
            <span class="msg-time">{{ m.at.slice(11, 16) }}</span>
          </template>
        </div>
        <div v-if="!ticket.messages.length" class="chat-empty">
          <p>通道已开启</p>
          <p class="ce-sub">发第一条消息，和员工确认这件事怎么处理。</p>
        </div>
      </div>

      <!-- 底部输入区 -->
      <div class="composer">
        <template v-if="ticket.status === 'closed'">
          <div class="closed-tip">本单已关闭，通道只读</div>
        </template>
        <template v-else>
          <input
            v-model="draft"
            class="cp-input"
            type="text"
            placeholder="输入消息，仅就本单事由沟通"
            @keyup.enter="send"
          />
          <button class="cp-send" :disabled="!draft.trim()" @click="send">
            <el-icon><Promotion /></el-icon>
          </button>
        </template>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ArrowLeft, Promotion } from '@element-plus/icons-vue'
import { sceneLabel } from '../../mock/salaryAgentTickets.js'
import { allTickets, hrSendChat } from '../../mock/salaryAgentTicketsStore.js'

const router = useRouter()
const route = useRoute()
const ticketId = route.query.ticket

const isSalary = (t) => (t.scene || 'salary') === 'salary'
const ticket = computed(() => allTickets.value.find(t => t.id === ticketId) || null)
const lastMsg = (t) => (t.messages || []).slice(-1)[0] || {}

const draft = ref('')
const scrollEl = ref(null)
async function scrollToBottom () {
  await nextTick()
  if (scrollEl.value) scrollEl.value.scrollTop = scrollEl.value.scrollHeight
}
watch(() => (ticket.value ? ticket.value.messages.length : 0), scrollToBottom)
onMounted(scrollToBottom)

function send () {
  const text = draft.value.trim()
  if (!text || !ticket.value) return
  hrSendChat(ticket.value.id, text)
  draft.value = ''
  scrollToBottom()
}
function goBack () { router.push('/mobile-salary-agent/hr') }
</script>

<style scoped>
.m-page.chat-page { display: flex; flex-direction: column; min-height: 100vh; height: 100vh; background: #f5f5f5; }
.page-header { position: sticky; top: 0; z-index: 10; flex: none; height: 52px; background: #fff; display: flex; align-items: center; padding: 0 12px; gap: 8px; border-bottom: 1px solid #f0e7ea; }
.back-icon { font-size: 20px; color: #595959; flex: none; }
.hdr-mid { flex: 1; min-width: 0; }
.hdr-mid h1 { font-size: 15px; font-weight: 500; color: #262626; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hdr-sub { margin: 2px 0 0; font-size: 11px; color: #8c8c8c; }

.scope-bar { flex: none; display: flex; align-items: center; gap: 8px; padding: 9px 14px; background: #fdf7f9; border-bottom: 1px solid #f5eef1; }
.scope-tag { flex: none; font-size: 11px; color: #a40035; background: #fceff2; border-radius: 8px; padding: 2px 8px; }
.scope-text { font-size: 11px; color: #8c8c8c; }

.chat-scroll { flex: 1; overflow-y: auto; padding: 14px 12px; display: flex; flex-direction: column; gap: 12px; }

.msg-row { display: flex; flex-direction: column; max-width: 82%; }
.msg-row.emp { align-self: flex-start; align-items: flex-start; }
.msg-row.hr { align-self: flex-end; align-items: flex-end; }
.bubble { font-size: 14px; line-height: 1.55; padding: 10px 13px; border-radius: 14px; word-break: break-word; }
.bubble.emp { background: #fff; color: #262626; border-top-left-radius: 4px; }
.bubble.hr { background: #a40035; color: #fff; border-top-right-radius: 4px; }
.msg-time { font-size: 10.5px; color: #bfbfbf; margin-top: 4px; }
.hr-head { display: flex; align-items: center; gap: 6px; margin-bottom: 5px; }
.hr-avatar { width: 18px; height: 18px; border-radius: 50%; background: #a40035; color: #fff; font-size: 10px; display: flex; align-items: center; justify-content: center; }
.hr-name { font-size: 11px; color: #8c8c8c; }

.chat-empty { text-align: center; padding: 40px 20px; }
.chat-empty p { margin: 0; font-size: 13px; color: #8c8c8c; }
.ce-sub { margin-top: 6px !important; font-size: 12px; color: #bfbfbf !important; }

.composer { flex: none; display: flex; align-items: center; gap: 8px; padding: 10px 12px calc(10px + env(safe-area-inset-bottom)); background: #fff; border-top: 1px solid #f0e7ea; }
.cp-input { flex: 1; height: 38px; border: none; outline: none; background: #f5f5f5; border-radius: 19px; padding: 0 14px; font-size: 14px; color: #262626; }
.cp-input::placeholder { color: #bfbfbf; }
.cp-send { flex: none; width: 38px; height: 38px; border-radius: 50%; border: none; background: #a40035; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 16px; }
.cp-send:disabled { opacity: 0.35; }
.closed-tip { flex: 1; text-align: center; font-size: 12px; color: #8c8c8c; padding: 8px 0; }

.empty-wrap { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; }
.empty-wrap p { margin: 0; font-size: 13px; color: #8c8c8c; }
.back-btn { border: 1px solid #d9d9d9; background: #fff; border-radius: 10px; padding: 9px 20px; font-size: 13px; color: #595959; }
</style>
