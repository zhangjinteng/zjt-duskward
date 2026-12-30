# 暮行源码与制作工程维护

本次用源码 `2720572` 和网站静态版本 `116dfbb` 做对照。下面的命令在仓库根目录执行。此前的制作与调试基线见[五阶段记录](reconstruction.md)。

## 一、定位游戏逻辑

以下路径相对 `src/`。每个原文件保留公开入口，内部按职责拆为原生 ES 模块。目录中的文件可以直接设置断点。入口中有些导入只用于保持初始化顺序，删除前要复查注册表、回放和打包结果。

| 原入口 | 原行数 | 新增 JS 子模块 | 常改位置 |
| --- | ---: | ---: | --- |
| [莫罗](../src/bosses/morrow.js) | 37,109 | 37 | `traversal-math.js` 的过桥、回响与落印，`duel-driver.js` 的模拟，`battle.js` 的演出衔接，`warning-marks.js` 的预警 |
| [武器编排](../src/skills/weapon-motions/README.md) | 23,084 | 20 | 按武器定位，发力与接触时间在 `choreography.js`，招式装配在 `combo.js` |
| [奥瑞尔场地](../src/scenes/environment.js) | 11,431 | 13 | `arena-layout.js` 的地面与断桥，`model-loader.js` 的模型，`rig.js` 的骨架 |
| [奥瑞尔](../src/bosses/lion.js) | 8,987 | 10 | `driver.js` 的应对路线，`grapple.js` 的抓投，`ragdoll.js` 的刚体释放与落地 |
| [衣装](../src/characters/wardrobe.js) | 5,781 | 10 | `retarget.js` 的动作映射，`cloth.js` 的布料，`accessories.js` 的装备 |
| [战斗笔触](../src/effects/brush-strokes.js) | 4,415 | 1 | `buffers.js` 的顶点布局、绘制范围与着色器 |

用 `node --experimental-strip-types --test tests/modules.test.mjs tests/weapon-split.test.mjs tests/replay.test.mjs` 检查入口兼容、内部依赖、物理、笔触、武器和三场战斗。回放固定了 13 秒输入，奥尔斯和莫罗各 780 步，奥瑞尔 1,560 步。每一步的位置、朝向、动作和事件都计入摘要。技能图片另用 `node scripts/skill-icons.mjs --check` 验收。

## 二、查找数据结构

[类型入口](../types/README.md) 包含跨模块接口。与首领、武器编排、衣装直接相关的结构在对应子目录的 `contracts.ts`。例如莫罗的 `DuelOptions` 约束阶段和开局选择，奥瑞尔的 `FallState` 定义抛出方向、速度和抬升量。Three.js 与 cannon-es 的类型只供开发使用，运行时保留随包实现。

`npm run verify:types` 验证示例和真实调用。`npm run verify:js` 对全部业务 JavaScript 启用严格检查。`npm run types:emit` 再以独立消费端检查声明，业务声明不允许出现 `any`。这些检查也在 `npm run verify` 内执行。对于无法证实的变量名和类型，保留当前标识与推断结果。查找短名时按模块限定范围，例如莫罗的 `rs` 位于 `battle.js`，`br` 位于 `motion-library.js`，衣装的 `Ho` 位于 `wardrobe.js`。

## 三、编辑模型和动作

先按[制作工程](../authoring/README.md)安装依赖并分别执行 `npm run verify:models` 和 `npm run verify:motion`。全量动作库用 `npm run verify:library` 分卷重建并重新打开，核对 938 段动作的采样和关键帧。生成文件都在本地，网站不会请求 Blender 工程或编辑记录。

[可逆编辑指南](../authoring/layers.md)介绍 46 个网格的造型层和动作快照。先复制基准工程再修改，使用 `npm run verify:layers` 检查来源、编辑和还原。重建的 IK 控制器是新的编辑工具。原始高模、笔刷历史、未烘焙的约束以及作者原始命名和注释无法从已发布的数据确认。

## 上线前

运行 [Git 发布验收](release.md)。仅维护开发工程且要求线上文件完全一致时使用 `--push --same-release`。本次基线首屏是 3 个脚本，未压缩共 176,793 字节。相同的 Git 树可保证网页文件、请求路径、缓存键和战斗代码保持一致。实际等待时间仍受设备、缓存状态和网络影响。
