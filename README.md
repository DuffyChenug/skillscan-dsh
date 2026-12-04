# SkillScan for DeepSeek Harness

**English** · [简体中文](./README.zh-CN.md)

Turn a useful reply in DeepSeek Harness (DSH) into a skill you can review and use again. Already have a long conversation? Open it, scan its history, and pick the method worth keeping. Install just SkillScan. The plugin runs locally without an extra model, API key or vector database.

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

In DSH versions with **Custom plugin indexes**, enable that experimental bundle under **Plugins**. Under **Discover → Add index source**, paste the link below and search for SkillScan. The index lists the Git commit for the published release.

[SkillScan index URL](https://raw.githubusercontent.com/DuffyChenug/skillscan-dsh/main/market-index.json)

For a **CLI-managed web profile**, run:

```sh
dsh plugin --profile web add github:DuffyChenug/skillscan-dsh
```

Enable the bundle in that profile and restart DSH. Finish a reply and look for **Save this method** above the message box. For the **desktop app**, use its plugin manager if your version supports GitHub sources. A local linked bundle was tested on macOS with DSH 0.2.2-rc.5. Community catalog listing and one-click desktop installation are unverified.

## Privacy and limits

The plugin keeps drafts and observations under your DSH home. It uses visible text and signs of a procedure, so it may miss differently worded requests or suggest an unrelated match. A draft may copy sensitive text from the source. Review it before installing or sharing. Scanning history previews only the open conversation. Inherited, missing, failed or textless turns can be unavailable. SkillScan does not test whether the generated skill completes a future task.

[Local storage and removal](./SECURITY.md) · [MIT license](./LICENSE) · Inspired by [MemSearch](https://github.com/zilliztech/memsearch). SkillScan runs independently and does not include MemSearch’s project-wide memory search.
