# 暮行 · Duskward

[在线游戏](https://duskward.irun.top/) · [开发指南](docs/development.md) · [验收与发布](docs/release.md)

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
| `npm run verify` | 源码测试、构建、资源校验、产物测试 |
| `npm run release` | 在已提交且干净的 main 上复验并生成静态 Git 树，默认不推送 |

## 重建范围

原包未附 source map。此版本保留原始画面资源、着色器、动画、战斗公式、存档协议和随包引擎，整理出可独立修改的模块。核心部分采用严格 TypeScript，其余逻辑保留为可编辑 JavaScript。部分局部短名、打包过的引擎代码仍保留。原作者的注释、历史类型声明和模型制作文件无法从发布包完整恢复。

不直接编辑 `dist/` 或把仓库根目录设为网站目录。若只需要成品，使用经过验证的 `release` 提交。
