# 2026 World Cup Matchday Prediction Skill

这个技能包用于 `2026 世界杯比赛预测`，重点场景是 `比赛日批量预测`，也兼容 `单场预测`。

## 当前定位

这个包现在解决 4 类问题：

- 用户一句话就想直接预测，不想反复说明赛事
- 预测前需要先看最新伤停和赔率
- 想固定输出结构，不要自由散答
- 想尽量复用本地赛程基线，减少重复查赛程
- 想控制输出效率，不要长时间只给过程、不出结果

## 推荐触发

下面这些说法都应该命中：

- `帮我预测今天世界杯的比赛`
- `预测下今天世界杯二场比赛`
- `查下最新伤停和赔率，再预测今天两场`
- `帮我看 6 月 13 日世界杯比赛`

如果当前线程没有其他赛事指向，下面这些短句也默认按世界杯处理：

- `预测今天比赛`
- `预测今天两场`
- `预测下今天二场比赛`

## 技能包结构

- [SKILL.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\SKILL.md)
入口规则、触发条件、默认流程。

- [references/schedule-baseline.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\schedule-baseline.md)
本地赛程基线，优先用于锁定当天对阵。

- [references/matchday-defaults.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\matchday-defaults.md)
默认前两场和北京时间开球时间，用于进一步减少当天重复确认。

- [references/tournament-basics.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\tournament-basics.md)
赛事静态底座，减少重复查赛制和分组。

- [references/team-baseline.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\team-baseline.md)
球队静态实力底座。

- [references/source-priority.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\source-priority.md)
信息源优先级，尤其是赔率源硬规则。

- [references/analysis-framework.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\analysis-framework.md)
分析框架和结果表达规则。

- [references/output-template.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\output-template.md)
固定输出模板和写法要求。

- [references/response-guardrails.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\response-guardrails.md)
最终答案的禁止事项和默认风格。

- [references/golden-example.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\golden-example.md)
金标准示例，用来约束最终答案长什么样。

- [references/regression-checklist.md](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\references\regression-checklist.md)
回归验收项，用于每次迭代后快速判断是 skill 问题还是宿主问题。

## 当前硬规则

- 命中 skill 后，默认直接给预测结果，不先解释过程。
- 用户说 `今天两场/二场`，默认取当天前两场。
- 默认前两场和北京时间开球时间优先从 `matchday-defaults.md` 读取。
- 赔率默认优先看 `FanDuel / DraftKings / bet365`。
- 至少两家有效，才可写成正式赔率依据。
- 两家够了就停，不为形式感继续查第三家。
- `结果倾向` 只给一个主结论。
- `比分倾向` 先给主比分，第二个必须写成 `次选比分`。
- 不要写“市场普遍看好”但不给来源名。
- 不要在结尾自动追加“还可以继续细化”的尾巴。
- 缺 `赛程 / 伤停 / 赔率` 任一动态核验项时，必须降级成 `未完成核验版`。
- 最终答案里出现的具体赔率、伤停、来源，必须能回溯到本轮已实际打开并核过的页面。
- 不能为了等完美信息无限拖延交付；正式条件不够时，尽快诚实降级。

## 自测工具

- [scripts/validate-output.ps1](C:\Users\WIT_User\.codex\skills\2026-world-cup-matchday-prediction\scripts\validate-output.ps1)

用途：

- 检查是否缺少核心字段
- 检查是否泄露执行痕迹
- 检查正式版是否满足两家赔率源或显式降级
- 检查降级版是否有明确降级措辞

## 当前不处理

- 纯历史回顾
- 非世界杯赛事预测
- 只查赛程不做预测
- 冠军走势、黑马榜这类长线专题
