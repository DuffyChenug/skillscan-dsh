# SkillScan for DeepSeek Harness

**English** · [简体中文](./README.zh-CN.md) · [0.5.0 release notes](https://github.com/DuffyChenug/skillscan-dsh/releases/tag/v0.5.0)

Keep a method you worked out with AI. SkillScan finds procedures in your DSH conversations and turns them into editable drafts. Write the skill yourself or ask the current session model to help. After review, install it in DSH or export a ZIP with the files it needs.

## Install

In DSH versions that support custom indexes, open **Plugins**, enable **Custom plugin indexes** if that switch is present, and select **Discover → Add index source**. Paste the full URL below, search for **SkillScan**, and install `@duffy/skillscan-dsh`.

```text
https://raw.githubusercontent.com/DuffyChenug/skillscan-dsh/main/market-index.json
```

**Already added this index?** Refresh it to find version 0.5.0. Enable the plugin, restart DSH, then open a conversation with a completed reply. Look for **Save this method** above the message box. Updating the plugin leaves installed skills unchanged.

For a CLI-managed web profile, you can also run `dsh plugin --profile web add github:DuffyChenug/skillscan-dsh`. Use the in-app plugin manager for the desktop app.

## Capture a method

| Starting point | What to do |
| --- | --- |
| A reply you want to reuse | Click **Save this method** and review the name and steps. |
| A method in a long or older chat | Open that chat, click **Scan history**, expand a suggestion and check the steps and source turns. Select it and click **Add to drafts**. Preview alone saves nothing. Conversations from before installation also work if their turns are still readable. |
| A procedure you repeat as you work | Leave quiet discovery on. By default, three similar qualifying turns in the same workspace can trigger a suggestion. Use the gear to pause, select a threshold of 2, 3 or 5, or set a minimum reply length. |

## Turn a draft into a skill

1. **Review the method.** Under **Usage and acceptance criteria**, record when to use it, what it needs and how to check the result. Check the sources for any unresolved corrections. Use **Save draft** to finish later.
2. **Get help with the wording.** Click **Help draft this skill**. Review the model name and edit the proposed text before clicking **Send and draft**. This uses the current session model and may consume tokens. Attachments are never sent. Apply individual suggestions or keep editing manually.
3. **Resolve required files.** Under **Required files and tools**, click **Check requirements**. To reuse a glossary, choose **Include in package** and confirm the file. For a document that changes each time, select **Provide at run time**. Tools can be marked **Required in environment**. The limits are 12 resource entries, 1 MiB per bundled file and 2 MiB of files in total. SkillScan does not generate missing scripts or execute attachments.
4. **Preview, then install or export.** Click **Preview SKILL.md** and resolve blocking format or resource issues. Choose **Confirm install** or **Export ZIP**. The skill contains a `SKILL.md` with `name` and `description`. A text-only method needs no extra files. Confirmed attachments go into their respective subdirectories. Exporting does not install the skill in another app.
5. **Try a fresh task.** Use a new input in a new conversation and check the result against your criteria. For fixed-format work, paste the expected and actual results into **Test on a fresh input** for a local line comparison. The comparison stores neither text. Running the task in a chat may still consume tokens. Record your verdict under **Installed skills and trial results** in settings.

## Three ways to use it at work

| Who | When to save a method | What to keep and how to check it next time |
| --- | --- | --- |
| Software maintainers | Your team agrees on the checks for a package release. | Keep the order: build the archive, inspect its file list, then install it in an empty project and run the documented import. On the next release candidate, check the import before publishing. |
| Editorial teams | A copy editor catches an outdated date and a broken link in an event bulletin. | Save the preflight: compare dates with the source, open every link and preview the headline on mobile. On the next draft, look for a list of corrections and any links still unresolved. |
| Operations teams | A stock count needs a second look. | Compare counted and recorded units, filter to differences, and record the recount owner. If the ledger says 40 and the count says 37, the exception should show −3. Matching items stay out of the list. |

These are ways to review a future result. SkillScan saves the steps; the agent and its tools perform the work when a skill is used.

## Basic walkthrough (recorded in 0.4.1)

[English demo](https://github.com/DuffyChenug/skillscan-dsh/blob/main/docs/media/skillscan-en.mp4) · [中文演示](https://github.com/DuffyChenug/skillscan-dsh/blob/main/docs/media/skillscan-zh.mp4). The video follows a fictional chat through history scan, review and save. Use the steps above for AI drafting, file checks and ZIP export introduced in 0.5.0.

[![An expanded suggestion shows the steps and source turns in the demo.](https://raw.githubusercontent.com/DuffyChenug/skillscan-dsh/main/docs/media/preview-en.png)](https://github.com/DuffyChenug/skillscan-dsh/blob/main/docs/media/skillscan-en.mp4)

## Privacy and limits

Quiet discovery, manual capture and history scanning run locally without model calls, an extra API key or a vector database. Drafts may contain private details from the source chat. Review the text and attachments before sharing. A history scan reads only the open conversation. Inherited, missing or failed turns may be unavailable. Discovery can miss useful procedures or suggest unrelated matches. Passing format and file checks does not guarantee that a skill will complete a future task.

The interface supports English and Simplified Chinese. Follow the DSH language or select one in settings. [Local storage and removal](./SECURITY.md) · [MIT license](./LICENSE) · Inspired by [MemSearch](https://github.com/zilliztech/memsearch). SkillScan runs independently and does not include its project-wide memory search.
