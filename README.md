# 暮行 · Duskward

[在线游戏](https://duskward.irun.top/) · [开发指南](docs/development.md) · [模块和制作工程维护](docs/maintenance.md) · [验收与发布](docs/release.md) · [Blender 制作工程](authoring/README.md) · [类型声明](types/README.md)

这是从中文静态版本 `53935be` 重建的前端工程。菜单、人物预览、战斗模拟、渲染和存档均在浏览器运行。日常开发使用 `main`，网站从 `release` 获取纯静态构建。线上无需 Node 服务。

## 本地启动

使用 Node.js 22.18 或更高版本和 npm，在仓库根目录运行

```sh
npm ci
npm run dev -- --port 8081 --strictPort
```

打开 [开发页面](http://127.0.0.1:8081/)，建议横屏并开启浏览器硬件加速。修改 `src/` 下的模块会触发刷新。

| 命令 | 用途 |
| --- | --- |
| `npm run typecheck` | 严格检查 TypeScript 模块和 Vite 配置 |
| `npm test` | 运行源码测试 |
| `npm run build` | 类型检查并生成 `dist/` |
| `npm run preview` | 本地预览最近一次生产构建 |
| `python3 serve.py --port 8080` | 用独立静态服务测试生产包和 Range 请求 |
| `npm run verify` | 接口验收、源码测试、构建、资源校验、分发包测试、调试映射核对 |
| `npm run verify:authoring` | 重建网格、GLB 和骨架基准，检查所有动作包与代表片段往返、可逆编辑层，需另装制作依赖 |
| `npm run verify:layers` | 单独验收可逆造型、动作编辑层、来源检查与回滚，需先生成基准工程 |
| `npm run verify:library` | 在已有动作基准上分卷生成全库并重开检查每个关键帧 |
| `npm run verify:js` | 严格检查全部业务 JavaScript，逐文件报告类型错误 |
| `npm run verify:types` | 编译接口和负例，检查实际战斗、渲染、技能与资源 |
| `npm run types:emit` | 在 .work 下生成并独立检查所有声明与覆盖报告 |
| `npm run debug:maps` | 对照已构建的 dist 生成仅本地可用的源码映射 |
| `npm run release` | 在已提交且干净的 main 上复验并生成静态 Git 树，默认不推送 |

## 重建范围

本工程保留原始画面资源、动画、战斗公式、存档协议和随包引擎。模型与骨架可从仓库资源生成可编辑工程。技能、战斗、角色和渲染接口有手写类型，核心模块使用严格 TypeScript。全部业务 JavaScript 通过严格检查，业务模块和手写契约生成的声明中 `any` 上限为零。第三方引擎单独统计。

原包未附 source map、完整的制作文件或历史声明。当前工程的命名、中文说明、控制器和类型根据现有证据重建。无法确定含义的短名、旧版兼容导出和随包第三方库没有强行替换。详见[五阶段验收记录](docs/reconstruction.md)。

不直接编辑 `dist/` 或把仓库根目录设为网站目录。若只需要成品，使用经过验证的 `release` 提交。
