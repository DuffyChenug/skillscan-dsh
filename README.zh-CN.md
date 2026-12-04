# SkillScan · 把 DSH 对话里的做法存成技能

[English](./README.md) · **简体中文**

有一条回复，下周做同样的工作还想用？在 DeepSeek Harness（DSH）的输入框上方点「记住这次做法」，就能把它存成一份可编辑的技能。之前聊了很久也没关系，打开旧对话，扫描后挑出有用的几轮即可。只需安装 SkillScan，插件在本地运行，无需额外模型、API 密钥或向量数据库。

[**观看中文演示**](https://github.com/DuffyChenug/skillscan-dsh/blob/main/docs/media/skillscan-zh.mp4) · [English demo](https://github.com/DuffyChenug/skillscan-dsh/blob/main/docs/media/skillscan-en.mp4) · [安装方式](#安装方式)

[![SkillScan 的历史回顾界面展开了一条库存盘点方法，可以查看步骤和来源轮次，再勾选保存。](https://raw.githubusercontent.com/DuffyChenug/skillscan-dsh/main/docs/media/preview-zh.png)](https://github.com/DuffyChenug/skillscan-dsh/blob/main/docs/media/skillscan-zh.mp4)

视频在隔离的演示工作区使用本版插件的界面和保存功能，从一段虚构的库存盘点对话开始，直到确认技能文件确实写入。下面三个案例也都是虚构示例。

## 三个工作场景

| 适合谁 | 什么时候值得保存 | 留下什么，下次怎样检验 |
| --- | --- | --- |
| 软件维护者 | 团队刚敲定软件包发布前的检查顺序。 | 保存「构建安装包 → 核对包内文件 → 在空项目里安装并运行文档中的导入示例」。下一次发布前，看新包能否成功导入。 |
| 内容编辑 | 校对活动简报时，发现一个过期日期和一个失效链接。 | 保存「对照原始通知核对日期 → 逐条打开链接 → 用手机预览标题」。下次换一篇稿，检查是否列出了更正项和仍未解决的问题链接。 |
| 运营人员 | 盘点时，实盘数和账面数对不上。 | 保存「按商品核对 → 筛出差异 → 记录复盘负责人」。下次如果账面 40 件、实盘 37 件，差异表应显示 −3；数量一致的商品不进表。 |

SkillScan 负责把做法保存下来。下次使用时，由 DSH 的模型和工具执行，表格、稿件或安装包仍需按工作要求验收。

## 三种保存时机

- **刚做完**就点「记住这次做法」。先看名称和步骤，按需修改，点「确认安装」才会写入技能。
- **回顾旧对话**时点「扫描历史」。展开候选做法看步骤和来源，勾选后点「加入待审核」。没被推荐的回复可以在「浏览其他可提取的轮次」里找。只要对话记录仍可读取，安装前的旧对话也能扫描。
- **日常积累**可以交给静默发现。默认在同一工作区累计 3 个相似的已完成轮次后推荐草稿。齿轮里可改成 2、3 或 5 次、设置最短回复长度，也可暂停。推荐之后仍由你决定是否安装。

界面支持简体中文和英文，可跟随 DSH，也可在齿轮中切换。草稿保留来源语言。

## 安装方式

如果你的 DSH 支持「自定义插件索引」，在「插件」里启用这个实验功能，然后进入「发现 → 添加索引源」，粘贴下面的链接，搜索 SkillScan 即可看到安装卡片。安装来源固定到正式版的 Git 提交。

[复制 SkillScan 索引地址](https://raw.githubusercontent.com/DuffyChenug/skillscan-dsh/main/market-index.json)

如果使用**命令行管理的网页版配置**，运行：

```sh
dsh plugin --profile web add github:DuffyChenug/skillscan-dsh
```

在该配置中启用插件包并重启 DSH。完成一轮对话后，输入框上方应出现「记住这次做法」。**桌面版**请使用应用内的插件管理器，能否直接添加 GitHub 来源取决于 DSH 版本。macOS 上已验证 DSH 0.2.2-rc.5 能加载本地链接的插件包；社区商城收录和桌面一键安装尚未验证。

## 隐私与边界

草稿和匹配记录保存在本机 DSH 数据目录。插件用可见文字和操作步骤等线索做判断，换一种说法可能漏掉，用词相近也可能误判。草稿有可能摘到敏感内容，安装或分享前请检查。历史扫描仅读取当前打开的对话，分支继承、缺失、失败或没有正文的轮次可能无法提取。生成草稿后，插件不会自动验证它下次一定能把工作做对。

[本地存储与清理](./SECURITY.md) · [MIT 许可证](./LICENSE) · 本项目受 [MemSearch](https://github.com/zilliztech/memsearch) 启发，可独立运行，不含 MemSearch 的项目记忆检索系统。
