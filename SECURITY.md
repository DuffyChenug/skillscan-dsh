# Local data and review / 本地数据与审核

Quiet discovery has no model calls or analytics. Optional AI drafting sends the reviewed text to the session model after confirmation. It never sends attached files. Quiet discovery observes completed, ordinary DSH conversation turns. Quiet discovery ignores reasoning blocks, attachments, tool arguments and tool results. It uses tool names and visible text for procedural signals. For grouping it retains at most 500 recent turn fingerprints per workspace, including shortened token lists. New eligible observations also keep a conversation ID, turn number, up to 64 UTF-16 code units of the request title and the type of procedural signal. The review displays up to five sources. Pausing discovery skips reading new turns in this plugin. Prior records stay on disk and manual capture remains available. Drafts retain a short user request, excerpts of the visible answer and a session/turn reference. They may contain sensitive information. Common API key patterns are masked but redaction is not comprehensive.

Drafts and matching data live under the active DSH home in skillscan/<workspace hash>/drafts.json. Dismissing a draft hides it and prevents an automatic duplicate. To erase stored observations and drafts, quit DSH and remove the relevant directory under skillscan. Installed skills live separately under skills/<chosen identifier or generated ID>/SKILL.md. To uninstall one, remove that specific skill directory. No existing directory is replaced. Review every instruction before installing. The normal DSH agent can use installed skills in later conversations according to your model settings.

静默发现不发送会话，也不调用模型。主动选择 AI 辅助起草时，只把确认后的文字发送给当前会话模型，可能消耗 token，不发送已选附件。待审核草稿、请求摘录与匹配记录保存在当前 DSH 数据目录的 skillscan 子目录中。新匹配记录还会保存简短请求摘录、对话标识、轮次和识别依据。关闭静默发现后插件不会自动读取新轮次，历史记录保留，手动保存仍可用。忽略草稿后会保留记录以避免重复推荐。要清除记录，请退出 DSH 后移除对应工作区的数据目录。安装过的技能单独保存，可以逐条移除。草稿中可能仍有客户信息，分享或安装前请检查。

History scanning is local and explicit. Preview reads the selected conversation and returns excerpts to its client without writing observations or drafts. Only the selected methods and their source references are saved when you add them to drafts.

历史扫描由你主动发起。预览只在本地处理当前会话，不写入匹配记录或草稿。只有勾选后点「加入待审核」，才保存对应方法与来源。

Confirmed bundled file bytes are retained locally with saved drafts. Removing an attachment and saving the draft removes its bytes from that draft. Exported ZIP packages include confirmed attachments. Review their contents before sharing.

确认随包保存的附件会跟草稿一起保存在本机。从草稿移除附件并保存，会清除该草稿保存的附件内容。此前已经导出的 ZIP 或安装的技能是独立副本，需分别处理。分享前请检查附件和正文。

Removing a file from a saved draft does not change previously exported ZIPs or installed copies.
