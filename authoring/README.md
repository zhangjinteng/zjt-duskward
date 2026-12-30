# 暮行美术工程

这些工程从仓库内的运行时数据和现有驱动逻辑重建。模型、蒙皮、动作采样和贴图均可离线检查。骨架控制器、编辑集合和预览材质为重建版本。没有随包交付的雕刻层、高模、原始约束、分层动画、原作者工程及制作历史无法逐项复原。

## 第一次使用

在仓库根目录安装项目依赖。美术工具推荐 Node 24 或以上，Python 3.11，Blender 4.5 LTS。网页端无需 Python。

```sh
npm ci
python3.11 -m venv .work/blender
.work/blender/bin/python -m pip install -r authoring/requirements.txt
npm run verify:models
npm run verify:motion
node authoring/verify.mjs layers
npm run verify:library
```

可通过环境变量 `DUSKWARD_PYTHON` 指定装好依赖的解释器。`npm run verify:authoring` 连续执行模型、动作和可逆编辑三项。最后一项额外生成完整动作库，占用约 3 GB。验收时会重建同名基准工程，请将手工编辑的副本另存到输出目录以外。若仅检查现有全库，可执行 `.work/blender/bin/python authoring/motion/check_library.py`。

| 要编辑的内容 | 从 authoring/output 下打开 | 使用说明 |
| --- | --- | --- |
| 主角、奥尔斯、战锤、莫罗铠甲的绑定空间网格 | `cast/base.blend` | [网格与蒙皮](cast/README.md) |
| 奥瑞尔、职业装备、头发及场景等 23 份模型 | `glb/projects/*.blend` | [GLB 工程](glb/README.md) |
| 主角与奥尔斯的骨架、手脚控制器、精选动作 | `motion/rig.blend` | [动作工程](motion/README.md) |
| 全部 938 段自定义动作 | 在 `motion/library/rig.library.json` 搜索动作名，打开对应的 `rig.NNN.blend` | [编辑与导出](motion/README.md) |

## 保留修改历史

[可逆编辑指南](layers.md) 介绍 46 个网格的独立造型层、动作中手脚控制器的自动对齐和可用 Git 对比的 JSON 快照。在新工程中使用这些工具，可以保留自己做出的每一版造型与动作调整。原始包里没有作者的笔刷历史、未烘焙约束或设计动机，工程中会区分真实采样、程序推导和重建控制器。

`node authoring/verify.mjs layers` 会重开编辑副本并核对恢复后的数据，在 `authoring/output/catalog.json` 生成来源索引，记录网格、骨骼、动作和贴图对应的文件、原始摘要和通道。独立验收前先跑模型和动作。工作副本建议保存在 `.work` 下，快照可按项目需要纳入版本管理。

## 交付和回写

- Git 保存原游戏数据、制作工具、测试和说明。生成目录被 Git 忽略，开发服务器禁止访问，生产构建也不读取它。新检出可重复生成，避免每次克隆拉取数 GB 的 Blender 副本。
- 校验分别检查 Blender 保存并重开后的数据、未改包的字节一致性，以及实际编辑能否经导出和原游戏解码器正确读回。完整库检查全部曲线。逐帧求解、顶点变形和 IK 操作使用代表动作单独检查。
- 编辑器采用保形回写。模型的顶点顺序、骨骼编号、动画采样时钟和包布局属于运行时协议。变更拓扑、重新绑定、替换着色器或调整时间轴需要同步改动运行时和相关测试。预览渲染不包含战场照明、程序特效和所有动作混合。
- 各导出器只生成待审补丁，生成或验收不会更新网页。需要更换素材时，先在独立分支更新资源文件和清单的对应内容，检查网页加载、动作和回放后再走 Git 发布。
