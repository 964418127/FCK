<!--
  移动端 · 人事服务（员工侧 · 对话演示页，薪酬域内含咨询求证）
  单独入口，不嵌业务页。演示完整链路：快捷求证 → 答复（求证链四步卡）→ 不服归因
  → 取证引导三问 → 复核轮次 → Agent 判定成单（额度确认弹层，成立才扣次）。
  员工全程没有「提交工单」按钮：工单是 Agent 判定成立、员工确认的。
  演示固定身份蓝田（客次提成脚本不跨岗位）；「我的工单」页另有身份切换。
  视觉沿用移动端规范：全屏页、白 sticky 页头、#f5f5f5 底、白卡 12px、品牌红 #a40035、自写底部弹层。
-->
<template>
  <div class="m-page chat-page">
    <header class="page-header">
      <el-icon class="back-icon" @click="goBack"><ArrowLeft /></el-icon>
      <h1>人事服务</h1>
    </header>

    <div class="chat-scroll" ref="scrollEl">
      <!-- ============ 欢迎态：是助手发来的第一条消息，不是表单 ============ -->
      <div v-if="!dialog" class="welcome">
        <div class="msg-row agent">
          <div class="agent-head">
            <span class="agent-avatar">事</span>
            <span class="agent-name">人事服务助手</span>
          </div>
          <div class="bubble agent hello-bubble">
            <p class="hello-p">你好，我是人事服务助手。薪酬疑问可以帮你查证，请假、调班顶班、离职这些事也能在这里办。</p>
            <div class="hello-list">
              <div class="hl-row"><b>薪酬</b><span>近 3 个月已发放薪酬、本月算薪前预估</span></div>
              <div class="hl-row"><b>请假</b><span>先看假期余额，标准内直接过，超出转人事</span></div>
              <div class="hl-row"><b>调班顶班 / 离职</b><span>说明情况转人事，接受后开沟通</span></div>
              <div class="hl-row"><b>特殊联系</b><span>前几类不覆盖的事，每月 1 次</span></div>
            </div>
            <p class="hello-note">只查你本人的 · 30 分钟无新消息自动结束 · 本月薪酬工单剩 {{ monthlyLeft }}/2 次</p>
          </div>
        </div>
      </div>

      <!-- ============ 对话态 ============ -->
      <template v-else>
        <!-- 查看历史对话态：只读提示，继续对话入口在底部功能区 -->
        <div v-if="isViewingHistory" class="history-view-tip">
          <span class="hv-icon">历史对话</span>
          这是已结束的咨询，可查看当时的解答。要在此基础上继续，点下方「继续对话」。
        </div>

        <div
          v-for="(m, i) in dialog.messages"
          :key="i"
          class="msg-row"
          :class="m.from"
        >
          <!-- 用户气泡 -->
          <template v-if="m.from === 'user'">
            <div class="bubble user">{{ m.text }}</div>
            <div v-if="m.shots && m.shots.length" class="shots">
              <div v-for="s in m.shots" :key="s" class="shot-tag">
                <span class="shot-icon"></span>{{ s }}
              </div>
            </div>
          </template>

          <!-- 助手气泡 -->
          <template v-else>
            <div class="agent-head">
              <span class="agent-avatar">事</span>
              <span class="agent-name">人事服务助手</span>
            </div>
            <div class="bubble agent">
              <p v-for="(line, li) in splitLines(m.text)" :key="li">{{ line }}</p>

              <!-- 求证链四步卡 -->
              <div v-if="m.card && m.card.type === 'verify'" class="verify-card">
                <div v-for="s in m.card.steps" :key="s.no" class="v-step" :class="{ key: s.no === '04' }">
                  <span class="v-no">{{ s.no }}</span>
                  <div class="v-body">
                    <p class="v-label">{{ s.label }}</p>
                    <p class="v-text">{{ s.text }}</p>
                  </div>
                </div>
              </div>

              <!-- 常乐豆账户级三数卡 -->
              <div v-if="m.card && m.card.type === 'account'" class="account-card">
                <div v-for="r in m.card.rows" :key="r.label" class="ac-row">
                  <span>{{ r.label }}</span>
                  <b>{{ r.value }}</b>
                </div>
              </div>

              <!-- 本月业务累计预估卡 -->
              <div v-if="m.card && m.card.type === 'estimate'" class="estimate-card">
                <div v-for="r in m.card.rows" :key="r.label" class="ac-row">
                  <span>{{ r.label }}</span>
                  <b>{{ r.value }}</b>
                </div>
                <p class="est-note">{{ m.card.note }}</p>
              </div>

              <!-- 假期一览卡：请假分支进入时展示剩余各类假期 -->
              <div v-if="m.card && m.card.type === 'leave'" class="leave-card">
                <p class="lv-head">我的假期</p>
                <div v-for="r in m.card.rows" :key="r.label" class="ac-row">
                  <span>{{ r.label }}</span>
                  <b>{{ r.value }}</b>
                </div>
                <p v-if="m.card.note" class="lv-note">{{ m.card.note }}</p>
              </div>

              <!-- 转人事处理卡：域外事项引导，提交动作走下方选项 -->
              <div v-if="m.card && m.card.type === 'service'" class="service-card">
                <p class="sv-head">转人事处理</p>
                <div v-for="r in m.card.rows" :key="r.label" class="ac-row">
                  <span>{{ r.label }}</span>
                  <b>{{ r.value }}</b>
                </div>
              </div>
            </div>

            <!-- 成单后的工单入口 -->
            <button v-if="m.ticketLink" class="ticket-link" @click="goTickets">
              查看我的工单<el-icon><ArrowRight /></el-icon>
            </button>
          </template>
        </div>

        <!-- 思考中：发出消息后短暂显示，接近真实 Agent 的交互节奏 -->
        <div v-if="isThinking" class="msg-row agent thinking-row">
          <div class="agent-head">
            <span class="agent-avatar">事</span>
            <span class="agent-name">人事服务助手</span>
          </div>
          <div class="bubble agent thinking-bubble">
            <span class="tdot"></span><span class="tdot"></span><span class="tdot"></span>
            <span class="thinking-text">正在查询…</span>
          </div>
        </div>

        <div v-if="dialog.ended && !currentEndInfo.ended" class="re-run">
          <button class="opt-btn ghost" @click="newDialog">换个问题，新建对话</button>
        </div>
      </template>
    </div>

    <!-- 底部输入区：输入框是主体，功能入口收进 + 号弹层（对话产品通行形态） -->
    <div class="composer">
      <!-- 查看历史对话态：只读，不提供输入，改为继续对话 -->
      <button v-if="isViewingHistory" class="composer-continue" @click="doContinue">
        <el-icon><ChatDotRound /></el-icon>继续对话
      </button>
      <template v-else>
        <button class="cp-plus" :class="{ on: showTools }" @click="showTools = !showTools" aria-label="更多功能">
          <el-icon><Plus /></el-icon>
        </button>
        <input
          v-model="draft"
          class="cp-input"
          type="text"
          placeholder="输入你想咨询的问题"
          @click="demoOpen = true"
          @input="demoOpen = false"
          @keyup.enter="onSend"
        />
        <button class="cp-send" :disabled="!draft.trim()" @click="onSend">
          <el-icon><Promotion /></el-icon>
        </button>
      </template>
    </div>

    <!-- 点击输入框弹出的选项浮层：欢迎态给「模拟问题」，对话中给脚本可选回复 -->
    <div v-if="demoOpen && showDemo && !isViewingHistory" class="demo-mask" @click.self="demoOpen = false">
      <div class="demo-sheet">
        <div class="demo-sheet-head">
          <span class="demo-flag">模拟对话</span>
          <span class="demo-tip">{{ currentOptions.length ? '点选即发送' : '点一句直接发起对话' }}</span>
          <span class="demo-close" @click="demoOpen = false">×</span>
        </div>
        <div class="demo-opts">
          <button
            v-for="(o, oi) in (currentOptions.length ? currentOptions : demoQuestions)"
            :key="oi"
            class="demo-opt"
            @click="currentOptions.length ? pickDemo(oi) : pickQuick(oi)"
          >{{ o.label }}</button>
        </div>
      </div>
    </div>

    <!-- + 号展开的功能区（次级入口，不占输入行） -->
    <div v-if="showTools && !isViewingHistory" class="tools-mask" @click.self="showTools = false">
      <div class="tools-sheet">
        <div class="ts-bar"></div>
        <div class="ts-grid">
          <button class="ts-item" @click="toolPick('upload')">
            <span class="ts-ic"><el-icon><Picture /></el-icon></span><span>上传截图</span>
          </button>
          <button class="ts-item" @click="toolPick('history')">
            <span class="ts-ic"><el-icon><Clock /></el-icon></span><span>历史对话</span>
          </button>
          <button class="ts-item" @click="toolPick('tickets')">
            <span class="ts-ic"><el-icon><Tickets /></el-icon></span><span>我的工单</span>
          </button>
          <button class="ts-item" @click="toolPick('new')">
            <span class="ts-ic"><el-icon><Plus /></el-icon></span><span>新建对话</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 模拟上传截图：演示辅具，从预设图里选一张，作为用户消息发出 -->
    <div v-if="showUpload" class="sheet-mask" @click.self="showUpload = false">
      <div class="sheet">
        <div class="sheet-bar"></div>
        <p class="sheet-title">上传截图</p>
        <p class="up-note">演示用：从下方选一张模拟截图，会作为你的消息发出，并随工单提交给人事。</p>
        <div class="up-list">
          <button v-for="f in mockShots" :key="f" class="up-item" @click="doUpload(f)">
            <span class="up-thumb"><el-icon><Picture /></el-icon></span>
            <span class="up-name">{{ f }}</span>
            <el-icon class="up-arrow"><ArrowRight /></el-icon>
          </button>
        </div>
        <p class="up-privacy">请确认截图不含他人姓名、手机号等信息；提交前会有脱敏提醒。</p>
      </div>
    </div>

    <!-- 退出确认：有未结束的对话才弹，三选一；不强迫结束 -->
    <div v-if="showExitConfirm" class="sheet-mask" @click.self="showExitConfirm = false">
      <div class="sheet">
        <div class="sheet-bar"></div>
        <p class="sheet-title">要先结束这次对话吗？</p>
        <p class="exit-note">不结束也可以直接退出——这条对话会留着，下次进来接着聊。结束的话记录会存进「历史对话」，下次进来是全新对话。</p>
        <div class="sheet-act exit-acts">
          <button class="act-btn ghost" @click="showExitConfirm = false">继续对话</button>
          <button class="act-btn ghost" @click="exitKeep">直接退出</button>
        </div>
        <div class="sheet-act exit-acts">
          <button class="act-btn primary" @click="endAndExit">结束并退出</button>
        </div>
      </div>
    </div>

    <!-- 成单确认弹层 -->
    <div v-if="dialogPendingConfirm" class="sheet-mask" @click.self="cancelCreateTicket">
      <div class="sheet">
        <div class="sheet-bar"></div>
        <p class="sheet-title">确认生成薪酬工单？</p>
        <div class="confirm-box">
          <div class="cb-row"><span>争议薪酬项</span><b>{{ dialog.ctx.item || '客次提成' }}</b></div>
          <div class="cb-row"><span>你的主张</span><b>{{ dialog.ctx.expected }} 元</b></div>
          <div class="cb-row"><span>复核情况</span><b class="p1">{{ dialog.ctx.recheckConclusion }} {{ dialog.ctx.deviate }} 元</b></div>
          <div class="cb-row"><span>随单提交</span><b>你的描述与截图 + 复核情况</b></div>
          <div class="cb-row"><span>本月可提交</span><b class="warn">剩 2 次 → 提交后剩 1 次</b></div>
        </div>
        <p class="sheet-note">提交后由人事核实并答复，处理进展可在「我的工单」查看。</p>
        <div class="sheet-act">
          <button class="act-btn ghost" @click="cancelCreateTicket">再想想</button>
          <button class="act-btn primary" @click="confirmCreateTicket">确认提交</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ArrowLeft, ArrowRight, Clock, Tickets, Plus, ChatDotRound, Promotion, Picture } from '@element-plus/icons-vue'
import { dialog, dialogPendingConfirm, currentEndInfo, isViewingHistory, isThinking, pickOption, sendText, uploadShot, confirmCreateTicket, cancelCreateTicket, newDialog, loadSession, continueSession, enterFreshIfFirst, endSession, monthlyLeft } from '../../mock/salaryAgentTicketsStore.js'

const router = useRouter()
const route = useRoute()

// 进入页面：从历史指定会话则加载它；否则首次进入给欢迎态（种子会话只当历史），此后恢复进行中会话
onMounted(() => {
  const sid = route.query.session
  if (sid) loadSession(sid)
  else enterFreshIfFirst()
})

const quickQuestions = [
  { label: '查一下我 11 月上半月的客次提成' },
  { label: '我想请假' },
  { label: '我这周六的班想调一下' },
  { label: '我想离职，怎么办' },
  { label: '我有个别的事想找人事' }
]

const draft = ref('')
const showTools = ref(false)
const demoOpen = ref(false) // 点击输入框弹出「模拟对话」浮层
const showUpload = ref(false) // 模拟上传截图弹层
const mockShots = ['排班表截图.png', '订单明细截图.png', '工资条截图.png']

function fillDraft (text) { draft.value = text }
/**
 * 点浮层里的模拟问题：直接当作用户这句话发出去，走真实对话流程。
 */
function askQuick (text) {
  const t = String(text || '').trim()
  if (!t) return
  sendText(t)
  draft.value = ''
  showTools.value = false
  demoOpen.value = false
}
function pickQuick (i) {
  const q = demoQuestions[i]
  if (q) { demoOpen.value = false; askQuick(q.label) }
}
function onSend () {
  const text = draft.value.trim()
  if (!text) return
  sendText(text)
  draft.value = ''
  showTools.value = false
  demoOpen.value = false
}
function toolPick (kind) {
  showTools.value = false
  demoOpen.value = false
  if (kind === 'upload') { showUpload.value = true; return }
  if (kind === 'history') goHistory()
  else if (kind === 'tickets') goTickets()
  else if (kind === 'new') newDialog()
}
function doUpload (name) { showUpload.value = false; uploadShot(name) }
// 点模拟对话选项：先收起浮层，再推进脚本
function pickDemo (i) { demoOpen.value = false; pickOption(i) }

function splitLines (text) { return String(text || '').split('\n') }

const dialogState = dialog
/** 当前脚本节点的候选回复：挂在最后一条助手消息上，点击输入框时从「模拟对话」浮层里选出 */
const currentOptions = computed(() => {
  const msgs = dialogState.value ? dialogState.value.messages : []
  for (let i = msgs.length - 1; i >= 0; i--) {
    if (msgs[i].from === 'agent' && msgs[i].options && msgs[i].options.length) return msgs[i].options
  }
  return []
})
/** 欢迎态没有脚本选项时，浮层给「模拟问题」，点一句直接发起对话 */
const demoQuestions = quickQuestions
/** 浮层出现条件：欢迎态给模拟问题；对话中给脚本选项（进行中、非思考态） */
const showDemo = computed(() => {
  if (isViewingHistory.value) return false
  if (!dialog.value) return true // 欢迎态
  return !isThinking.value && !dialog.value.ended &&
    !currentEndInfo.value.ended && currentOptions.value.length > 0
})

const scrollEl = ref(null)
async function scrollToBottom () {
  await nextTick()
  if (scrollEl.value) scrollEl.value.scrollTop = scrollEl.value.scrollHeight
}
watch(() => (dialogState.value ? dialogState.value.messages.length : 0), scrollToBottom)
watch(isThinking, v => { if (v) scrollToBottom() })

/** 返回：有未结束的对话先问「是否结束」，没有就直接退出 */
const showExitConfirm = ref(false)
function goBack () {
  const ongoing = !!dialog.value && !dialog.value.ended && !currentEndInfo.value.ended &&
    dialog.value.messages && dialog.value.messages.length
  if (ongoing) { showExitConfirm.value = true; return }
  router.push('/mobile-menu')
}
/** 结束并退出：把当前会话标记为已结束（进历史），并清掉当前会话，下次进来是全新对话 */
function endAndExit () {
  if (dialog.value) endSession(dialog.value.id)
  newDialog()
  showExitConfirm.value = false
  router.push('/mobile-menu')
}
/** 直接退出：不结束对话，保留在原处，下次进来接着聊 */
function exitKeep () {
  showExitConfirm.value = false
  router.push('/mobile-menu')
}
function goTickets () { router.push('/mobile-salary-agent/tickets') }
function goHistory () { router.push('/mobile-salary-agent/history') }
function doContinue () {
  if (!dialog.value) return
  continueSession(dialog.value.id)
}
</script>

<style scoped>
.chat-page { display: flex; flex-direction: column; position: relative; }
.page-header { position: sticky; top: 0; z-index: 10; height: 48px; background: #fff; display: flex; align-items: center; padding: 0 12px; gap: 8px; border-bottom: 1px solid #f0e7ea; }
.page-header h1 { font-size: 16px; font-weight: 500; color: #262626; flex: 1; margin: 0; }
.back-icon { font-size: 20px; color: #595959; }

.hero-keep { margin: 10px 0 0; font-size: 11px; color: #bfbfbf; line-height: 1.6; }
.hero-quota { margin: 6px 0 0; font-size: 11px; color: #8c8c8c; }
.hero-quota b { color: #a40035; }

/* 查看历史对话态提示 */
.history-view-tip { display: flex; align-items: flex-start; gap: 8px; background: #f5f5f5; color: #8c8c8c; font-size: 12px; line-height: 1.6; border-radius: 10px; padding: 10px 12px; margin-bottom: 12px; }
.hv-icon { flex: none; font-size: 11px; color: #5f5e5a; background: #e8e6e0; border-radius: 6px; padding: 1px 6px; }

.chat-scroll { flex: 1; padding: 14px 12px 12px; overflow-y: auto; }

/* 欢迎态：助手的第一条消息（紧凑排版） */
.welcome { display: flex; flex-direction: column; }
.hello-bubble { padding: 12px 14px; }
.hello-p { margin: 0 0 10px; line-height: 1.6; }
.hello-list { display: flex; flex-direction: column; gap: 6px; padding: 8px 10px; background: #fafafa; border-radius: 8px; }
.hl-row { display: flex; align-items: baseline; gap: 8px; font-size: 12px; line-height: 1.5; color: #595959; }
.hl-row b { flex: none; color: #a40035; font-weight: 500; }
.hl-row span { flex: 1; }
.hello-note { margin: 8px 0 0; font-size: 11px; color: #bfbfbf; line-height: 1.5; }

/* 消息流 */
.msg-row { display: flex; flex-direction: column; margin-bottom: 14px; }
.msg-row.user { align-items: flex-end; }
.msg-row.agent { align-items: flex-start; }
.agent-head { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; }
.agent-avatar { width: 22px; height: 22px; border-radius: 50%; background: linear-gradient(135deg, #c31450, #a40035); color: #fff; font-size: 11px; display: flex; align-items: center; justify-content: center; }
.agent-name { font-size: 11px; color: #8c8c8c; }
.bubble { max-width: 86%; font-size: 13px; line-height: 1.7; border-radius: 12px; padding: 10px 12px; }
.bubble.user { background: linear-gradient(135deg, #c31450, #a40035); color: #fff; border-bottom-right-radius: 4px; }
.bubble.user p { margin: 0; }
.bubble.agent { background: #fff; color: #434343; border-bottom-left-radius: 4px; }
.bubble.agent p { margin: 0; }
.bubble.agent p + p { margin-top: 6px; }

/* 截图条目 */
.shots { display: flex; flex-direction: column; gap: 6px; align-items: flex-end; margin-top: 8px; }
.shot-tag { display: flex; align-items: center; gap: 6px; background: #fff; border: 1px dashed #d9b3bd; border-radius: 8px; padding: 6px 10px; font-size: 12px; color: #595959; }
.shot-icon { width: 14px; height: 14px; border-radius: 3px; background: #f0d5dc; }

/* 求证链四步卡 */
.verify-card { margin-top: 10px; border-top: 1px solid #f5f5f5; padding-top: 10px; display: flex; flex-direction: column; gap: 10px; }
.v-step { display: flex; gap: 10px; }
.v-no { flex: none; width: 26px; height: 26px; border-radius: 50%; background: #f5f5f5; color: #8c8c8c; font-size: 11px; display: flex; align-items: center; justify-content: center; }
.v-step.key .v-no { background: #a40035; color: #fff; }
.v-body { flex: 1; }
.v-label { margin: 2px 0 2px; font-size: 12px; color: #8c8c8c; }
.v-text { margin: 0; font-size: 13px; color: #262626; line-height: 1.6; }
.v-step.key .v-text { color: #a40035; font-weight: 500; }

/* 常乐豆账户级卡 */
.account-card { margin-top: 10px; border-top: 1px solid #f5f5f5; padding-top: 10px; }
.ac-row { display: flex; justify-content: space-between; font-size: 13px; color: #595959; padding: 7px 0; }
.ac-row b { color: #262626; font-weight: 500; }
.ac-row + .ac-row { border-top: 1px solid #f5f5f5; }

/* 预估卡 */
.estimate-card { margin-top: 10px; border-top: 1px solid #f5f5f5; padding-top: 10px; }
.est-note { margin: 8px 0 0; font-size: 11px; color: #854f0b; background: #faeeda; border-radius: 8px; padding: 6px 10px; }
/* 转人事处理卡：与账户级三数卡同构，头部标明动作性质 */
.service-card { margin-top: 10px; border: 1px solid #f0d5dc; border-radius: 10px; padding: 10px 12px; background: #fdf7f9; }
.sv-head { margin: 0 0 6px; font-size: 12px; font-weight: 600; color: #a40035; }
.leave-card { margin-top: 10px; border-top: 1px solid #f5f5f5; padding-top: 10px; }
.lv-head { margin: 0 0 8px; font-size: 12px; font-weight: 600; color: #0c447c; }
.lv-note { margin: 8px 0 0; font-size: 11px; color: #854f0b; background: #faeeda; border-radius: 8px; padding: 6px 10px; line-height: 1.5; }

/* 思考中气泡 */
.thinking-bubble { display: flex; align-items: center; gap: 4px; }
.tdot { width: 6px; height: 6px; border-radius: 50%; background: #c31450; animation: tdot-bounce 1.2s infinite ease-in-out; }
.tdot:nth-child(2) { animation-delay: 0.15s; }
.tdot:nth-child(3) { animation-delay: 0.3s; }
.thinking-text { margin-left: 4px; font-size: 12px; color: #a40035; }
@keyframes tdot-bounce { 0%, 60%, 100% { transform: translateY(0); opacity: 0.4; } 30% { transform: translateY(-4px); opacity: 1; } }

/* 可选回复 */
.opt-btn { text-align: left; background: #fff; border: 1px solid #f0d5dc; color: #a40035; font-size: 13px; padding: 10px 14px; border-radius: 12px; }
.opt-btn.ghost { color: #8c8c8c; border-color: #e8e8e8; text-align: center; }
.re-run { display: flex; justify-content: center; margin-top: 6px; }
.re-run .opt-btn { min-width: 180px; }

/* 模拟对话浮层：点击输入框弹出，贴在输入行上方；输入框浮在遮罩之上，仍可输入 */
.composer { position: relative; z-index: 150; }
.demo-mask { position: absolute; inset: 0; z-index: 140; background: rgba(0, 0, 0, 0.28); display: flex; align-items: flex-end; }
.demo-sheet { width: 100%; margin-bottom: 54px; background: #fafafa; border: 1px dashed #cfcfcf; border-radius: 14px; padding: 12px 12px 14px; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12); }
.demo-sheet-head { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
.demo-flag { flex: none; font-size: 11px; color: #8c8c8c; background: #efefef; border: 1px solid #e0e0e0; border-radius: 5px; padding: 2px 7px; }
.demo-tip { flex: 1; font-size: 11px; color: #bfbfbf; line-height: 1.4; }
.demo-close { flex: none; width: 22px; height: 22px; line-height: 20px; text-align: center; font-size: 18px; color: #8c8c8c; }
.demo-opts { display: flex; flex-direction: column; gap: 8px; }
.demo-opt { text-align: left; background: #fff; border: 1px dashed #d9b3bd; color: #a40035; font-size: 13px; padding: 11px 14px; border-radius: 10px; }

.ticket-link { display: flex; align-items: center; gap: 4px; margin-top: 10px; background: #fceff2; border: none; color: #a40035; font-size: 13px; padding: 10px 14px; border-radius: 12px; }

/* 底部输入区：输入框是主体，功能入口收进 + 号 */
.composer { flex: none; display: flex; align-items: center; gap: 8px; background: #fff; border-top: 1px solid #f0f0f0; padding: 8px 12px; }
.cp-plus { flex: none; width: 36px; height: 36px; border-radius: 50%; border: 1px solid #e8e8e8; background: #fff; color: #a40035; display: flex; align-items: center; justify-content: center; font-size: 20px; }
.cp-plus.on { background: #fceff2; border-color: #f0d5dc; transform: rotate(45deg); }
.cp-input { flex: 1; min-width: 0; height: 38px; border: 1px solid #eee; background: #f7f7f7; border-radius: 19px; padding: 0 14px; font-size: 13px; color: #262626; outline: none; }
.cp-input:focus { border-color: #e0b3c0; background: #fff; }
.cp-input::placeholder { color: #bfbfbf; }
.cp-send { flex: none; width: 36px; height: 36px; border-radius: 50%; border: none; background: linear-gradient(135deg, #c31450, #a40035); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 16px; }
.cp-send:disabled { background: #f0f0f0; color: #bfbfbf; }
.composer-continue { flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px; height: 38px; background: linear-gradient(135deg, #c31450, #a40035); color: #fff; border: none; border-radius: 19px; font-size: 13px; }

/* + 号功能区弹层 */
.tools-mask { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.35); z-index: 150; display: flex; align-items: flex-end; }
.tools-sheet { width: 100%; background: #fff; border-radius: 16px 16px 0 0; padding: 8px 16px 24px; }
.ts-bar { width: 36px; height: 4px; border-radius: 2px; background: #e8e8e8; margin: 0 auto 16px; }
.ts-grid { display: flex; }
.ts-item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; background: none; border: none; color: #595959; font-size: 12px; padding: 6px 0; }
.ts-ic { width: 46px; height: 46px; border-radius: 14px; background: #fceff2; color: #a40035; display: flex; align-items: center; justify-content: center; font-size: 22px; }

/* 模拟上传截图弹层 */
.up-note { font-size: 12px; color: #8c8c8c; line-height: 1.6; margin: 0 0 12px; }
.up-list { display: flex; flex-direction: column; gap: 8px; }
.up-item { display: flex; align-items: center; gap: 12px; width: 100%; background: #fff; border: 1px solid #eee; border-radius: 10px; padding: 10px 12px; text-align: left; }
.up-thumb { flex: none; width: 34px; height: 34px; border-radius: 8px; background: #fceff2; color: #a40035; display: flex; align-items: center; justify-content: center; font-size: 18px; }
.up-name { flex: 1; font-size: 13px; color: #434343; }
.up-arrow { font-size: 14px; color: #bfbfbf; }
.up-privacy { font-size: 11px; color: #bfbfbf; line-height: 1.6; margin: 12px 0 0; }

/* 自写底部弹层 */
.sheet-mask { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.45); display: flex; align-items: flex-end; z-index: 200; }
.sheet { width: 100%; max-height: 86vh; overflow-y: auto; background: #fff; border-radius: 16px 16px 0 0; padding: 14px 16px 20px; }
.sheet-bar { width: 36px; height: 4px; border-radius: 2px; background: #e8e8e8; margin: 0 auto 12px; }
.sheet-title { font-size: 16px; font-weight: 500; color: #262626; margin: 0 0 12px; }
.confirm-box { background: #fafafa; border-radius: 10px; padding: 4px 12px; }
.cb-row { display: flex; justify-content: space-between; gap: 12px; font-size: 13px; padding: 9px 0; }
.cb-row + .cb-row { border-top: 1px solid #f0f0f0; }
.cb-row span { color: #8c8c8c; flex: none; }
.cb-row b { color: #262626; font-weight: 500; text-align: right; }
.cb-row b.p1 { color: #a40035; }
.cb-row b.warn { color: #ba7517; }
.sheet-note { font-size: 12px; color: #8c8c8c; line-height: 1.6; margin: 10px 0 14px; }
.exit-note { font-size: 13px; color: #595959; line-height: 1.7; margin: 10px 0 16px; }
.sheet-act.exit-acts { margin-top: 8px; }
.sheet-act { display: flex; gap: 10px; }
.sheet-act .act-btn { flex: 1; }
.act-btn { border-radius: 10px; padding: 12px 0; font-size: 14px; }
.act-btn.primary { background: linear-gradient(135deg, #c31450, #a40035); color: #fff; border: none; }
.act-btn.ghost { background: #fff; border: 1px solid #d9d9d9; color: #595959; }
</style>
