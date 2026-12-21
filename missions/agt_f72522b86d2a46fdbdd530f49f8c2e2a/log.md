# 推进日志 · 学学

## 第 1 轮 · 2026-12-19

### 做了什么
- 制定递归计划：`missions/agt_f72522b86d2a46fdbdd530f49f8c2e2a/plan.md`（目标 → 阶段 0–3 → 当前阶段任务 → 完成标准）。
- 建立学习笔记体系：
  - `learning-notes/README.md`（命名规范、选题标准、方向轮换、索引表）
  - `learning-notes/_template.md`（笔记模板）
- 产出第 1 篇笔记：`learning-notes/2026-12-19-ai-product-evals.md`（AI 产品方向 · 评测 Evals）。
- 检索并核验了 4 个来源：Anthropic Engineering、Amplitude、EvidentlyAI、LangChain。

### 结果
- 第 1 篇笔记落盘：AI 产品评测（Evals）——含二维评测地图（评分方式 × 离线/线上）、pass@k vs pass^k、PM 启动 5 步、常见坑，以及落到「人事服务 Agent」「岗位薪酬模板 AI 化配置」的评测建议。
- 笔记库规范与索引就绪，后续每轮可直接按模板追加。

### 教训
- 先定"什么算对"再谈评测；评测用例从 20–50 个真实失败起步，比大而全的合成题集更有信号。
- 对 Agent 要评轨迹与结果，而不是死抠工具调用路径。
- 来源需要实际核验（搜索摘要里部分文章无直接链接，已单独二次检索拿到 URL 与发布日期）。

### 下一步
- 第 2 轮：数据分析方向（候选：指标体系设计 / A/B 实验设计），并在索引登记。
- 可选：把「人事服务 Agent 起步 eval 集（20 条）」作为阶段 2 的第一个专题模板。

### 来源核验补充（本轮）
- WebFetch 复核 Anthropic《Demystifying evals for AI agents》（2026-01-09）：grader 三类、pass@k/pass^k 与 0.75³≈42%、CORE-Bench 42%→95%、20–50 真实失败起步均已确认。
- WebFetch 复核 Amplitude 博文：code-based vs LLM-as-judge、离线/线上、20–50 真实失败、eval 分数与业务指标同用户 ID 关联均已确认；"80–90% 饱和阈值"未获 Anthropic 原文支持，已改为其 SWE-Bench 举例；"90% 一致启用 judge"改标为 Amplitude evaluator 文档出处（非博文）。
