# AI 产品评测（Evals）：把"好不好用"变成可追踪的分数

- 日期：2026-12-19（第 1 轮）
- 方向：AI 产品
- 关键词：Evals、LLM-as-a-Judge、pass@k / pass^k、离线评测、线上抽样、Groundedness
- 关联工作区：2027 规划「人事服务 Agent」「岗位薪酬模板 AI 化配置」
- 一句话结论：**AI 产品的质量不是"感觉好"，而是一套可重复、可追踪分数的评测集；PM 的核心职责是定义"什么算对"，并用 20–50 个真实失败案例把评测先跑起来。**

## 为什么现在学

2027 规划里，人事线要做「人事服务 Agent」、薪酬线要做「岗位薪酬模板 AI 化配置」。两件事面对同一个问题：**上线前怎么判断它"够好"，上线后怎么知道它"没变差"**。
传统 QA 的"对/错"断言不适配概率型输出，需要新的方法——评测（evals）。

## 1. 先分清三个词

- **Benchmark（基准测试）**：公开题集，测"模型本身"的能力（MMLU、Chatbot Arena 等）。只用来**选型**（挑起步模型），不能回答"我们的产品能不能发"。
- **Eval（评测）**：用**你自己的数据、真实失败模式、成功标准**写的一组可重复测试，返回可追踪的分数——回答"**我们的产品**够不够好、有没有变差"。
- **Guardrail（护栏）**：在生成中 / 输出给用户**之前**实时拦截（格式校验、敏感信息、安全过滤，毫秒级）；Evaluator 是**事后异步**衡量质量、发现回退（秒到分钟级）。两者别混为一谈。

## 2. 一张二维地图：怎么打分 × 在哪跑

| | 离线（Offline）：上线前回归 | 线上（Online）：生产流量抽样 |
|---|---|---|
| **代码判定 Code-based** | 固定评测集上的 schema 校验、必填字段、工具调用是否正确 | 抽样线上 trace 做同样的确定性检查 |
| **模型判定 LLM-as-a-Judge** | 固定集上评 helpfulness、tone、groundedness | 抽样生产 trace 打分，持续监控质量漂移 |
| **人工 Human** | 金标准标注、校准 judge | 疑难 / 高风险样本复核 |

三种评分方式的分工：

- **Code-based**：快、便宜、客观、可复现；但对合法的措辞变化很脆弱。
- **Model-based**：灵活、能评细微质量；但不确定，必须校准。
- **Human**：金标准；但慢、贵，适合校准与小样本复核。

## 3. 给 Agent 加两个必看指标：pass@k vs pass^k

- **pass@k**：k 次尝试里**至少一次**成功——适合"能成一次就行"的场景（如内部工具）。
- **pass^k**：k 次尝试**全部**成功——适合面向客户、要求稳定一致的场景（如人事服务 Agent）。
- 直觉数据：单次成功率 75%，连续 3 次都成功的概率只有约 **42%**（0.75³）。"单次看起来不错"离"稳定可用"差得很远。

## 4. PM 可以直接照做的 5 步（启动清单）

1. **先定义"什么算对"**：写 prompt 之前，和业务方 / 用户把成功标准写成能判定的条目（三问：accuracy 准不准 / consistency 稳不稳 / stakes 错了代价多大）。
2. **从 20–50 个真实失败起步**：来自手工测试、工单、早期反馈的真实案例，比大规模合成题集更有信号；质量 > 数量。
3. **评分方式混合用**：
   - 确定性属性用 code checks（合法 JSON、必填字段、正确 tool call、必需免责声明）；
   - 主观质量用 LLM-as-judge（写 rubric，**要求 judge 先写理由再打分**）；
   - 高风险 / 校准用人工。判分优先用**二值 pass/fail**，少用连续分。
4. **评轨迹，不只看最终答案**：Agent 的正确性分布在多步工具调用里——看工具选得对不对、错误恢复是否合理、中间状态对不对；别用僵化的路径匹配误杀合法解法。
5. **离线回归 + 线上抽样**：每次改模型 / prompt 跑离线集；上线后抽样线上 trace 打分，并把 eval 分数与业务指标（转人工率、一次办结率、留存 / 转化）按同一用户 ID 关联。

## 5. 常见坑（免得踩）

- **评测饱和**：通过率接近满分后失去区分度（Anthropic 举例 SWE-Bench Verified 从约 30% 涨到 80%+ 后接近饱和），该加难例或换题。
- **只测正例**：会造出一边倒的优化；问题集要同时测"该做"和"不该做"。
- **归咎模型前先查评分器**：Anthropic 提到 CORE-Bench 上 Opus 4.5 一度只有 42%，修掉任务配置错误与歧义后升到 **95%**。
- **judge 偏见**：位置、长短、自我偏好等；据 LangChain 综述援引的 2025-12 研究，即使是顶级裁判模型，在困难案例上也有约 25% 无法保持稳定偏好。要测裁判与人工的一致性（IRR，如 Cohen's κ）。
- **开放式输出别用 exact match**。
- 校准经验：用约 20–100 条人工标注校准 judge，并测 judge 与人工的一致率（MT-Bench 经验里强 judge 与人工一致率约 80%；Amplitude 的 evaluator 文档提到约 90% 一致再启用）。

## 6. 落到我们的工作区（2027 规划）

### 人事服务 Agent

- **起步评测集**：HR / 员工最常问的 20–50 个问题 + 真实答错案例（政策标准查询、假勤规则、薪酬项口径）。
- **判定重点**：是否 grounded 在知识库 / 政策原文（引用正确）、是否越权或漏拦敏感操作、多轮是否真正办结（outcome）；面向员工的服务看 **pass^k**。
- **业务关联指标**：转人工率、一次办结率、答错投诉数。

### 岗位薪酬模板 AI 化配置

- **Code checks**：生成模板的 schema 完整、字段校验、与薪酬引擎依赖规则一致、可保存可执行。
- **LLM-judge**：配置解释是否让 HR 看得懂、是否提示了冲突。
- **业务关联**：配置一次通过率、配置耗时、返工率。

### 可直接开始的下一步

给「人事服务 Agent」建一个 **20 条的起步 eval 集**，每条包含：场景 / 用户输入 / 期望行为 / 判定方式（code / judge / human）/ 通过标准。

## 7. 参考来源

- Anthropic Engineering，《Demystifying evals for AI agents》（2026-01-09）— https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents
- Amplitude，《AI evals for product managers: A beginner's guide》— https://amplitude.com/blog/ai-evals-for-product-managers
- EvidentlyAI，《LLM evaluation: a beginner's guide》（2025-06-27 更新）— https://www.evidentlyai.com/llm-guide/llm-evaluation
- LangChain，《How to Evaluate LLMs and Agents: Benchmarks, Evals, and Guardrails》— https://www.langchain.com/resources/how-to-evaluate-llms

## 8. 下一篇预告

方向：**数据分析**。候选选题：指标体系设计（如何从 0 到 1 搭一套能被信任的指标）或 A/B 实验设计，下轮确认。
