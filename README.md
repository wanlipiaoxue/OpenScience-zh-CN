# OpenScience 简体中文补丁

适用于 Windows 上的 **OpenScience 2.0.154 桌面版**。这是社区维护的非官方补丁。补丁在本机修改界面资源 `resources/app.asar`，不分发应用原包，不修改可执行文件，不需要登录或联网。

[下载最新发行版](https://github.com/wanlipiaoxue/OpenScience-zh-CN/releases/latest) · [OpenScience 官方仓库](https://github.com/synthetic-sciences/openscience)

## 覆盖范围

- 桌面菜单、项目主页、会话侧栏、工具菜单、模型选择和推理选项。
- 设置中的 15 个分页，包括子智能体默认值、用量说明、连接器、凭证、计算、权限、网络、沙盒与存储。
- 本次核对的 22 个核心技能及 16 个分类下的 349 个内置技能。中文简介为简明概述，部分长提示也会显示概述。保留斜杠调用名，技能文件不变。

补丁会在本地工作区自动显示中文。建议将应用语言设为简体中文，原有翻译与补丁配合使用。品牌、模型、命令、文件名、路径和部分技术标识保留原文。远程工作区、网页独立版、第三方扩展和服务端新增消息可能仍显示英文。

## 安装

1. 准备 Windows 和 Python 3.9 或更高版本，只用标准库。下载发行版 ZIP 并解压，保留整个文件夹。
2. 保存工作，正常退出 OpenScience，等相关进程结束。
3. 在解压后的目录打开 PowerShell，执行以下两条命令。若本机 Python 命令是 `python`，请将 `py -3` 换成 `python`。

```powershell
py -3 -X utf8 patch.py check
py -3 -X utf8 patch.py install
```

4. 重新打开 OpenScience，在设置的常规页查看“子智能体”和“播放音效”。在会话下方展开“工具”检查“任务委派”和“操作审批”。

默认安装位置为 `%LOCALAPPDATA%\Programs\openscience`。自定义安装目录请为每条命令追加 `--app-dir "D:\Apps\OpenScience"`，路径应指向包含 `openscience.exe` 的目录。可先运行 `check` 只读核对版本和补丁内容。

## 恢复原版

退出 OpenScience 后，在同一目录运行以下命令。自定义安装目录也需提供相同的 `--app-dir` 参数。

```powershell
py -3 -X utf8 patch.py restore
```

首次安装会在应用的 `resources` 目录创建 `app.asar.zh-CN-2.0.154.original`，恢复时核验这份原版备份。请保留备份。出现未知哈希、备份冲突或备份损坏时，安装器会中止写入。若官方更新更换了资源，请使用对应版本的补丁，避免将旧资源写回新版。升级前建议先恢复原版。

## 兼容性和验证

安装器只接受下列 Windows 构建的 SHA-256。即使版本号相同，其他渠道的构建也可能不匹配。修改应用资源可能影响官方完整性检查或被自动更新覆盖。补丁不修改签名、登录信息、模型配置或操作权限。

| 资源 | SHA-256 |
| --- | --- |
| 原版 app.asar | `918868963451ce108307bb495b50af86b7a53709c0cb38ae7923fc033074d79e` |
| 本版汉化后的 app.asar | `a7bf9e7b5e416cc7c0860ed7a3be1db2c51f0d811240eac36f0dcee8fd967c2f` |

已在一台 Windows 机器上验证安装后启动。另用无头浏览器加载真实本地服务及从安装包中提取的汉化脚本，检查全部设置分页、技能分类和部分展开项。已在独立副本上测试安装、重复安装、恢复和损坏备份保护。未遍历所有账户、付费流程、错误状态、系统缩放和第三方服务。

## 源码及来源

- `patch.py` 负责离线校验、打包、备份和恢复。`localize.cjs` 是仅用于本地窗口的界面补丁模板。
- `panel-zh.json` 保存设置文案，`library.json` 以技能调用名对应中文标题和简介。直接改动发行版文件会使输出哈希校验失败。
- 对照了 [OpenScience 2.0.154 的中文词典](https://github.com/synthetic-sciences/openscience/blob/v2.0.154/frontend/workspace/src/i18n/zh.ts) 和 [openscience-cn 的旧版词典](https://github.com/yangshun2005/openscience-cn/blob/main/frontend/workspace/src/i18n/zh.ts)。界面中保留上游产品名称及术语。技能简介为独立撰写的中文界面摘要，不包含技能实现、提示词、模型或软件包。
- 项目按 Apache-2.0 许可发布。上游署名见 [NOTICE](NOTICE) 和 [上游技能来源说明](https://github.com/synthetic-sciences/openscience/blob/v2.0.154/backend/cli/skills/ATTRIBUTION.md)。第三方名称和商标归各自所有者。
