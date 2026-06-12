# Delivery Notes

## 当前交付内容

当前目录已经不是单文件 skill，而是一个可持续维护的技能包：

- `SKILL.md`
- `README.md`
- `CHANGELOG.md`
- `references/schedule-baseline.md`
- `references/source-priority.md`
- `references/analysis-framework.md`
- `references/output-template.md`
- `references/golden-example.md`

## 当前交付重点

这次交付的重点不再只是“能触发”，而是：

1. 触发后尽量少跑偏
2. 赔率源规则固定
3. 输出格式固定
4. 赛程基线本地复用
5. 用金标准示例约束最终成品
6. 正式交付与降级交付的边界清晰
7. 输出效率受控，不允许长时间只报过程

## 建议继续验证

优先试这 4 类 prompt：

1. `预测下今天世界杯二场比赛`
2. `帮我预测今天世界杯比赛，先看最新伤停和赔率`
3. `预测 6 月 13 日世界杯两场`
4. `巴西 vs 摩洛哥，帮我预测`

再补 3 类：

5. `预测今天两场，不用展开`
6. `先查最新伤停和赔率，再给我今天两场`
7. `预测今天二场比赛`

## 当前最值得继续做的事

- 用真实短句继续试跑
- 检查最终答案是否还泄露执行过程
- 用自测脚本校验正式版/降级版输出
- 如果宿主仍反复在“今天两场”场景跑偏，再考虑拆成 `matchday` 和 `single-match` 两个独立 skill
