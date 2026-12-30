# 开发指南

## 从界面到战斗

`index.html` 定义可访问的菜单、竞技场画布和结算层。Vite 在开发和生产时都把 `src/config/solo-assets.json` 注入页面。入口 `src/main.ts` 确认 DOM 可用，调用 `src/core/bootstrap.js` 中的 `startGame`。首次打开显示图鉴，重赛链接会直接进入对应战斗。

| 修改目标 | 从这里开始 |
| --- | --- |
| 首领卡片、可挑战状态、默认难度 | `config/roster.js`、`ui/selection.js` |
| 武器规则、双持组合、存档 | `config/rules.js`、`config/pairs.js`、`core/loadout.ts`、`core/progress.ts` |
| 职业台、装备、技能预览 | `ui/class-picker.js`、`characters/class-stage.js`、`ui/skill-preview.js` |
| 角色身份、演出片段、插值 | `animation/idle.ts` |
| 画质、限帧、纹理回退、闪避 | `config/graphics.ts`、`config/resolution.ts`、`config/quality.ts`、`config/evasion.ts` |
| 徽记、分武器技能说明 | `ui/emblems.ts`、`skills/weapon-descriptions.ts`、`effects/hammer-descriptions.ts` |
| 技能顺序、技能组装 | `core/combo-store.ts`、`skills/build.js`、`skills/fusion.js` |
| 控制器、键盘和手柄 | `input/controller.js`、`input/keyboard.js`、`input/gamepad-bindings.js` |
| 开战、输入轮询和暂停 | `core/bootstrap.js`、`core/session.js`、`core/frame-loop.ts` |
| 伤害、位移、招式与碰撞 | `combat/damage.js`、`combat/mobility.ts`、`combat/actions.ts`、`combat/moves.js` |
| 奥尔斯、奥瑞尔、莫罗 | `bosses/warden-simulation.js`、`bosses/lion.js`、`combat/ai.js`、`bosses/morrow.js` |
| 镜头、动态分辨率和后端选择 | `rendering/camera.js`、`rendering/adaptive-resolution.js`、`rendering/renderer.js` |
| 场景、角色骨骼和特效 | `scenes/`、`animation/`、`characters/`、`effects/`、`shaders/` |
| 战斗界面、加载和结算 | `ui/hud.js`、`ui/overlay.js`、`ui/game.css` |
| 音乐与音效播放 | `audio/music.js`、`audio/mixer.js`、`audio/combat.js` |

以上路径相对 `src/`。JS 与 TS 之间使用显式扩展名，便于 Node 测试和浏览器构建共用同一实现。部分模块保留单字母导出，供旧版对照测试使用。随包的 Three.js 模块放在 `vendor/`，替换引擎前需对照两个渲染后端。

## 不影响手感的修改顺序

1. 先记录固定种子、逐帧输入和期望事件。参考 `tests/combat.test.mjs` 和 `tests/encounters.test.mjs`。
2. 保留输入轮询与渲染限频的分离。会话以 1/120 秒为固定步长。各首领模拟有自己的时钟，例如奥尔斯独立测试采用 1/60 秒。不要用显示刷新率直接替代逻辑时钟。
3. 复核帧边界的格挡、命中、取消、能量和技能冷却，再看灯光、特效、角色脚底和武器轨迹。用本地 `?profile=1` 打开内置性能日志，在同一设备和分辨率比较帧间隔。
4. 保留存档键 `duskward.solo.v1` 和每种武器的 `duskward.solo.combo.v1.` 前缀。变更字段时补充旧存档迁移测试。

## 资源与汉化

- `public/` 下是直接发布的文件。哈希路径、大小写和字节长度必须与清单一致。清单的分组使用文件序号，不能单独重排 files 中的键。
- `vite.config.ts` 按入口的静态依赖划分菜单、渲染和战斗模块。首屏先发现 CSS 和模块链接，再读取资源清单。新增产物回放入口时同步维护 `scripts/module-entries.mjs`。构建校验限制首屏静态依赖最多 3 个 JS、合计 176,820 字节。
- `core/preloader.ts` 先获取角色索引和装备映射，再加载本场所需模型与动作。`core/assets.ts` 在 450 毫秒预测等待期内就能复用预览请求。预测下载最多占两个槽位，前台预览和正式开战可以使用全部四个槽位。切换目标会取消过时的预测，正在读取的资源保留至完成。
- 奥尔斯在两种渲染路径中均使用独立动作包。通用骨骼仍支持旧动作，`tests/warden-poses.test.mjs` 逐帧比较两条路径的骨骼矩阵和武器挂点。
- `node scripts/pack-geometry.mjs` 试算主角网格的 DWG1 无损打包结果。使用 `--write` 可在验证解码结果后更新包和清单。若主动替换模型，复核 `tests/geometry.test.mjs` 中的解码摘要和大小限制。
- `node scripts/apply-zh.mjs` 预览词典匹配。确认后加 `--write`，再检查差异并运行验证。此工具不随构建自动执行。
- 显示文本与模型、动画和招式的内部标识分开维护。旧版奥瑞尔的五个中文招式被转换为同一个短横线，骨骼 Back 也被译为界面文字。恢复原始键后，测试会校验招式编号和实际 GLB 节点。
- `ui/skill-art.js` 统一决定职业、连招编辑和战斗界面的图标路径及图集裁切。Vite 启动时扫描 `public/app/motions/` 下的 SVG 文件名，添加图标后重启开发服。武器确定后在后台预取并解码，不参与战斗进度计数。首次进入职业页、悬停职业及预判下一页时也会预取，节流模式下跳过预测。
- `node scripts/skill-icons.mjs --check` 从工程内绘制数据还原并核对矢量图。省略 `--check` 可生成缺失文件，已有文件不会被覆盖。十个原本缺失的图形组件在脚本中补绘。无对应专图的技能使用职业图集。
- `/app/hud/pip_full.webp` 与 `key_cap.webp` 为补绘的界面标记和键帽。`/art/arsenal.webp` 是 3×2 职业图集，`/art/sundial.jpg` 是奥瑞尔备战背景，两者均参照现有美术补绘。构建校验拦截所有缺失或为空的本地 CSS 图片。
