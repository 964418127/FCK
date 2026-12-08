/**
 * 「政策资料仓库」文档模块的章节元数据（单一数据源）。
 *
 * 同时供：文档中心左侧菜单（menu.js）+ 路由（routes.js）+ 索引页章节卡片（PolicyRepoGuide.vue）。
 *
 * 定位：所有场景（人事服务 v1 / v2 的薪酬、请假、调班等各域）共用的支撑侧资料维护中心。
 * 不是薪酬域的子章节 —— 薪酬章只写"薪酬侧挂了哪些资料"，仓库本身的管理制度在这里只写一遍。
 *
 * 字段：id / order / title / nav / subtitle / routeName / path / file
 */
export const policyRepoChapters = [
  {
    id: 'version',
    order: '一',
    title: '版本信息',
    nav: '版本信息',
    subtitle: '文档身份、负责人与适用范围',
    routeName: 'doc-policy-repo-version',
    path: '/docs/policy-repo/version',
    file: 'sections/PR01Version.vue'
  },
  {
    id: 'changelog',
    order: '二',
    title: '变更日志',
    nav: '变更日志',
    subtitle: '首版：维护留痕 + 索引状态 + 生效口径一次定齐',
    routeName: 'doc-policy-repo-changelog',
    path: '/docs/policy-repo/changelog',
    file: 'sections/PR02Changelog.vue'
  },
  {
    id: 'notes',
    order: '三',
    title: '文档说明',
    nav: '文档说明',
    subtitle: '资料组 / 内容 / 版本 / 加工状态 / 生效版本 五组共用名词',
    routeName: 'doc-policy-repo-notes',
    path: '/docs/policy-repo/notes',
    file: 'sections/PR03Notes.vue'
  },
  {
    id: 'background',
    order: '四',
    title: '需求背景',
    nav: '需求背景',
    subtitle: '仓库是 Agent 知识面的直接组成部分，但一直只是文档里的一行概念',
    routeName: 'doc-policy-repo-background',
    path: '/docs/policy-repo/background',
    file: 'sections/PR04Background.vue'
  },
  {
    id: 'scope',
    order: '五',
    title: '需求范围',
    nav: '需求范围',
    subtitle: '一条主线：维护 → 加工 → 生效；两端一库（维护端 / Agent 消费 / 仓库本体）',
    routeName: 'doc-policy-repo-scope',
    path: '/docs/policy-repo/scope',
    file: 'sections/PR05Scope.vue'
  },
  {
    id: 'features',
    order: '六',
    title: '功能详细说明',
    nav: '功能详细说明',
    subtitle: '资料列表 / 资料详情 / 维护动作 / 加工状态 / 生效与滞后口径',
    routeName: 'doc-policy-repo-features',
    path: '/docs/policy-repo/features',
    file: 'sections/PR06Features.vue'
  },
  {
    id: 'appendix',
    order: '七',
    title: '附录',
    nav: '附录',
    subtitle: '与其他文档的引用关系、待业务确认项',
    routeName: 'doc-policy-repo-appendix',
    path: '/docs/policy-repo/appendix',
    file: 'sections/PR07Appendix.vue'
  }
]

/** 6.x 功能章节（ Sixth 章 内的子章节，侧边栏缩进显示） */
export const policyRepoFeatureChapters = [
  {
    id: 'features',
    no: '6.0',
    title: '功能总览',
    nav: '功能总览',
    subtitle: '五个功能块一张图',
    routeName: 'doc-policy-repo-6-0',
    path: '/docs/policy-repo/features',
    file: 'sections/PR06Features.vue'
  },
  {
    id: '6-1',
    no: '6.1',
    title: '资料列表',
    nav: '资料列表',
    subtitle: '条目 / 挂载 / 状态 / 版本四列看全',
    routeName: 'doc-policy-repo-6-1',
    path: '/docs/policy-repo/6-1',
    file: 'sections/PR61List.vue'
  },
  {
    id: '6-2',
    no: '6.2',
    title: '资料详情与维护留痕',
    nav: '详情与留痕',
    subtitle: '版本时间线：谁、何时、什么动作',
    routeName: 'doc-policy-repo-6-2',
    path: '/docs/policy-repo/6-2',
    file: 'sections/PR62Detail.vue'
  },
  {
    id: '6-3',
    no: '6.3',
    title: '加工状态与生效口径',
    nav: '加工与生效',
    subtitle: '被向量化才对 Agent 生效；照询问时的生效版本回答',
    routeName: 'doc-policy-repo-6-3',
    path: '/docs/policy-repo/6-3',
    file: 'sections/PR63Index.vue'
  },
  {
    id: '6-4',
    no: '6.4',
    title: '挂载与分类',
    nav: '挂载与分类',
    subtitle: '按显示名薪酬项与场景域挂载，一类一档',
    routeName: 'doc-policy-repo-6-4',
    path: '/docs/policy-repo/6-4',
    file: 'sections/PR64Attach.vue'
  },
  {
    id: '6-5',
    no: '6.5',
    title: '敏感裁剪',
    nav: '敏感裁剪',
    subtitle: '围墙第二道在维护侧生效：不在场不是藏着',
    routeName: 'doc-policy-repo-6-5',
    path: '/docs/policy-repo/6-5',
    file: 'sections/PR65Trim.vue'
  }
]
