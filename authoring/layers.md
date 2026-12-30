# 可逆造型与动作修改

工具基于本仓库的运行数据建立新的编辑历史。原始高模、作者的雕刻笔触和动画制作轨道没有随成品交付。快照只记录下文指定的通道。保留完整的 `.blend` 工作副本，用于保存材质、镜头等其他内容。

## 先定位来源

从仓库根目录按[安装说明](README.md)完成模型、动作和可逆编辑验收。以下命令使用已验证的本地目录搜索主角右手控制器、指定动作和模型。更换来源后，重新生成对应基准工程并运行第一条命令。

```sh
.work/blender/bin/python authoring/catalog.py
.work/blender/bin/python authoring/catalog.py --find 'hero/CTRL.hand_r'
.work/blender/bin/python authoring/catalog.py --find 'hero/idle_combat'
.work/blender/bin/python authoring/catalog.py --find 'cast/hero'
```

`authoring/output/catalog.json` 将资源路径、压缩包及解码摘要与各工程关联。动作的 `floatOffset` 和 `stride` 均以 Float32 个数计。每个 FK 关节有 xyzw 四元数、三维枢轴位置及等比缩放共 8 个分量。每个 FX 锚点有 3 个位置分量。此处 `sample` 指游戏包保留的采样值，包括已经量化的数据。FK 编辑父级来自程序层级和装备挂点推断。`DEF.` 记录原骨骼父索引和重建后编辑父级，程序驱动结果不直接写回。`reconstructed-IK` 是本工具生成的手脚控制器。

建立造型副本、保存或恢复快照时，工具会读取当前仓库的 `src/config/solo-assets.json`，逐项核对相关源文件的大小和 SHA-256。自定义角色按清单的前 16 位校验，GLB 和动作包校验完整摘要。动作快照同时检查所选动作包和角色素材。若提示 `Stale source`，请保留工作副本，先检查当前分支和运行资源，再重新生成对应的基准工程。

## 批量建立工作副本

以下两条命令生成 24 份带造型层的工程和一份含 7 段代表动作的双角色控制器工程。第一条要求目标目录不存在，第二条要求输出文件不存在，以免覆盖手工修改。已有工程可直接使用，或者更换输出路径。若只想编辑一个角色，跳到下面的单独生成步骤。

```sh
.work/blender/bin/python authoring/sculpt.py prepare all authoring/output/layers
.work/blender/bin/python authoring/motion/rig.py build --controls --output authoring/output/layers/contacts.blend
```

## 独立造型层

创建工作副本。参数 `cast` 同时打开主角、奥尔斯、战锤和莫罗铠甲。也可指定 GLB 名称，例如 `lion`。

```sh
.work/blender/bin/python authoring/sculpt.py prepare cast .work/cast-layers.blend
.work/blender/bin/python authoring/sculpt.py prepare lion .work/lion-layers.blend
```

1. 在 Blender 的物体数据属性中选中形态键 `Sculpt`，值默认为 1。`Basis` 保持锁定。用编辑模式或关闭动态拓扑的雕刻模式修改轮廓。
2. 用「+」为下一处改动添加独立形态键，全部相对于 `Basis`。可调节各层权重或静音比较。导出前关闭图钉，切回物体模式保存。不要改动基础网格或顶点顺序，不使用顶点组遮罩、驱动器、绝对形态键或形态键动画。
3. 导出快照。它记录源文件摘要、基础网格指纹、每层名称、权重、静音、锁定和改动顶点的绝对坐标。生成前会在干净基准中重演并检查。若要回到某个版本，从该次快照另存为新工程。输出路径需不存在。

```sh
.work/blender/bin/python authoring/sculpt.py snapshot .work/cast-layers.blend .work/cast-v1.json
.work/blender/bin/python authoring/sculpt.py restore .work/cast-v1.json .work/cast-v1.blend
```

按[自定义网格](cast/README.md)或 [GLB](glb/README.md)的保形导出流程选择工作副本。导出器读取蒙皮、Mask 和物体变换之前的 Blender 混合坐标。自定义网格按邻接面更新受影响的法线，GLB 仍保留源法线。若仅做造型修改，全部静音可恢复原字节。UV、骨骼权重等其他通道不会存入造型快照。

## 逐样本手脚控制与动作快照

单独生成需要编辑的动作。副本带 4 个自动对齐的 IK 目标，支持两套骨架。每个原采样点用 FK 手腕或脚踝在骨架空间的位置反算目标的局部位移。IK 影响默认为 0，保留原始动作。普通库分卷及网页不会增加这些曲线。

```sh
.work/blender/bin/python authoring/motion/rig.py build --controls --clips hero/idle_combat boss/hammer_attack_basic_a --output .work/contact.blend
```

1. 选择骨架，在动作编辑器切至目标动作。例如选中 `DW.hero`，使用 `CTRL.hand_r` 移动右手，在 `lowerarm_r` 的 `IK hand_r` 约束上调整影响。影响归零可恢复该采样的 FK 求解。若手腕在该位置已不可达，需先调整上臂或躯干。
2. 在曲线编辑器修改现有关键点的值，保留 60 fps、子帧时间、线性插值、现有轨道和关键点数量。允许编辑 FK、FX、目标位置和 IK 影响。避免直接修改校正骨、挂点和派生轨道。IK 不自动移动 FX 锚点，武器改动后请另行检查。
3. 保存副本。快照按动作、曲线、轴和采样编号记录旧值与新值。快照生成及恢复均从源包重建，检查曲线，并将重新求解后的完整动作流与编辑副本的导出摘要逐包比较。它沿用[动作导出器](motion/README.md)的默认浮点容差。若包版本变动、采样不符或依赖未记录的修改导致导出不同，工具会中止。

```sh
.work/blender/bin/python authoring/motion/layers.py snapshot .work/contact.blend .work/contact-v1.json
.work/blender/bin/python authoring/motion/layers.py restore .work/contact-v1.json .work/contact-v1.blend
```

## 验收

`node authoring/verify.mjs layers` 在临时目录编辑全部网格，核对形态键混合、静音、保存、重建和生产解码器回读。动作测试先用游戏蒙皮矩阵核对全库逐样本的手脚目标，再从 Blender 实际求解中检查两段代表动作，修改 FK、锚点、IK 目标及影响，检查恢复后只有指定采样改变，再用生产解码器验证两个候选包。另有错误版本、重复顶点、基础模型变化和重复输出等拒绝测试。全库运动学、逐帧通道和网页回归分开验收。
