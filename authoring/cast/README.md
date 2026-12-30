# 角色、装备与蒙皮

从仓库根目录运行。Python 依赖和完整验收入口见上级文档。

```sh
node authoring/cast/decode.mjs
.work/blender/bin/python authoring/cast/workshop.py build
.work/blender/bin/python authoring/cast/export.py --check --probe
node authoring/cast/verify.mjs --check
```

生成的 `authoring/output/cast/base.blend` 在 Blender 中按集合分隔主角、奥尔斯、战锤和莫罗铠甲，四者都处于绑定空间。默认显示主角，使用大纲中的眼睛图标切换。主角的 Mask 修改器分离身体和备用装备，禁用该修改器可编辑全部武器分区。战斗中由程序和着色器选择对应装备。材质预览使用原贴图及釉面遮罩。Blender 的灯光、材质预览不复刻浏览器中的实时着色器。莫罗铠甲的程序摆动由游戏按原顶点编号驱动。

想保留多版轮廓和回退能力，请参考[可逆造型层](../layers.md)。标准导出会读取各静态相对形态键的实际混合值，跳过骨架和 Mask。

编辑前请另存工作副本，重建会更新输出目录中的基准文件。可编辑局部顶点、GameUV 与 J000 等权重组。保留索引和三角面次序，不应用 Mask 或骨架修改器。主角 0、4 分区的额外四个权重独立保存在 skin.bin，其他分区的备用武器挂点不可改作权重。导出局部坐标，变换请先应用到网格。导出时对发生位移的三角面更新法线，其余沿用原始法线。无损往返校验以原始浮点数据为准。法线单独编辑、材质节点、纹理及拓扑修改不在此网格补丁的写回范围内。

```sh
.work/blender/bin/python authoring/cast/export.py --source /path/to/my-copy.blend
node authoring/cast/verify.mjs
```

导出写入 `authoring/output/cast/patch/`，其中 files.json 为差量清单。复核补丁后，按清单路径把新包复制到 public/play，替换 src/config/solo-assets.json 中对应键的值，保留键顺序。主动改变网格后需复核并更新几何基准，禁止把测试探针对生产资源的修改作为新基准。
