# DSH CTF mode

一个面向 DeepSeek Harness 0.3.0 的 CTF 插件包。它把 CTF 专用 Agent 预设、完整解题技能、宿主强制的技能交付、分析记忆、路由控制和受监督的原生 Solver 放进一个可安装的 bundle。

## 兼容性

- DSH `0.3.0-rc.3` 及以上（本机在该版本完成验收；`engines.dsh` 范围允许 0.3.0 预发布系列）。
- Node `24.22.3` 及以上，或 `26.13.1` 及以上。
- 分析运行时目前要求原生 Linux / WSL 文件系统；状态目录不能位于 `/mnt` 下。
- 需要 `python3`。Web 界面的 CTF 路由面板只在 Web profile 中显示。

## 安装

在 DSH 的 **插件（Plugins）** 页面使用 **添加插件（Add plugin）**：

1. 在包字段粘贴下面这个固定到 release tag 的 Git 地址。
2. 点安装，完成后再点 **立即启用（Enable now）**；也可以在“已安装插件”列表里打开 **DSH CTF 模式** 的开关。

```text
github:Cristallin2006/DSH-CTF-Mode#v0.8.1
```

命令行等价方式（需要已安装 DSH CLI；它同样会安装依赖并选中 bundle）：

```bash
dsh plugin --profile web add github:Cristallin2006/DSH-CTF-Mode#v0.8.1
```

如果当前 profile 里还保留旧版手工安装的 `hooks-claude-code`、`analysis-memory`、`analysis-control`、`analysis-orchestration`、`dsh-ctf-ui` 或 `preset-ctf` 行，请先移除它们。profile 层排在 bundle 层之后，旧行会覆盖本包并继续加载旧代码。旧版完整安装的 `.agent-presets` 目录也不再被 DSH 0.3.0 读取。

安装 bundle 后，新的会话在预设菜单里选择 **CTF 模式**。已有会话不会自动改成新预设。CTF 路由面板会出现在会话标题栏，并在设置页提供“新 CTF 会话的默认偏好”。

## 启用内容

- CTF Agent 预设：复制当前 DSH Standard 预设的工具组合，并加入 `ctf-mode` 插件。它只注册一个新预设，不替换 Standard。
- `dsh_ctf`：主会话显式选择单兵或编排，记录任务相关理由和技能计划。
- 宿主技能提供者：把仓库的 `skills/` 作为独立技能来源注册，与项目/用户技能一起进入技能目录。
- 分析会话、分析记忆、分析控制和可选编排插件；分析工具仍受原生会话权限、沙箱和用户授权约束。
- 只读协作子任务和受监督 Solver 使用 DSH 0.3 的原生 `startActivation` / 持久化会话路径；所需技能和参考资料由宿主实际交付。
- Web 客户端的 CTF 会话面板与默认偏好设置。

## 使用

1. 新建会话并选择 **CTF 模式**。
2. 用 `dsh_ctf` 查看状态，再按题目选择 `solo` 或 `orchestrated`，写出理由和所需专业技能。宿主会在下一次模型步骤前交付完整技能正文与必需参考资料。
3. 分析任务需要恢复或协作时，用 `analysis_session` 建立/绑定任务，再用 `dsh_memory_write` 等工具保存有来源的结论。记忆内容不是授权，也不代表目标已经被接受。
4. 复杂任务需要独立执行分支时，再按需使用 `dsh_orchestration`。它会派发受监督的原生 Solver；取消和收尾必须确认原生子会话已经结算。

## 边界

- 本包不会扩大模型权限、沙箱、审批或网络授权，也不提供全局请求配额。
- 技能交付和工具回执只是宿主事实，不等同于模型理解或目标验收。
- Python 资产、Ghidra 等专业工具是否可用仍取决于本机安装；本包只提供技能、脚本和宿主适配器。
- 旧版 DSH 0.2.2 的手工安装流程与本包不同；不要同时保留两套同 id 的 profile 行。

## 维护

升级 DSH 后，若 Standard 预设的工具组合有变化，用目标 DSH 安装重新生成预设声明：

```
DSH_NATIVE_PACKAGE_ROOT=/path/to/@deepseek-ai/dsh python3 tools/build_bundle_patch.py
```

然后提交 `cordis.patch.yml` 和版本号，重新安装/更新 bundle。
