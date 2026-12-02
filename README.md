# mark-zh

独立的 GitHub Pages 部署仓库，不保存 MarkMuse 应用源码。每次发布从公开的 shalom-lab/markmuse 的 master 分支取源码，构建到 /mark-zh/。

上游更新后，在 Actions 手动运行 Deploy MarkMuse to Pages。推送本仓库的 main 也会触发发布。原仓库和原站不受影响。

若两个站同域，只是路径不同，浏览器本地数据和同步设置可能共用，不要把本站当成隔离的测试环境。
