# 武器动作维护

从 [weapon-motions.js](../weapon-motions.js) 进入。入口保留旧版导出名，子模块按原来的求值顺序导入。各武器的动作、说明、图标和声音通过相同的 `clip` 关联。在对应文件中搜索片段名或 `// ──` 可跳至具体段落。

| 内容 | 维护位置 | 关键绑定 |
| --- | --- | --- |
| 发力、接触与命中绘制 | [choreography.js](choreography.js)、[effects.js](effects.js) | Ut 计算节拍，Us 附加特效，Va 分派单次接触 |
| 弹道和受击预览 | [projectile.js](projectile.js)、[showcase.js](showcase.js) | Qt 生成弹道，Ot 生成落点，Tt 排列受击目标 |
| 伤害、声音与反馈 | [combo.js](combo.js)、[audio.js](audio.js)、[impact.js](impact.js) | Ho 装配战斗招式，Qa 生成音效时序，Ca 计算命中强度 |
| 剑盾、长弓、双剑 | [shield.js](shield.js)、[bow.js](bow.js)、[dual.js](dual.js) | mp、Dp、mh 对应三份技能目录 |
| 枪手、枪剑 | [gunner.js](gunner.js)、[gunner-effects.js](gunner-effects.js)、[gunfire.js](gunfire.js)、[gun-sword.js](gun-sword.js) | jh、Oh 对应两份目录，Dt 记录出膛和落点 |
| 拳套 | [fists.js](fists.js)、[fists-thunder.js](fists-thunder.js) | qc 为基础目录，Mw、kw 装配雷击等实战技能 |
| 镰刀、法杖、大剑、长枪 | [scythe.js](scythe.js)、[staff.js](staff.js)、[greatsword.js](greatsword.js)、[spear.js](spear.js) | ov、Tv、py、sM 对应各自配置 |

## 修改时机与强度

1. 先查看 [contracts.ts](contracts.ts) 的 `SourceMotion` 和 `Motion`。每招的 `hits` 记录发力时刻，`contacts` 记录实际接触时刻。所有时间以秒计。未单列接触时间时，投射物可按效果类型增加飞行延迟。
2. 修改威力时从战斗装配处查找短片段名。每一次接触对应一个威力值，威力数组数量不符会在装配阶段报错。空中变体和分段枪击还要核对左右手和停顿。
3. 共用轨迹画笔仍保留在最初定义它们的武器文件中。改动剑盾的 io、ss 或 Cr 时需要复测双剑和大剑。改动拳套的 l1、B 或 Zt 时需要复测镰刀和长枪。

## 校验边界

[专项测试](../../../tests/weapon-split.test.mjs) 对照静态提交 `116dfbb` 检查可选技能、两套默认招式表和回调是否存在。开发环境还校验直接可访问的六份动作目录、五组装配结果、负例和命中反馈。快照不会执行或比较函数体，需要另跑战斗回放和构建对照。

类型契约描述可观察的接口。这里只恢复了有调用证据的字段和含义，保留兼容用的简写。声明生成和运行时样本通过后，未逐项严格检查的函数体仍可能存在推断不完整的局部变量。
