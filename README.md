# SkillScan for DeepSeek Harness

**English** · [简体中文](./README.zh-CN.md)

Turn a useful reply in DeepSeek Harness (DSH) into a skill you can review and use again. Already have a long conversation? Open it, scan its history, and pick the method worth keeping. Install just SkillScan. Quiet discovery and manual capture run locally without a separate API key or vector database. Optional AI drafting uses your session model.

**New in 0.5.0** · Ask AI to help draft a skill during review, check required files, then preview, install or export the package. Quiet discovery still runs locally.

[**Watch the English demo**](https://github.com/DuffyChenug/skillscan-dsh/blob/main/docs/media/skillscan-en.mp4) · [中文版演示](https://github.com/DuffyChenug/skillscan-dsh/blob/main/docs/media/skillscan-zh.mp4) · [Install](#install)

[![Scan history open in SkillScan. An inventory review method is expanded, with a checkbox and its source turn shown.](https://raw.githubusercontent.com/DuffyChenug/skillscan-dsh/main/docs/media/preview-en.png)](https://github.com/DuffyChenug/skillscan-dsh/blob/main/docs/media/skillscan-en.mp4)

The video uses the shipped plugin interface and save handler in an isolated demo workspace. It follows a fictional inventory conversation from history scan through review to a verified skill file. All examples below are fictional as well.

## Three ways to use it at work

| Who | When to save a method | What to keep and how to check it next time |
| --- | --- | --- |
| Software maintainers | Your team agrees on the checks for a package release. | Keep the order: build the archive, inspect its file list, then install it in an empty project and run the documented import. On the next release candidate, check the import before publishing. |
| Editorial teams | A copy editor catches an outdated date and a broken link in an event bulletin. | Save the preflight: compare dates with the source, open every link and preview the headline on mobile. On the next draft, look for a list of corrections and any links still unresolved. |
| Operations teams | A stock count needs a second look. | Compare counted and recorded units, filter to differences, and record the recount owner. If the ledger says 40 and the count says 37, the exception should show −3. Matching items stay out of the list. |

These are ways to review a future result. SkillScan saves the steps; the agent and its tools perform the work when a skill is used.

## Capture a method

- **Right after a useful reply** — click **Save this method** above the message box. Edit the name and steps, then choose **Confirm install**.
- **From an old chat** — open it and click **Scan history**. Expand a suggestion to see the steps and source turns. Select entries, choose **Add to drafts**, then **Review**. You can browse other readable turns if a suggestion was missed. This also works for conversations from before installation if their turns are still available.
- **As you work** — quiet discovery is on by default. Three similar completed turns in the same workspace can produce a draft. Open the gear to pause discovery, choose a threshold of 2, 3 or 5, or set a minimum visible reply length. Review and installation are always your choice.

The interface follows the DSH language and supports English and Simplified Chinese. Select either in the gear menu. Drafts keep their source language.

## Install

If your **Plugins** page offers **Custom plugin indexes**, enable it. Open **Discover → Add index source**, paste the URL below, then search for **SkillScan** and confirm installation.

[SkillScan index URL](https://raw.githubusercontent.com/DuffyChenug/skillscan-dsh/main/market-index.json)

For a **CLI-managed web profile**, run:

```sh
dsh plugin --profile web add github:DuffyChenug/skillscan-dsh
```

After installation, enable SkillScan and restart DSH. Once a conversation turn finishes, click **Save this method** above the message box to save a draft.

## Privacy and limits

The plugin keeps drafts and observations under your DSH home. It uses visible text and signs of a procedure, so it may miss differently worded requests or suggest an unrelated match. A draft may copy sensitive text from the source. Review it before installing or sharing. Scanning history previews only the open conversation. Inherited, missing, failed or textless turns can be unavailable. SkillScan does not test whether the generated skill completes a future task.

[Local storage and removal](./SECURITY.md) · [MIT license](./LICENSE) · Inspired by [MemSearch](https://github.com/zilliztech/memsearch). SkillScan runs independently and does not include MemSearch’s project-wide memory search.

### Review and reuse a draft

Expand **Usage and acceptance criteria** in a draft to review the trigger, inputs, deliverable, checks and exceptions. Explicit, single-line labels in a conversation are extracted locally. Missing evidence stays blank. For grouped history suggestions, the latest qualifying method is retained with its source turns. Save unfinished drafts, or preview the exact SKILL.md before confirming installation. Try the result with a fresh input in a new conversation. Preview does not execute steps or create scripts. Previously installed skills are left unchanged.

Use **Test on a fresh input** below the preview to compare expected and actual text locally. It shows the first differing line. Neither input is stored. This checks exact-format work only.

### Optional AI drafting and skill packages

Discovery and manual extraction stay local. In Review, **Help draft this skill** shows the session model and editable evidence before sending. Optional drafting may consume tokens. Apply suggestions individually. In Required files and tools, choose bundled files, run-time inputs or environment requirements. Only confirmed files are copied (1 MiB each, 2 MiB total, up to 12 entries); scripts are never executed by SkillScan. Preview and correct missing resources before confirming installation or exporting a ZIP. Workspace installation records show manual trial results independently.
