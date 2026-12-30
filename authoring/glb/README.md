# GLB 模型与骨骼制作

在仓库根目录执行。使用 Node 22.18 以上、Python 3.11 和 Blender 4.5 LTS 的 bpy 模块。现有工程取自随游戏发布的模型，保留可编辑网格、蒙皮、骨骼和现存动作。高模、雕刻笔刷、原始控制器、约束和烘焙前的动作数据没有随包发布，无法由此推断作者的制作历史。

## 生成与验收

首次使用可安装独立的编辑工具环境。游戏构建与浏览器无需安装这些依赖。

```sh
python3.11 -m venv .work/blender
.work/blender/bin/python -m pip install 'bpy==4.5.18' 'numpy==1.26.4'
node authoring/glb/assets.mjs prepare
.work/blender/bin/python authoring/glb/studio.py build
.work/blender/bin/python authoring/glb/studio.py verify
node --test authoring/glb/assets.test.mjs
```

- `authoring/output/glb/sources` 存放经运行时解码的 23 个 GLB 和来源、原始摘要、动作目录。清单哈希或文件长度不一致时中止。
- `authoring/output/glb/projects` 存放可直接打开的独立 Blender 工程。默认跳过已存在的工程。确需重建单个工程时先备份，使用 `build lion --replace`。
- `verify` 重新打开各工程，核对几何与源位置的对应关系、内嵌贴图、每个顶点的关节和权重、动作名、动画曲线目标及时间范围，并逐字节检查原样导出。全量通过后生成 `report.json`。Node 测试覆盖两种封装、原包复用、变更后的运行时解码及越界修改拒绝。
- 23 个模型共 42 个网格、17 份蒙皮、1,953 个源关节和 71 个动作。Blender 导入器会把部分辅助节点也做成骨骼。Lion 含 96 个未引用顶点和 41 个导入器剔除的三角形，仅在源 GLB 和保形导出中完整保留。Lion 有 9,778 个顶点重复引用同一关节，导入后已累加这些权重。

## 使用工程

打开 `projects/lion.blend`，在大纲中选择骨架。视口默认隐藏骨骼叠加，可从「叠加层」开启骨骼，在动作编辑器选择动作并播放。时间轴按每秒 60 帧表示原始秒数，保留子帧。服装与发型的独立工程会从本地清单连接贴图并打包进工程。材质使用 Blender 节点预览，游戏内的动态染色、眼部合成、特效着色与灯光仍以游戏渲染器为准。

编辑前将工程另存为例如 `.work/glb/lion-edit.blend`。以下两条导出路径互相独立，输出目录中存在同名文件时需要先移走。

### 原始格式的顶点修改

允许在编辑模式移动顶点或使用[可逆造型层](../layers.md)，保留原对象名、拓扑、索引和 `DW_source_position` 属性。变换、修改器、UV、法线、权重、材质和动画均取自原始 GLB，此流程不导出对它们的修改。较大形变需要重新评估法线和碰撞。

```sh
.work/blender/bin/python authoring/glb/studio.py shape lion --project .work/glb/lion-edit.blend
node authoring/glb/assets.mjs pack lion authoring/output/glb/shape/lion.glb
```

根据基准点反推坐标变换，只将位移写回源坐标与包围盒。未修改时直接复用原始压缩包。变更时先检查浮点有效性、精确边界以及其他字节是否保持一致，按原 gzip 或 DWG1 格式编码，再用游戏解码器核对。候选包保存在 `authoring/output/glb/candidates`，命令输出清单条目与增量字节数，供单独评审。不会替换发布文件。

### 预览完整编辑

```sh
.work/blender/bin/python authoring/glb/studio.py preview lion --project .work/glb/lion-edit.blend
```

用 Blender 常规导出器生成 `authoring/output/glb/preview/lion.glb`，可在独立的 glTF 查看器检查新材质、骨骼或动作。常规导出可能重排顶点、重采样曲线、替换贴图编码或增加辅助骨骼。严禁将预览文件直接替换游戏资源。所有生成结果在发布目录之外，不参与页面的请求、预加载和解码。
