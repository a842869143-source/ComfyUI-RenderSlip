# RenderSlip for ComfyUI

[English](#start) · [简体中文](#zh) · [GitHub](https://github.com/a842869143-source/ComfyUI-RenderSlip)

<a id="start"></a>
## Start

**ComfyUI Manager** — Search for **RenderSlip** by `a842869143-source`. With Comfy CLI, use `comfy node install renderslip`. If this guide is already in your Manager installation, skip to step 1. Keep just one installation active.

**GitHub ZIP** — Extract the release ZIP into `ComfyUI/custom_nodes`. The file layout below is for manual installs. Manager may name the plugin directory `renderslip`.

```text
ComfyUI/
  custom_nodes/
    ComfyUI-RenderSlip/
      __init__.py
      web/
        renderslip.js
```

1. Restart the ComfyUI server, reload the web client and find the ticket icon in the sidebar. The extension has no Python dependencies of its own. No install script or model is required.
2. Try **Explore a sample run**. For a real checkpoint-free test, connect Empty Image to Save Image and queue a fresh output. A subsequent cache hit is marked separately.
3. Leave this browser tab open while running your usual graph. RenderSlip only listens to jobs started after the extension loads. Use one saved output branch when possible. A preview alone is insufficient.
4. Pick **Check output** for a single sampling result. Read the local file or correct the estimates. **Pin as A** keeps this result handy. After changing a setting, use **Compare to A**. Clear **Changes only** for the full table.
5. To see a typical run, change only the seed and keep saving one file. Open **Repeats**. Two matching sampling runs form a group. Inspect any unmatched row for missing fields. A cold start can have a different cache count and appear separately.
6. **History** searches the latest 30 records, including a pinned baseline. Export the current selection as CSV or session JSON before closing the tab. Reopen the JSON locally via **Open receipt or session**, or [open the viewer](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#repeats) and choose **Open receipt**. The file stays separate from live captures.
7. Review the fields under **Share** or **Share group**. Anyone with the link or QR code can read its fields. Hide hardware before sharing if necessary. A session exported with hidden devices can still be viewed, but those records cannot be regrouped by device.

If the icon is missing, check for an extra nested directory or a duplicate installation, then reload the browser without its cache. Confirm that web extensions and this custom node are enabled. The extension was tested with ComfyUI v0.50.0 and frontend 1.62.3. With a restrictive server configuration, ask its operator to enable access to single-item history and device stats.

To update a Git install, run `git pull --ff-only` in this plugin directory and restart. For ZIP installs, keep only one copy in the active custom nodes folder. To disable it, close the server and move just the RenderSlip folder outside `custom_nodes`, then restart.

<a id="zh"></a>
## 中文快速开始

**管理器安装**　在 ComfyUI Manager 搜索 **RenderSlip**，核对发布者 `a842869143-source`。使用 Comfy CLI 可执行 `comfy node install renderslip`。如果已经通过管理器安装，请直接从第 1 步开始，确保只启用一份插件。

**手动安装**　把 GitHub Release 的 ZIP 解压到 `ComfyUI/custom_nodes`。上图是手动安装的目录结构，管理器安装的目录名可能为 `renderslip`。插件没有额外的 Python 依赖。

1. 重启 ComfyUI 服务并刷新浏览器，点击侧栏的票根图标。点「中」可切换中文。
2. 点「体验示例与对比」。也可以用「空图像 → 保存图像」执行一个不需要模型的真实任务。再次命中缓存时会分开标记。
3. 保持标签页打开，照常运行工作流。插件只记录加载之后收到的新任务。建议只保留一个保存分支，单纯预览不足以确认成片。
4. 单文件采样后，点「核对输出」，选取本地文件读取尺寸和时长，或修正推断的参数。点「设为基准 A」，改完参数运行下一次后点「与 A 对比」。取消「只看差异」可查看所有字段。
5. 只换种子，每次保存一个结果，点「复测」。至少两条采样记录的条件相符才会成组。首次运行命中的缓存数可能不同，点开未分组记录可查看原因。
6. 「历史」可搜索最近 30 条记录，固定的基准占一个名额。关闭标签页前把所选记录导出为 CSV 或整组 JSON。之后点「打开票根或整组记录」，或在[查看页](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#repeats)点「打开票根」即可查看。导入的文件不会并入采集历史。
7. 点「分享」或「分享复测报告」核对公开字段。收到链接或二维码的人都能读取其中的数值，必要时可隐藏设备和内存。隐藏设备后导出的整组 JSON 仍可查看，但其中的记录无法重新按设备分组。

没有图标时，检查是否多套了一层目录、重复安装、禁用了插件，或浏览器仍使用旧缓存。已验证 ComfyUI v0.50.0 和前端 1.62.3。服务器需允许读取单条历史与设备信息。

Git 安装可在插件目录运行 `git pull --ff-only` 后重启。ZIP 更新时，确保插件目录中只启用一个副本。停用时先关闭服务，将本插件目录移出 `custom_nodes` 后再重启即可。

[安装说明与源码](https://github.com/a842869143-source/ComfyUI-RenderSlip/blob/main/README.zh-CN.md) · [在线示例](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh)
