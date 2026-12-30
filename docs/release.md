# 验收与 Git 发布

## 回归基线

仓库根目录执行以下命令。在已有旧副本时直接复用该目录。原始版本未修改，使用同一套断言加载旧模块，奥瑞尔的旧版用例明确记录当时的注册异常。

```sh
mkdir -p .work/baseline
git archive 53935be index.html app art assets fonts play crest.svg serve.py | tar -x -C .work/baseline
DUSKWARD_BASELINE=.work/baseline npm test
npm run verify
```

手动对照时分别运行 `python3 .work/baseline/serve.py --port 8082` 和 `npm run preview -- --port 8083`。使用相同窗口尺寸、画质、武器、难度，复查下列项目。

- 图鉴、切换首领、装备和技能预览，确认角色与面板位置一致。
- 选择普通奥尔斯和幻影刀，无操作时记录首领阶段、血量和战败用时。再单独试攻击、冲刺、格挡、跳跃和暂停恢复。
- 分别进入奥瑞尔、莫罗，观察资源加载、首领动作和结算。旧版奥瑞尔无法进入，本项按修复后的可玩行为验收。
- 模拟刷新率的测试检查调度和事件时机。实际硬件帧率还会受到浏览器、分辨率和 GPU 影响。

## 发布

仅改源码结构、类型或制作工具，且要求成品完全不变时，使用 `npm run release -- --push --same-release`。脚本在推送前比较本次构建和远端 release 的 Git 树。若分支不存在或文件路径、权限、内容有差异，立即停止。相同则沿用原静态提交，只更新源码，线上无需重新传文件或刷新缓存。

1. 提交源码和测试，保持 main 工作区干净。执行 `npm run release` 做本地预演，记录输出的静态树和 SHA256SUMS 摘要。
2. 验收通过后运行 `npm run release -- --push`。脚本重新校验并用临时 Git 索引生成只含 dist 内容的静态树。源码 main 与成品 release 一起原子推送到 origin。首次成品提交以 53935be 为父提交，之后只快进更新。输出的 release 提交号与清单摘要用于服务器校验。
3. 使用站点维护账户，在网站目录以外设置绝对路径 `DEPLOY_DIR` 和 `WEB_ROOT`。维护目录内已有裸仓库 `releases.git`、当前提交号 `live-commit` 及相对网站根目录的 `SHA256SUMS`。使用 Linux、Git、GNU coreutils、flock、tar 和 rsync。将下面三个变量设为验收记录中的值，从 Git 取回对应脚本和成品。

```sh
export DEPLOY_DIR WEB_ROOT
git -C "$DEPLOY_DIR/releases.git" fetch --no-tags origin refs/heads/main:refs/heads/main refs/heads/release:refs/heads/release
git -C "$DEPLOY_DIR/releases.git" show "$SOURCE_COMMIT:scripts/deploy.sh" > "$DEPLOY_DIR/deploy.sh" &&
  bash "$DEPLOY_DIR/deploy.sh" "$RELEASE_COMMIT" "$SUMS_DIGEST"
```

脚本校验提交、归档内容和当前线上文件，先同步资源，最后原子切换首页。旧哈希文件继续供已打开的标签页使用。维护记录与备份保留在站点目录之外。上线后核对 HTTPS 首页、入口 JS、样式、分段资源和实际出战。

## 回滚

用上一个 release 提交与对应摘要再次执行部署脚本。首次重建前的 53935be 含开发工具，不能直接整棵发布。回到该基线时应使用站点原有静态备份和对应校验清单，保留面板管理文件。
