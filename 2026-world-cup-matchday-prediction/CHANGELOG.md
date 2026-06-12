# Changelog

## v0.3.0

从“可用版”提升到“可交付版”：

- 重写 `SKILL.md`，把重点从说明文改成执行规则
- 前置 `正式交付门槛` 和 `未完成核验版` 降级规则
- 明确 `今天两场/二场` 的默认解释和最小执行范围
- 新增 `效率规则`，限制无边界搜索和长时间只汇报过程
- 强化 `response-guardrails.md`，加入效率护栏与延迟交付禁令
- 强化 `output-template.md`，加入证据链闭环要求和执行痕迹自检
- 新增 `scripts/validate-output.ps1`，用于本地快速校验输出是否合规
- 同步更新 `README.md` 与 `DELIVERY.md`

## v0.2.0

从“单文件技能说明”升级为“整包约束式技能包”：

- `SKILL.md` 增加必读引用文件顺序
- 新增 `references/golden-example.md` 作为金标准示例
- `source-priority.md` 固化 `FanDuel / DraftKings / bet365` 至少两家规则
- `analysis-framework.md` 固化单一主结论和主次比分写法
- `output-template.md` 固化 `伤停/赔率提示` 字段和禁止尾巴规则
- `README.md / DELIVERY.md / INSTALL.md` 同步到当前库内真实路径和真实定位

## v0.2.1

进一步优化回答效率而不明显牺牲质量：

- 新增 `references/matchday-defaults.md`
- 为常用比赛日补上 `默认前两场`
- 为高频日期补上 `北京时间开球时间`
- `source-priority.md` 增加 `两家赔率即停` 规则
- 新增 `references/regression-checklist.md` 用于迭代后快速验收

## v0.1.0

初版交付，包含：

- 核心 skill：2026 世界杯比赛日批量预测
- 联网增强流程：赛程、伤停、状态、新闻、市场倾向
- 固定分析框架：结果倾向、比分倾向、主要依据、风险提示
- 整日总结字段：最稳场次、爆冷场次、高风险场次
- 未核实对阵处理规则
- README 使用说明

## 当前定位

当前是 `强化中的可用版`，重点在于：

- 比赛日批量预测
- 单场兼容预测
- 联网核对后输出
- 尽量减少短句触发后的执行跑偏
