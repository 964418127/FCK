<!--
  PC 端 · 政策资料仓库（维护原型）
  资料按「组」存在：一个政策主题 = 一个组（如「住宿获豆政策」），组下挂多个多形态内容
  （文件 / 富文本 / 图片 / 表格），每个内容独立版本留痕、独立加工状态。
  组级：新增组 / 编辑组信息（标题与挂载）；内容级：新增内容 / 编辑 / 停用。
  加工状态在内容级（每个内容有自己的索引状态）；组级状态 = 组内最落后的那个（最差状态代表组）。
-->
<template>
  <div class="policy-repo-page">
    <h1>政策资料仓库</h1>
    <p class="page-desc">
      所有场景共用的支撑侧资料维护中心。资料<strong>按组管理</strong>：一个政策主题一个组，
      组下可放多种形态的内容（文件 / 富文本 / 图片 / 表格）。<b>维护有留痕、加工有状态、生效有定义</b> ——
      内容被向量化（已索引）才对 Agent 生效，员工询问照当前生效版本回答。
    </p>

    <div class="stat-strip">
      <span>组 <b>{{ groups.length }}</b></span>
      <span>内容 <b>{{ totalItems }}</b> 条</span>
      <span>待索引 <b class="st-pending">{{ countByState('待索引') }}</b></span>
      <span>索引中 <b class="st-running">{{ countByState('索引中') }}</b></span>
      <span>冲突 <b class="st-conflict">{{ countByState('冲突') }}</b></span>
      <span>已索引 <b class="st-done">{{ countByState('已索引') }}</b></span>
    </div>

    <div class="filter-section">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="搜索">
          <el-input v-model="filterForm.kw" placeholder="组名或内容标题" clearable style="width: 200px;" />
        </el-form-item>
        <el-form-item label="挂载">
          <el-select v-model="filterForm.domain" placeholder="全部" clearable style="width: 130px;">
            <el-option v-for="d in DOMAINS" :key="d" :label="d" :value="d" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="openGroupEdit(null)">+ 新增资料组</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 组卡片列表 -->
    <div class="group-list">
      <div v-for="g in filteredGroups" :key="g.id" class="group-card">
        <div class="group-head">
          <div class="group-title-block">
            <span class="group-title">{{ g.title }}</span>
            <el-tag v-for="a in g.attach" :key="a" size="small" effect="plain" class="attach-tag">{{ a }}</el-tag>
            <el-tag :type="groupStateType(groupState(g))" size="small" class="gstate-tag">{{ groupState(g) }}</el-tag>
          </div>
          <div class="group-actions">
            <el-button size="small" text type="primary" @click="openItemEdit(g, null)">+ 内容</el-button>
            <el-button size="small" text @click="openGroupEdit(g)">组信息</el-button>
          </div>
        </div>

        <el-table
          :data="g.items"
          size="small"
          :show-header="true"
          class="item-table"
          :row-class-name="itemRowClass"
        >
          <el-table-column label="内容" min-width="220" show-overflow-tooltip>
            <template #default="{ row }">
              <span
                class="item-title file-link"
                :class="{ 'is-off': row.enabled === false }"
                @click.stop="previewItem(row)"
                :title="'点击预览 · ' + (row.kind === 'file' || row.kind === 'image' ? liveVersion(row).digest : row.title)"
              >
                {{ row.kind === 'file' || row.kind === 'image' ? liveVersion(row).digest : row.title }}
              </span>
            </template>
          </el-table-column>
          <el-table-column label="形态" width="90" align="center">
            <template #default="{ row }">
              <el-tag size="small" effect="plain" :type="kindTagType(row.kind)">{{ kindLabel(row.kind) }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="加工状态" width="92" align="center">
            <template #default="{ row }">
              <el-tag :type="stateTagType(displayState(row))" size="small" :effect="row.state === '已索引' ? 'plain' : 'light'">
                {{ displayState(row) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="生效版本" width="150">
            <template #default="{ row }">
              <span v-if="row.state === '已索引'" class="ver-cell">{{ liveVersion(row).no }} 生效中</span>
              <span v-else class="ver-cell warn">{{ liveVersion(row).no }} → {{ row.versions[row.versions.length - 1].no }} 待生效</span>
            </template>
          </el-table-column>
          <el-table-column label="最近维护" width="170">
            <template #default="{ row }">
              <div class="maint-cell">
                <span>{{ ownerLabel(row.versions[row.versions.length - 1].by) }}</span>
                <span class="maint-time">{{ row.versions[row.versions.length - 1].at }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="160" align="center" class-name="op-col">
            <template #default="{ row }">
              <div class="op-row">
                <el-button v-if="row.state === '冲突'" size="small" text type="danger" @click.stop="openResolve(row)">解决冲突</el-button>
                <template v-else>
                  <el-button size="small" text type="primary" @click.stop="openItemEdit(g, row)">编辑</el-button>
                  <el-button size="small" text @click.stop="openDetail(row)">留痕</el-button>
                  <el-button v-if="row.enabled !== false" size="small" text type="danger" @click.stop="disableItem(row)">停用</el-button>
                  <el-button v-else size="small" text type="success" @click.stop="restoreItem(row)">恢复</el-button>
                </template>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <!-- 内容编辑抽屉（新增 / 编辑共用） -->
    <el-drawer v-model="itemDrawer" :title="editingItem ? '编辑内容' : '新增内容'" size="44%">
      <el-form label-width="90px" label-position="left">
        <el-form-item label="内容标题">
          <el-input v-model="itemForm.title" placeholder="如：单日标准调整说明" />
        </el-form-item>
        <el-form-item label="形态">
          <el-radio-group v-model="itemForm.kind">
            <el-radio-button value="text">富文本</el-radio-button>
            <el-radio-button value="file">文件</el-radio-button>
            <el-radio-button value="image">图片</el-radio-button>
            <el-radio-button value="table">表格</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="itemForm.kind === 'text'" label="正文">
          <el-input v-model="itemForm.body" type="textarea" :rows="8" placeholder="政策说明正文（敏感段落在保存确认时剔除）" />
        </el-form-item>
        <el-form-item v-else-if="itemForm.kind === 'file'" label="文件">
          <el-input v-model="itemForm.fileName" placeholder="文件名（如：获豆政策_v2.pdf）">
            <template #append>选择文件</template>
          </el-input>
        </el-form-item>
        <el-form-item v-else-if="itemForm.kind === 'image'" label="图片">
          <el-input v-model="itemForm.fileName" placeholder="图片名（如：提成档位表.png）">
            <template #append>选择图片</template>
          </el-input>
        </el-form-item>
        <el-form-item v-else label="表格">
          <el-input v-model="itemForm.body" type="textarea" :rows="5" placeholder="表格内容（行列用制表符分隔）" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="itemForm.note" placeholder="本次改了什么（进入维护留痕）" />
        </el-form-item>
        <el-form-item label="敏感确认">
          <el-checkbox v-model="itemForm.trimChecked">
            已确认无敏感段落（内部名 / 策略模板名 / 他人数据维度不进仓库）
          </el-checkbox>
        </el-form-item>
        <el-form-item v-if="conflictItem" label="">
          <div class="conflict-box">
            <b>与既有内容冲突，不能生效：</b>本组已存在同形态{{ conflictItem.kind === 'file' || conflictItem.kind === 'image' ? '同文件名' : '同标题' }}的内容
            「{{ conflictItem.title }}」（{{ conflictItem.state }}）。
            请改为更新该内容，或更换{{ conflictItem.kind === 'file' || conflictItem.kind === 'image' ? '文件名' : '标题' }}。
          </div>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="saveItem" :disabled="!itemForm.trimChecked || !!conflictItem">保存（产生新版本）</el-button>
          <el-button @click="itemDrawer = false">取消</el-button>
        </el-form-item>
      </el-form>
      <div class="drawer-note">
        保存后：产生新版本 + 留痕，加工状态回落「待索引」，加工完成前员工应答照当前生效版本。
      </div>
    </el-drawer>

    <!-- 组信息抽屉（新增组 / 编辑组共用） -->
    <el-drawer v-model="groupDrawer" :title="editingGroup ? '编辑组信息' : '新增资料组'" size="36%">
      <el-form label-width="90px" label-position="left">
        <el-form-item label="组名">
          <el-input v-model="groupForm.title" placeholder="一个政策主题一组（如：住宿获豆政策）" />
        </el-form-item>
        <el-form-item label="挂载">
          <el-select v-model="groupForm.attach" multiple placeholder="选择显示名薪酬项 / 场景域" style="width: 100%;">
            <el-option v-for="a in ATTACH_OPTIONS" :key="a" :label="a" :value="a" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="saveGroup">{{ editingGroup ? '保存组信息' : '创建组' }}</el-button>
          <el-button @click="groupDrawer = false">取消</el-button>
        </el-form-item>
      </el-form>
      <div class="drawer-note">
        新组创建后往里面加内容；组内内容各自走加工与生效。挂载决定知识面边界——改挂载 = 组内全部内容状态回落重加工。
      </div>
    </el-drawer>

    <!-- 维护留痕抽屉 -->
    <el-drawer v-model="detailDrawer" :title="current ? current.title + ' · 维护留痕' : ''" size="40%">
      <template v-if="current">
        <div class="d-block">
          <div class="d-meta">
            <span class="d-meta-item">形态：<el-tag size="small" effect="plain" :type="kindTagType(current.kind)">{{ kindLabel(current.kind) }}</el-tag></span>
            <span class="d-meta-item">加工状态：<el-tag size="small" :type="stateTagType(displayState(current))">{{ displayState(current) }}</el-tag></span>
            <span class="d-meta-item">生效版本：<b>{{ liveVersion(current).no }}</b></span>
            <span class="d-meta-item" v-if="current.enabled === false"><el-tag size="small" type="info">已停用</el-tag></span>
          </div>
          <div v-if="current.state !== '已索引' && current.enabled !== false" class="d-waiting">
            有未生效的新版本（{{ current.versions[current.versions.length - 1].no }}）—— 加工完成前 Agent 照当前生效版本（{{ liveVersion(current).no }}）回答。
          </div>
        </div>
        <div class="d-block">
          <div class="d-label">生效版本内容（{{ liveVersion(current).kind === 'text' || liveVersion(current).kind === 'table' ? '摘录' : '文件 / 图片名' }}）</div>
          <div class="d-content">{{ liveVersion(current).digest }}</div>
        </div>
        <div class="d-block">
          <div class="d-label">版本时间线（维护留痕 · 只增不改）</div>
          <el-timeline>
            <el-timeline-item
              v-for="v in [...current.versions].reverse()"
              :key="v.no"
              :timestamp="v.at + ' · ' + ownerLabel(v.by)"
              :type="v.no === liveVersion(current).no ? 'primary' : (v.action === '停用' ? 'danger' : undefined)"
              :hollow="v.no !== liveVersion(current).no"
            >
              <div class="tl-head">
                <el-tag size="small" effect="plain">{{ v.action }}</el-tag>
                <b>{{ v.no }}</b>
                <el-tag v-if="v.no === liveVersion(current).no" size="small" type="success" effect="plain">生效版本</el-tag>
                <el-tag v-else-if="current.state === '待索引'" size="small" type="warning" effect="plain">待索引</el-tag>
              </div>
              <div class="tl-note">{{ v.note }}</div>
            </el-timeline-item>
          </el-timeline>
        </div>
      </template>
    </el-drawer>

    <!-- 文件 / 图片预览抽屉 -->
    <el-drawer v-model="previewDrawer" :title="previewing ? previewing.title + ' · 预览' : '预览'" size="38%">
      <template v-if="previewing">
        <div class="d-block">
          <div class="d-meta">
            <span class="d-meta-item">文件名：<b class="file-name">{{ liveVersion(previewing).digest }}</b></span>
            <span class="d-meta-item">形态：<el-tag size="small" effect="plain" :type="kindTagType(previewing.kind)">{{ kindLabel(previewing.kind) }}</el-tag></span>
            <span class="d-meta-item">版本：<b>{{ liveVersion(previewing).no }}</b></span>
          </div>
        </div>
        <div class="preview-box">
          <div v-if="previewing.kind === 'image'" class="preview-image">
            <div class="preview-placeholder img-ph">图片预览区（原型示意）</div>
          </div>
          <div v-else-if="previewing.kind === 'file'" class="preview-file">
            <div class="preview-placeholder file-ph">文件预览区（原型示意）</div>
            <div class="file-meta">共 {{ previewPages(previewing) }} 页 · 上传于 {{ liveVersion(previewing).at }}</div>
          </div>
          <div v-else class="preview-text">
            <div class="d-content">{{ liveVersion(previewing).digest }}</div>
            <div class="file-meta">{{ kindLabel(previewing.kind) }} · 生效版本 {{ liveVersion(previewing).no }} · 更新于 {{ liveVersion(previewing).at }}</div>
          </div>
        </div>
      </template>
    </el-drawer>
    <!-- 冲突详情抽屉：呈现冲突源与冲突片段，更新动作由维护人自行执行 -->
    <el-drawer v-model="resolveDrawer" title="冲突详情" size="52%">
      <template v-if="resolving">
        <div class="conflict-banner">
          <b>冲突：</b>本内容与 <b>{{ resolving.conflictSources.length }}</b> 处既有资料的片段不一致（{{ conflictScopeSummary(resolving) }}）。
          冲突期间本内容视为<strong>未生效</strong> —— Agent 将按其<strong>此前已生效的版本</strong>执行应答。
          请逐个核对片段，<b>更新文件或正文使口径一致，或停用不再适用的一份。</b>
        </div>

        <div v-for="(s, i) in resolving.conflictSources" :key="i" class="conflict-source">
          <div class="pair-title">
            冲突源 {{ i + 1 }} · {{ s.scopeLabel }} · 对方：{{ s.other.title }}（{{ groupNameOf(s.other) }}）
            <el-tag size="small" :type="s.type === 'exact' ? 'danger' : 'warning'" effect="plain">
              {{ s.type === 'exact' ? '口径不一致' : '标题相似待核对' }}
            </el-tag>
          </div>
          <div class="pair-frag">
            <div class="frag-side">
              <div class="frag-head">本份 · {{ resolving.title }}（{{ kindLabel(resolving.kind) }}）</div>
              <div class="frag-body">{{ s.mine || liveVersion(resolving).digest }}</div>
            </div>
            <div class="frag-side">
              <div class="frag-head">对方 · 生效版本 {{ liveVersion(s.other).no }} · {{ ownerLabel(liveVersion(s.other).by) }} · {{ liveVersion(s.other).at }}</div>
              <div class="frag-body">{{ s.theirs || liveVersion(s.other).digest }}</div>
            </div>
          </div>
        </div>

        <div class="resolve-how">
          <div class="d-label">怎么处理（自行操作，系统不代做）</div>
          <table class="how-table">
            <tbody>
              <tr><td>更新这份</td><td>在本组列表对该内容点「编辑」，更新文件或正文 —— 与对方口径一致后该处冲突自动解除</td></tr>
              <tr><td>更新对方</td><td>到对方所在组对冲突源内容做同样处理 —— 多个冲突源逐个核对处理</td></tr>
              <tr><td>不再适用</td><td>对其中一份点「停用」—— 从知识面退出后该处冲突解除（留痕保留）</td></tr>
            </tbody>
          </table>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'

const DOMAINS = ['薪酬', '请假', '调班顶班', '离职', '特殊联系']
const ATTACH_OPTIONS = ['客次提成', '住宿获豆', '班次假', '临时假', '离职结算', ...DOMAINS]
const KINDS = { text: '富文本', file: '文件', image: '图片', table: '表格' }
/** 维护人：按规范显示「姓名 · 工号」 */
const OWNERS = [
  { name: '顾清岚', no: 'HR-01' },
  { name: '苏航', no: 'HR-02' },
  { name: '程雨', no: 'HR-03' }
]
function ownerLabel (by) {
  const o = OWNERS.find(o => o.name === by)
  return o ? o.name + ' · ' + o.no : by
}

/* 组结构：一个政策主题一组，组下多形态内容。原型先行，结构即文档的表达。 */
const groups = ref([
  {
    id: 'PG-001',
    title: '住宿获豆政策',
    attach: ['客次提成', '薪酬'],
    items: [
      {
        id: 'PI-001',
        title: '政策正文',
        kind: 'text',
        enabled: true,
        state: '已索引',
        versions: [
          { no: 'v1', at: '2026-10-08 14:20', by: '顾清岚', action: '新增', note: '首版：住宿获豆计算口径与适用范围', digest: '住宿获豆按当月实际住宿天数 × 单日标准计发；适用全职推拿师与全职客户经理……' },
          { no: 'v2', at: '2026-11-12 09:35', by: '顾清岚', action: '更新', note: '单日标准由 30 调整为 35；补离职折算细则', digest: '住宿获豆按当月实际住宿天数 × 单日标准（35 元）计发；适用全职推拿师与全职客户经理；离职当月按实际在职天数折算……' }
        ]
      },
      {
        id: 'PI-002',
        title: '单日标准调整通知原文',
        kind: 'file',
        enabled: true,
        state: '索引中',
        versions: [
          { no: 'v1', at: '2026-11-12 09:40', by: '顾清岚', action: '新增', note: '上传调整通知 PDF 原件', digest: '获豆标准调整通知_v2.pdf' }
        ]
      }
    ]
  },
  {
    id: 'PG-002',
    title: '客次提成规则',
    attach: ['客次提成', '薪酬'],
    items: [
      {
        id: 'PI-003',
        title: '规则说明正文',
        kind: 'text',
        enabled: true,
        state: '待索引',
        versions: [
          { no: 'v1', at: '2026-09-20 10:00', by: '苏航', action: '新增', note: '首版：客次提成三档比例与门槛', digest: '客次提成按当月客次分三档计提：1–40 次 8 元 / 41–80 次 10 元 / 80 次以上 12 元……' },
          { no: 'v2', at: '2026-12-02 11:05', by: '苏航', action: '更新', note: '第三档门槛 80 调整为 75', digest: '客次提成按当月客次分三档计提：1–40 次 8 元 / 41–75 次 10 元 / 75 次以上 12 元……' }
        ]
      },
      {
        id: 'PI-004',
        title: '提成档位对照表',
        kind: 'table',
        enabled: true,
        state: '已索引',
        versions: [
          { no: 'v1', at: '2026-09-20 10:05', by: '苏航', action: '新增', note: '三档金额与门槛对照表', digest: '档位 | 客次区间 | 单价：一档 | 1–40 | 8 元；二档 | 41–75 | 10 元；三档 | 75+ | 12 元' }
        ]
      },
      {
        id: 'PI-005',
        title: '档位示意图',
        kind: 'image',
        enabled: true,
        state: '已索引',
        versions: [
          { no: 'v1', at: '2026-09-20 10:08', by: '苏航', action: '新增', note: '宣传用档位图（内部培训版已裁剪不入库）', digest: '提成档位表.png' }
        ]
      },
      {
        id: 'PI-009',
        title: '档位示意（新）',
        kind: 'image',
        enabled: true,
        state: '已索引',
        versions: [
          { no: 'v1', at: '2026-12-01 17:20', by: '苏航', action: '新增', note: '另一张档位图，与既有示意图口径不一致（三档门槛画的是旧值），待确认更新', digest: '提成档位表_v3.png' }
        ]
      }
    ]
  },
  {
    id: 'PG-003',
    title: '班次假审核界线',
    attach: ['请假'],
    items: [
      {
        id: 'PI-006',
        title: '审核界线正文',
        kind: 'text',
        enabled: true,
        state: '待索引',
        versions: [
          { no: 'v1', at: '2026-11-25 16:40', by: '程雨', action: '新增', note: '首版：班次假 4 天/月与名额界线', digest: '班次假每月 4 天，当天门店有休假名额且未超月标准可直接提交；无名额或超出标准转归属人事经理审核……' },
          { no: 'v2', at: '2026-12-01 09:15', by: '程雨', action: '更新', note: '补非全不适用说明', digest: '班次假每月 4 天，适用全职岗位；非全推拿师无请假概念……' }
        ]
      },
      {
        id: 'PI-010',
        title: '单日标准调整通知（转发件）',
        kind: 'file',
        enabled: true,
        state: '已索引',
        versions: [
          { no: 'v1', at: '2026-11-20 10:30', by: '程雨', action: '新增', note: '请假域转发了同一份通知——同一份文件不构成冲突，仅是重复挂载', digest: '获豆标准调整通知_v2.pdf' }
        ]
      },
      {
        id: 'PI-011',
        title: '住宿获豆计算说明（旧版留存）',
        kind: 'text',
        enabled: true,
        state: '已索引',
        versions: [
          { no: 'v1', at: '2026-09-01 09:00', by: '程雨', action: '新增', note: '旧版口径说明未及时停用 —— 与住宿获豆组现行政策正文构成口径冲突', digest: '片段：住宿获豆按当月实际住宿天数 × 单日标准（30 元）计发……' }
        ]
      }
    ]
  },
  {
    id: 'PG-004',
    title: '离职当月结算口径',
    attach: ['离职', '薪酬'],
    items: [
      {
        id: 'PI-007',
        title: '结算口径正文',
        kind: 'text',
        enabled: true,
        state: '已索引',
        versions: [
          { no: 'v1', at: '2026-10-30 15:30', by: '顾清岚', action: '新增', note: '首版：离职当月各项折算口径', digest: '离职当月：底薪按实际在职天数折算；住宿获豆按在职天数折算；客次提成按实际客次照常计提……' }
        ]
      },
      {
        id: 'PI-008',
        title: '旧版住宿补贴说明',
        kind: 'file',
        enabled: false,
        state: '已索引',
        versions: [
          { no: 'v1', at: '2026-08-15 09:00', by: '顾清岚', action: '新增', note: '旧政策', digest: '（旧政策）住宿补贴按月固定 200 元发放……' },
          { no: 'v2', at: '2026-10-08 14:25', by: '顾清岚', action: '停用', note: '由「住宿获豆政策」替代，从知识面退出', digest: '（已停用）' }
        ]
      }
    ]
  }
])

const filterForm = reactive({ kw: '', domain: '' })
const itemDrawer = ref(false)
const groupDrawer = ref(false)
const detailDrawer = ref(false)
const current = ref(null)
const editingGroup = ref(null)
const editingItem = ref(null)
/** 编辑内容时所属组（新增内容用） */
const editingGroupRef = ref(null)

const itemForm = reactive({ title: '', kind: 'text', body: '', fileName: '', note: '', trimChecked: false })
/* 初始化即检测一遍既有内容间的冲突（上传时拦了入口，但存量数据 / 相似内容要持续可见） */
refreshConflictStates()
const groupForm = reactive({ title: '', attach: [] })

/* 冲突检查：实时监听表单，同组同形态 + 同标题（文本/表格）或同文件名（文件/图片）即冲突 */
const conflictItem = computed(() => {
  if (!itemDrawer.value || !editingGroupRef.value) return null
  if ((itemForm.kind === 'text' || itemForm.kind === 'table') && !itemForm.title.trim()) return null
  if ((itemForm.kind === 'file' || itemForm.kind === 'image') && !itemForm.fileName.trim()) return null
  return findConflict(editingGroupRef.value, itemForm, editingItem.value)
})

const filteredGroups = computed(() => groups.value
  .map(g => ({
    ...g,
    items: g.items.filter(it => {
      if (filterForm.kw && !g.title.includes(filterForm.kw) && !it.title.includes(filterForm.kw)) return false
      if (filterForm.domain && !g.attach.includes(filterForm.domain)) return false
      return true
    })
  }))
  .filter(g => g.items.length > 0 || (!filterForm.kw && !filterForm.domain))
)

const totalItems = computed(() => groups.value.reduce((n, g) => n + g.items.length, 0))

function allItems () {
  return groups.value.flatMap(g => g.items)
}
function countByState (s) {
  return allItems().filter(r => r.state === s).length
}

/* 冲突检测：
   - 同一份文件（同名同内容）不构成冲突——那是同一份资料；
   - 冲突是「不同文件 / 不同内容」对同一政策点给出不一致口径：同组不同文件为主，跨组为辅；
   - 一份内容可能同时与多处冲突（多个冲突源），每个冲突源带片段对比信息。 */
/** 硬冲突判据：同组 + 同形态 + 不同内容（文件看文件名不同但同属一个政策点的相似名，文本看标题相同） */
function exactConflictBetween (a, b) {
  if (a.enabled === false || b.enabled === false) return false
  if (a.kind !== b.kind) return false
  if (a.id === b.id) return false
  if (a.kind === 'file' || a.kind === 'image') {
    // 文件：同名才是"同一份"（不冲突）；同组内相似文件名（去序号后缀后相同）= 不同文件争同一政策点 = 冲突
    return normalizeFileName(a) === normalizeFileName(b)
  }
  return a.title === b.title
}
function normalizeFileName (it) {
  return liveVersion(it).digest.replace(/[(（]\d+[)）)]|[-_]\d+|副本/g, '').trim()
}
/** 相似冲突：标题互相包含或仅差序号/后缀（原型简化判定） */
function similarConflictBetween (a, b) {
  if (a.enabled === false || b.enabled === false) return false
  if (a.kind !== b.kind) return false
  if (a.id === b.id) return false
  if (exactConflictBetween(a, b)) return false
  const ta = a.title.replace(/[(（].*[)）]|v\d+|\d+\s*版|新|旧|副本|转发/g, '').trim()
  const tb = b.title.replace(/[(（].*[)）]|v\d+|\d+\s*版|新|旧|副本|转发/g, '').trim()
  if (!ta || !tb) return false
  return ta.includes(tb) || tb.includes(ta)
}
/** 收集一份内容的全部冲突源（含片段信息） */
function collectConflictSources (item) {
  const sources = []
  const myGroup = groups.value.find(g => g.items.includes(item))
  const pool = allItems().filter(it => it.id !== item.id && it.enabled !== false)
  const seen = new Set()
  for (const other of pool) {
    let type = null
    if (exactConflictBetween(item, other)) type = 'exact'
    else if (similarConflictBetween(item, other)) type = 'similar'
    if (!type || seen.has(other.id)) continue
    seen.add(other.id)
    const otherGroup = groups.value.find(g => g.items.includes(other))
    const sameGroup = myGroup && otherGroup && myGroup.id === otherGroup.id
    // 片段信息：文件/图片取文件名，文本/表格取正文摘录 —— 冲突的是"口径片段"，不是整份
    sources.push({
      other,
      type,
      scopeLabel: sameGroup ? '组内' : '跨组',
      mine: conflictFragment(item),
      theirs: conflictFragment(other)
    })
  }
  return sources
}
function conflictFragment (it) {
  return (it.kind === 'file' || it.kind === 'image')
    ? '文件：' + liveVersion(it).digest
    : '片段：' + liveVersion(it).digest
}
/** 给全库内容标冲突态：一份内容可有多个冲突源 */
function refreshConflictStates () {
  for (const it of allItems()) {
    it.conflictType = null
    it.conflictSources = []
  }
  for (const it of allItems()) {
    if (it.enabled === false) continue
    const sources = collectConflictSources(it)
    if (sources.length) {
      it.conflictSources = sources
      it.conflictType = sources.some(s => s.type === 'exact') ? 'exact' : 'similar'
    }
  }
  for (const it of allItems()) {
    if (it.conflictType && it.state !== '冲突') it.state = '冲突'
    if (!it.conflictType && it.state === '冲突') it.state = '已索引'
  }
}
function groupNameOf (item) {
  const g = groups.value.find(g => g.items.includes(item))
  return g ? g.title : '——'
}
/** 冲突范围摘要：组内几处 + 跨组几处 */
function conflictScopeSummary (item) {
  const inGroup = item.conflictSources.filter(s => s.scopeLabel === '组内').length
  const cross = item.conflictSources.filter(s => s.scopeLabel === '跨组').length
  const parts = []
  if (inGroup) parts.push('组内 ' + inGroup + ' 处')
  if (cross) parts.push('跨组 ' + cross + ' 处')
  return parts.join('、')
}

/** 内容的展示状态：冲突态覆盖底层加工态 */
function displayState (it) {
  if (it.state === '冲突') return it.conflictType === 'similar' ? '疑似冲突' : '冲突'
  return it.state
}
function stateTagType (s) {
  if (s === '已索引') return 'success'
  if (s === '索引中') return 'warning'
  if (s === '冲突') return 'danger'
  if (s === '疑似冲突') return 'warning'
  return 'danger'
}

/** 组状态 = 组内最落后的内容状态 */
function groupState (g) {
  const rank = { '待索引': 0, '冲突': 0, '索引中': 1, '已索引': 2 }
  let worst = '已索引'
  for (const it of g.items) {
    if (it.enabled === false) continue
    if (rank[it.state] < rank[worst]) worst = it.state
  }
  return worst
}
function groupStateType (s) {
  if (s === '已索引') return 'success'
  if (s === '索引中' || s === '疑似冲突') return 'warning'
  return 'danger'
}
function kindLabel (k) { return KINDS[k] || k }
function kindTagType (k) {
  return k === 'text' ? 'primary' : k === 'table' ? 'success' : k === 'image' ? 'warning' : 'info'
}
function itemRowClass ({ row }) {
  return row.enabled === false ? 'off-row' : ''
}

function liveVersion (row) {
  return [...row.versions].reverse().find(v => v.action !== '停用') || row.versions[0]
}

/* 组：新增 / 编辑 */
function openGroupEdit (g) {
  editingGroup.value = g
  groupForm.title = g ? g.title : ''
  groupForm.attach = g ? [...g.attach] : []
  groupDrawer.value = true
}
function saveGroup () {
  if (!groupForm.title.trim() || !groupForm.attach.length) return
  if (editingGroup.value) {
    const g = editingGroup.value
    const mountChanged = g.title !== groupForm.title || JSON.stringify(g.attach) !== JSON.stringify(groupForm.attach)
    if (mountChanged) {
      g.title = groupForm.title
      g.attach = [...groupForm.attach]
      // 挂载变更 = 内容全部回落重加工（挂载决定知识面边界）
      for (const it of g.items) {
        if (it.enabled === false) continue
        it.state = '待索引'
        pushVersion(it, '更新', '挂载 / 组信息变更，内容回落重加工', liveVersion(it).digest, '组信息')
      }
    } else {
      g.title = groupForm.title
    }
  } else {
    groups.value.unshift({
      id: 'PG-' + String(groups.value.length + 1).padStart(3, '0'),
      title: groupForm.title.trim(),
      attach: [...groupForm.attach],
      items: []
    })
  }
  groupDrawer.value = false
}

/* 内容：新增 / 编辑 / 停用 / 恢复 */
function openItemEdit (g, item) {
  editingGroupRef.value = g
  editingItem.value = item
  const v = item ? liveVersion(item) : null
  itemForm.title = item ? item.title : ''
  itemForm.kind = item ? item.kind : 'text'
  itemForm.body = (item && (item.kind === 'text' || item.kind === 'table')) ? v.digest : ''
  itemForm.fileName = (item && (item.kind === 'file' || item.kind === 'image')) ? v.digest : ''
  itemForm.note = ''
  itemForm.trimChecked = false
  itemDrawer.value = true
}
function saveItem () {
  if (!itemForm.title.trim() || !itemForm.trimChecked) return
  if (conflictItem.value) return
  const digest = (itemForm.kind === 'text' || itemForm.kind === 'table') ? (itemForm.body || itemForm.title) : itemForm.fileName
  if (editingItem.value) {
    const it = editingItem.value
    it.title = itemForm.title.trim()
    it.kind = itemForm.kind
    it.enabled = true
    it.state = '待索引'
    pushVersion(it, '更新', itemForm.note || '内容更新', digest, '维护界面')
  } else {
    editingGroupRef.value.items.push({
      id: 'PI-' + String(allItems().length + 1).padStart(3, '0'),
      title: itemForm.title.trim(),
      kind: itemForm.kind,
      enabled: true,
      state: '待索引',
      versions: [{
        no: 'v1',
        at: '2026-12-02 ' + new Date().toTimeString().slice(0, 5),
        by: '顾清岚',
        action: '新增',
        note: itemForm.note || '新增内容',
        digest
      }]
    })
  }
  itemDrawer.value = false
}
function pushVersion (it, action, note, digest, by) {
  const prevNo = it.versions[it.versions.length - 1].no
  const n = parseInt(prevNo.slice(1)) + 1
  it.versions.push({
    no: 'v' + n,
    at: '2026-12-02 ' + new Date().toTimeString().slice(0, 5),
    by,
    action,
    note,
    digest
  })
}
function disableItem (item) {
  item.enabled = false
  pushVersion(item, '停用', '从知识面退出（挂载不撤、留痕保留）', '（已停用）', '维护界面')
}
function restoreItem (item) {
  item.enabled = true
  item.state = '待索引'
  pushVersion(item, '恢复', '重新启用，进入加工队列', liveVersion(item).digest, '维护界面')
}

/* 留痕抽屉 */
function openDetail (item) {
  current.value = item
  detailDrawer.value = true
}

/* 文件 / 图片预览 */
const previewDrawer = ref(false)
const previewing = ref(null)
function previewItem (item) {
  previewing.value = item
  previewDrawer.value = true
}
function previewPages (item) {
  return Math.max(1, (item.versions.length * 3) % 7 + 1)
}

/* 解决冲突 */
const resolveDrawer = ref(false)
const resolving = ref(null)
function openResolve (item) {
  resolving.value = item
  resolveDrawer.value = true
}

/* 上传冲突检查：同组内同形态 + 同文件名 / 同标题 = 冲突，不能生效 */
function findConflict (group, form, editing) {
  return group.items.find(it =>
    it !== editing &&
    it.enabled !== false &&
    it.kind === form.kind &&
    (
      (form.kind === 'file' || form.kind === 'image')
        ? it.versions[it.versions.length - 1].digest === form.fileName && form.fileName
        : it.title === form.title.trim()
    )
  ) || null
}
</script>

<style scoped>
.policy-repo-page { padding: 24px 28px; }
h1 { font-size: 20px; margin: 0 0 8px; color: #262626; }
.page-desc { font-size: 13px; color: #8c8c8c; line-height: 1.7; margin: 0 0 16px; }
.stat-strip { display: flex; gap: 18px; font-size: 13px; color: #5f5e5a; margin-bottom: 14px; }
.stat-strip b { color: #262626; }
.st-pending { color: #a32d2d; }
.st-running { color: #854f0b; }
.st-conflict { color: #e24b4a; }
.st-done { color: #3b6d11; }
.item-table :deep(.el-tag--danger) { --el-tag-bg-color: #fcebeb; }
.filter-section { margin-bottom: 14px; }
.group-list { display: flex; flex-direction: column; gap: 16px; }
.group-card { background: #fff; border: 1px solid #e5e5e5; border-radius: 10px; padding: 14px 16px; }
.group-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.group-title-block { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.group-title { font-size: 15px; font-weight: 600; color: #262626; }
.gstate-tag { margin-left: 4px; }
.group-actions { display: flex; gap: 4px; }
.item-table { cursor: pointer; }
.item-table :deep(.off-row) { opacity: 0.5; }
.item-title { font-weight: 500; color: #262626; }
.item-title.is-off { text-decoration: line-through; color: #8c8c8c; }
.item-title.file-link { color: #185fa5; cursor: pointer; text-decoration: underline; text-underline-offset: 2px; }
.item-title.file-link:hover { color: #378add; }
.op-row { display: inline-flex; gap: 0; white-space: nowrap; }
.op-row :deep(.el-button + .el-button) { margin-left: 4px; }
.item-table :deep(.op-col .cell) { white-space: nowrap; overflow: visible; }
.conflict-box { width: 100%; padding: 10px 12px; background: #fcebeb; border-left: 3px solid #e24b4a; border-radius: 4px; font-size: 12.5px; color: #791f1f; line-height: 1.7; }
.conflict-banner { padding: 12px 14px; background: #fcebeb; border-left: 3px solid #e24b4a; border-radius: 6px; font-size: 13px; color: #791f1f; line-height: 1.8; margin-bottom: 16px; }
.conflict-source { margin-bottom: 16px; }
.pair-title { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 500; color: #262626; margin-bottom: 8px; }
.pair-frag { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.frag-side { border: 1px solid #e5e5e5; border-radius: 8px; overflow: hidden; }
.frag-head { padding: 6px 10px; background: #f5f5f5; font-size: 11.5px; color: #5f5e5a; border-bottom: 1px solid #ececec; }
.frag-body { padding: 10px 12px; font-size: 12.5px; color: #444; line-height: 1.7; min-height: 40px; background: #fff; }
.resolve-how { margin-top: 16px; }
.how-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
.how-table td { border: 1px solid #ececec; padding: 8px 12px; color: #5f5e5a; line-height: 1.7; }
.how-table td:first-child { width: 110px; font-weight: 500; color: #262626; background: #fafafa; }
.file-name { color: #185fa5; }
.attach-tag { margin-right: 2px; }
.ver-cell { font-size: 12px; color: #3b6d11; }
.ver-cell.warn { color: #a32d2d; }
.maint-cell { font-size: 12px; color: #262626; display: flex; flex-direction: column; }
.maint-time { color: #8c8c8c; font-size: 11px; }
.sort-note { font-size: 12px; color: #8c8c8c; margin: 12px 0 0; }
.drawer-note { margin-top: 16px; padding: 10px 12px; background: #f5f5f5; border-left: 3px solid #a40035; border-radius: 4px; font-size: 12.5px; color: #5f5e5a; line-height: 1.6; }
.d-block { margin-bottom: 20px; }
.d-label { font-size: 13px; font-weight: 600; color: #262626; margin-bottom: 8px; }
.d-meta { display: flex; flex-wrap: wrap; gap: 10px; font-size: 12.5px; color: #5f5e5a; }
.d-meta-item { display: inline-flex; align-items: center; gap: 4px; }
.d-waiting { margin-top: 8px; padding: 8px 12px; background: #fdf3e7; border-left: 3px solid #ef9f27; border-radius: 4px; font-size: 12.5px; color: #633806; line-height: 1.6; }
.d-content { padding: 12px 14px; background: #fafafa; border: 1px solid #ececec; border-radius: 8px; font-size: 12.5px; color: #444; line-height: 1.8; }
.preview-box { margin-top: 4px; }
.preview-placeholder { height: 320px; border: 1px dashed #d3d1c7; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 13px; color: #8c8c8c; background: #fafafa; }
.img-ph { background: #f6f6f2; }
.file-meta { margin-top: 10px; font-size: 12px; color: #8c8c8c; }
.tl-head { display: flex; align-items: center; gap: 8px; font-size: 12.5px; }
.tl-note { font-size: 12px; color: #8c8c8c; margin-top: 4px; line-height: 1.6; }
</style>
