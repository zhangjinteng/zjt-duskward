# 暮行 · Duskward

[打开游戏](https://duskward.irun.top/)

此仓库保存中文静态游戏成品、本地预览服务和翻译工具。使用 Python 3 运行 `python3 serve.py --port 8081`，然后访问 [本地预览](http://127.0.0.1:8081/)。

## 发布

将验证过的版本推送到 `main` 后，由服务器从 GitHub 拉取指定提交。站点根路径提供 `index.html`、`crest.svg` 和 `app/`、`art/`、`assets/`、`fonts/`、`play/` 目录。保留资源路径与文件名的大小写，确保服务器支持字节范围请求。

`index.html` 里的 `solo-assets` 清单将资源路径映射到 `/play/<哈希>/<资源路径>`。发布时应同时更新入口和对应的资源。Git 仓库、翻译文件、脚本和备份均留在网站根目录之外。
