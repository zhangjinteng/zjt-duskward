# 主角与奥尔斯的动作工程

先生成阶段一的 `authoring/output/cast/base.blend`。从仓库根目录执行以下命令。输出均位于 `authoring/output/motion/`，不参与网页构建。

```sh
node authoring/motion/extract.mjs
.work/blender/bin/python authoring/motion/rig.py audit
.work/blender/bin/python authoring/motion/rig.py build
.work/blender/bin/python authoring/motion/export.py --verify
node authoring/motion/pack.mjs --verify
.work/blender/bin/python authoring/motion/test_edit.py
```

## 打开与选择动作

用 Blender 4.5 打开 `rig.blend`，在大纲中选中 `DW.hero` 或 `DW.boss`，在摄影表的动作编辑器里切换对应角色的 Action。默认文件包含两套骨架、主角近战、闪避、弓技与奥尔斯战锤动作等七段样本。切换较长的动作时，将播放结束帧设到该动作最后一个关键帧。角色的左右并排摆放仅用于预览。

完整动作索引在 `tracks/index.json`，按包名和动作名区分同名动作。主角有些动作同时存在于多种资源包中。每次生成会覆盖指定的输出文件，请将手工编辑的工程另存。以下示例生成单个动作、分卷生成全库、重新打开并逐条核对全库曲线。

```sh
.work/blender/bin/python authoring/motion/rig.py build --clips 'hands/gun_fire_l' --weapon gun --output authoring/output/motion/fire.blend
.work/blender/bin/python authoring/motion/rig.py library --output authoring/output/motion/library/rig.blend
.work/blender/bin/python authoring/motion/check_library.py
```

`library/rig.library.json` 给出每个分卷中的动作名。分卷限制约 300 万个关键帧，防止一次创建上亿个关键帧耗尽内存。`build` 和 `library` 都可用 `--clips 'hero/combo*' 'ors-moves/*'` 限定范围。可用 `--weapon bare|blade|gun|both|stowed` 设置主角预览，默认为长刀。对于扩展武器动作，请按需选择隐藏手持物的 `bare`。预览仅使用阶段一模型上的装备。外部生成的道具、游戏中的碰撞、落脚、命中停顿和特效仍由原有运行逻辑控制。

## 编辑方式

需要手脚控制器随原动作对齐时，用 `build --controls` 将参考动作逐样本写入手脚目标轨道，影响默认归零。详见[可逆编辑指南](../layers.md)。以下手动对齐步骤适用于未生成这些轨道的普通工程。

- 姿态模式默认使用 FK。在骨骼集合中显示 FK，按需要开启骨架的在前面显示。主角的 66 个采样关节和奥尔斯的 94 个采样关节均保留逐帧位移、四元数和缩放。武器及铠甲的编辑父级根据挂点推定。
- IK 集合有左右手脚四个 `CTRL.` 目标。先把目标吸附到当前手腕或脚踝位置，再在对应 `lowerarm_l/r` 或 `calf_l/r` 的 IK 约束上把影响从 0 调至 1。可同时给影响和目标位置插入关键帧。影响归零回到采样姿势。保留统一缩放，禁止对控制骨做镜像或剪切。
- `FX.tip`、`FX.base` 等 Events 骨表示原动作中的世界锚点，独立保存位移。调整武器或角色移动后，按需同步编辑锚点。游戏重算的插槽、`Blade.` 和 `DEF.` 是辅助显示层，不作为动作包的写回通道。
- 主角 161 根 `DEF.` 骨使用原始校正驱动生成的矩阵，保留绑定轴和缩放，按最近的同名控制骨跟随。原骨架层级在 `rigs.hero.shell.bones` 和骨骼的 `source_parent` 中。这样编辑 FK / IK 时可以带动表皮。大幅改动姿势后，以游戏重新求解的校正骨为准。
- 维持工程的 60 fps 和各动作原时长。第一个样本在第 1 帧。按秒数计算浮点关键帧时间，并包含结束样本。导出按原采样时间读取实际约束求解后的姿势，保留独立握持轨道及特效事件表。时间重排、网格、灯光和材质修改均不进入动作包。

## 在单独目录试导出

```sh
.work/blender/bin/python authoring/motion/export.py --source /path/to/my-copy.blend
node authoring/motion/pack.mjs
```

`edits/` 保存修改后的完整浮点流，`patch/files.json` 只列出变动的包。默认将相对导入基准小于 0.000012 的分量视作数值误差，沿用原浮点位。四元数整体比较。确需保留微小改动时，可给导出命令加 `--exact`，这也会写回数值误差。改动包以游戏支持的原始 Float32 加 gzip 编码，体积可能变化。打包器用生产解码器回读逐字节比对。只应评估 `files.json` 中列出的候选资源，工具不会更新运行清单、发布目录或线上版本。

## 验收口径

提取器只在 Node 进程中引用游戏的矩阵、挂点、原始骨架校正和战锤动作分段逻辑，校验原文件摘要以及所有样本、握持和事件表的边界。独立包采样不叠加运行时混合、地形或敌我相对位置。奥尔斯的下砸动作采用原包时长，战斗时拼接的待机尾段不重复存储。

`audit` 对全部采样执行局部变换往返，要求矩阵和动作分量最大误差均小于 0.001。`export.py --verify` 对默认工程的每个动作逐帧读取 Blender 姿势并检查回写零变化，另比较首、中、尾帧的全顶点线性蒙皮，容差 0.0015 个模型单位，并实测 IK 切换与还原。`check_library.py` 单独核对完整分卷的动作覆盖、曲线路径、关键帧数、插值方式、时间和全部通道值。`test_edit.py` 在临时目录修改一帧的根骨与刀尖锚点，确认恰好 67 个分量改变，再用游戏解码器验证新包。
