---
name: 2026-world-cup-matchday-prediction
description: Use when the user asks for 2026 World Cup match predictions, today's or tomorrow's matches, a specific matchday, multiple fixtures, scorelines, safest match, upset pick, or asks to check latest injuries and odds before predicting; also use when a short request like "预测今天两场" appears in a World Cup context or no other competition is specified.
---

# 2026 世界杯比赛日预测

这个 skill 用于 `2026 FIFA 世界杯` 的比赛预测，目标是稳定产出 `结果倾向 + 比分倾向 + 主要依据 + 伤停/赔率提示 + 风险提示`，而不是泛泛聊球。

## 必读文件

命中本 skill 后，按这个顺序完整读取：

1. [references/tournament-basics.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\tournament-basics.md)
2. [references/schedule-baseline.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\schedule-baseline.md)
3. [references/matchday-defaults.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\matchday-defaults.md)
4. [references/team-baseline.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\team-baseline.md)
5. [references/source-priority.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\source-priority.md)
6. [references/analysis-framework.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\analysis-framework.md)
7. [references/output-template.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\output-template.md)
8. [references/response-guardrails.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\response-guardrails.md)
9. [references/golden-example.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\golden-example.md)
10. [references/regression-checklist.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\regression-checklist.md)

这些文件不是补充阅读，而是执行规则的一部分。

## 何时使用

直接使用本 skill 的场景：

- 用户要预测某个世界杯比赛日
- 用户要预测单场或多场世界杯比赛
- 用户要求先查最新伤停、赔率、赛前消息再预测
- 用户要“最稳场次”“爆冷场次”“高风险场次”
- 当前上下文已明确是世界杯或足球，用户只说“帮我预测比赛”
- 当前没有其他赛事信号，用户只说“预测今天比赛”“预测今天两场”“预测下今天二场比赛”

不用于：

- 历史回顾
- 纯赛程整理
- 非世界杯赛事分析
- 只聊冠军走势或长期夺冠赔率

## 核心原则

1. 涉及 `今天`、`明天`、`最新`、`当前` 时，必须联网确认。
2. 静态信息优先复用本 skill，本地能解决的不重复全网重查。
3. 只要最终答案写了具体赔率、具体伤停、具体来源、或“官方确认”，就必须来自本轮已实际打开并核过的页面。
4. 未完成 `赛程 + 伤停 + 赔率` 三类动态核验闭环时，不得冒充正式成品。
5. 命中本 skill 后，最终给用户的首屏内容直接进入预测结果，不先解释执行过程。
6. 预测不是赛果播报，不把倾向写成既成事实。

## 默认解释规则

- 用户说 `今天`：按用户当前时区解释。
- 如果比赛在用户本地时区跨到次日凌晨或上午，开头一次性写清绝对日期。
- 用户说 `今天两场` / `今天二场`：默认取当天前两场，除非用户明确指定。
- 当天前两场和北京时间开球时间，优先读 [references/matchday-defaults.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\matchday-defaults.md)。
- 如果当前线程没有其他赛事信号，不反问“哪个联赛”，直接按世界杯比赛日处理。

## 最小执行流程

### 1. 先锁定任务

判断是：

- 单场预测
- 某比赛日的多场预测
- 用户自给多场对阵统一分析

### 2. 先用本地静态底座

优先从本 skill 复用：

- 赛事赛制
- 分组
- 东道主信息
- 球队静态档位
- 赛程基线

如果 [references/schedule-baseline.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\schedule-baseline.md) 已覆盖该日期，默认只局部确认当天赛程是否变动，不重扫整届赛程。

### 3. 只补查高变化信息

本轮默认只补查：

- 当天实际赛程是否有调整
- 最新伤停、停赛、出场存疑
- 最新赔率或市场倾向
- 赛前发布会、临场消息、首发风向

赔率源默认优先顺序：

1. `FanDuel`
2. `DraftKings`
3. `bet365`

只要拿到其中两家有效赔率，就默认停止继续扩查；不足两家时必须降级表述。

### 4. 再做判断

每场至少产出：

- `结果倾向`
- `比分倾向`
- `主要依据`
- `伤停/赔率提示`
- `风险提示`

## 正式交付门槛

只有同时满足下面条件，才允许输出正式预测模板：

- 已确认本轮具体比赛、阶段、开球时间
- 已确认这些比赛与用户时区下的“今天 / 明天 / 某日期”口径一致
- 已核到最新伤停 / 停赛 / 出场存疑，或明确写出“暂未查到可靠新增信息”
- 已核到至少两家指定赔率源，或明确降级写成“赔率源不足，仅作弱参考”
- 最终答案中的每个具体来源点，都能回溯到本轮已实际打开并核过的页面

只要缺一项，就不是正式成品。

## 未完成时的降级规则

如果本轮没有完成动态核验闭环，必须降级成 `未完成核验版`：

- 开头直接说这不是完整预测，只是临时判断
- 明确列出还缺 `赛程 / 伤停 / 赔率 / 官方页面核验` 中的哪几类
- 不写“最稳场次”“市场一致看好”“官方确认”“赔率支持明显”这类完整交付措辞
- 只能写 `临时倾向`、`弱参考`、`暂定比分`

## 输出前强制自检

输出正式成品前，逐项确认：

- [ ] 本轮比赛、比赛阶段、开球时间已核对
- [ ] 用户时区口径已核对
- [ ] 伤停已核到，或已准备明确降级说明
- [ ] 若写赔率或市场倾向，已核到至少两家指定赔率源
- [ ] 我准备写进答案的具体来源、赔率数字、伤停结论都来自本轮已实际打开并核过的页面
- [ ] 最终答案没有执行痕迹、工具痕迹、搜索过程或操作日志

只要有一项不能打勾，就不要输出正式模板。

## 效率规则

这个 skill 必须强制提速：

1. 不为“今天两场”重查整届赛程，只查当天前两场。
2. 先锁定比赛，再查伤停和赔率，不要无边界扩散搜索。
3. 如果基线赛程已覆盖目标日期，赛程联网核对最多只做局部确认。
4. 默认不向用户展示分析过程、搜集过程、读取过程。
5. 一旦信息足够，下一个可见回复直接给结果，不要长时间只汇报“我在看”。
6. 若必须继续工作，中间更新只允许 1 到 2 句，不做长铺垫。
7. 若赔率第二来源迟迟拿不到，尽快降级为 `赔率源不足，仅作弱参考`，不要无限拖延。

## 常见失败与修正

| 失败做法 | 正确做法 |
|---|---|
| 读完 skill 后先给用户讲流程 | 直接进入预测结果 |
| 只看一条搜索结果就写“官方确认” | 必须打开页面核对具体内容 |
| 只拿到一家赔率就写“市场一致看好” | 明确降级为“赔率源不足，仅作弱参考” |
| 没核完三类动态信息就按正式模板输出 | 改用“未完成核验版” |
| 为了显得谨慎一直不出结果 | 信息够就直接交付，不够就快速降级交付 |
| 把工具动作、检索过程写给用户 | 最终答案只保留结论和必要来源 |

## 参考文件职责

- [references/source-priority.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\source-priority.md)：规定赔率和伤停来源优先级
- [references/analysis-framework.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\analysis-framework.md)：规定判断框架
- [references/output-template.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\output-template.md)：规定正式模板和未完成模板
- [references/response-guardrails.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\response-guardrails.md)：规定禁止事项和交付护栏
- [references/matchday-defaults.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\matchday-defaults.md)：规定默认前两场和北京时间
- [references/regression-checklist.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\regression-checklist.md)：用于回归验收
