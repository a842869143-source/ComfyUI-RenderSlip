# RenderSlip for ComfyUI

[English](#start) · [简体中文](#zh) · [GitHub](https://github.com/a842869143-source/ComfyUI-RenderSlip)

<a id="start"></a>
## Start

**Version 1.2.1** is available in the [GitHub release](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/tag/v1.2.1). The Registry can show an earlier version. Check the version number and keep a single installation active.

**ComfyUI Manager** — Search for **RenderSlip** by `a842869143-source`. With Comfy CLI, use `comfy node install renderslip`. If this guide is already in your Manager installation, skip to step 1.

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
6. **History** searches the latest 30 records, including a pinned baseline. Export the current selection as CSV, a session JSON or a printable HTML report before closing the tab. Reopen the JSON locally via **Open receipt or session**, or [open the viewer](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#repeats) and choose **Open receipt**. The file stays separate from live captures.
7. Open a card and tap a detail to zoom in. Tap again to fit or press Esc to return. Review the fields under **Share** or **Share group**. Anyone with the link or QR code can read its fields. Hide hardware before sharing if necessary. A session exported with hidden devices can still be viewed, but those records cannot be regrouped by device.

### Explore the tools

- [History](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#session) shows sampled runs and other outcomes in order. Pick a bar to inspect a receipt. Use the arrow keys and Enter to navigate. The total adds sampled job durations and excludes queue time. In a live tab, expand **Timing** for the available server markers and approximate browser stages. This breakdown disappears on reload.
- [Batch planner](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#repeats) sits under each repeat group. Enter a number of jobs or an available time in minutes. The planner uses three observed timings and an optional hourly rate to estimate serial runs.
- [Compare groups](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#groups) in one collection, or open two session files together. Each source needs at least two matching, single-output, sampled runs with a known device. Swap A and B to change the baseline. Keep the full JSON for your own records. Share a masked PNG or Markdown when the hardware should stay private. A group link always includes device details.
- The [offline viewer](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/RenderSlip-Viewer.html) opens exported files without ComfyUI. A saved HTML report is a separate read-only document for sharing and printing.

If the icon is missing, check for an extra nested directory or a duplicate installation, then reload the browser without its cache. Confirm that web extensions and this custom node are enabled. The extension was tested with ComfyUI v0.50.0 and frontend 1.62.3. With a restrictive server configuration, ask its operator to enable access to single-item history and device stats.

To update a Git install, run `git pull --ff-only` in this plugin directory and restart. For ZIP installs, keep only one copy in the active custom nodes folder. To disable it, close the server and move just the RenderSlip folder outside `custom_nodes`, then restart.

<a id="zh"></a>
## 中文快速开始

**使用 1.2.1** 可直接从 [GitHub 发布页](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/tag/v1.2.1) 安装。Registry 的版本可能较早，请先核对版本号。

**管理器安装**　在 ComfyUI Manager 搜索 **RenderSlip**，核对发布者 `a842869143-source`。使用 Comfy CLI 可执行 `comfy node install renderslip`。如果已经通过管理器安装，请直接从第 1 步开始，确保只启用一份插件。

**手动安装**　把 GitHub Release 的 ZIP 解压到 `ComfyUI/custom_nodes`。上图是手动安装的目录结构，管理器安装的目录名可能为 `renderslip`。插件没有额外的 Python 依赖。

1. 重启 ComfyUI 服务并刷新浏览器，点击侧栏的票根图标。点「中文」可切换语言。
2. 点「体验示例与对比」。也可以用「空图像 → 保存图像」执行一个不需要模型的真实任务。再次命中缓存时会分开标记。
3. 保持标签页打开，照常运行工作流。插件只记录加载之后收到的新任务。建议只保留一个保存分支，单纯预览不足以确认成片。
4. 单文件采样后，点「核对输出」，选取本地文件读取尺寸和时长，或修正推断的参数。点「设为基准 A」，改完参数运行下一次后点「与 A 对比」。取消「只看差异」可查看所有字段。
5. 只换种子，每次保存一个结果，点「复测」。至少两条采样记录的条件相符才会成组。首次运行命中的缓存数可能不同，点开未分组记录可查看原因。
6. 「历史」可搜索最近 30 条记录，固定的基准占一个名额。关闭标签页前把所选记录导出为 CSV、整组 JSON 或可打印的 HTML 报告。之后点「打开票根或整组记录」，或在[查看页](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#repeats)点「打开票根」即可查看。导入的文件不会并入采集历史。
7. 点「分享」或「分享复测报告」核对公开字段。打开大图，点一下放大局部，再点一次恢复全图，按 Esc 返回。收到链接或二维码的人都能读取其中的数值，必要时可隐藏设备和内存。隐藏设备后导出的整组 JSON 仍可查看，但其中的记录无法重新按设备分组。

### 试用新功能

- [历史时间线](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#session)按执行顺序排列。点柱子查看票根，也可用方向键和回车。合计只加含采样任务的用时，不含排队。在采集所在页面展开「耗时明细」，可核对服务端时间和浏览器观察到的阶段。刷新后明细清除。
- [批量计划](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#repeats)在每组复测下方。输入任务数或可用分钟，查看串行执行的三种估算。填写小时单价可估算费用。
- [组间对比](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#groups)可以比较同一批记录中的两组，也能同时打开两份整组 JSON。每份至少需要两条记录条件一致、设备可见的单文件成功采样。点击交换按钮可更换基准。建议自己留存完整 JSON，分享时按需隐藏设备再发对比图或 Markdown。复测链接始终包含硬件信息。
- [离线查看器](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/RenderSlip-Viewer.html)可以在不启动 ComfyUI 时打开文件。另存的 HTML 报告供阅读和打印，无需打开查看器。

没有图标时，检查是否多套了一层目录、重复安装、禁用了插件，或浏览器仍使用旧缓存。已验证 ComfyUI v0.50.0 和前端 1.62.3。服务器需允许读取单条历史与设备信息。

Git 安装可在插件目录运行 `git pull --ff-only` 后重启。ZIP 更新时，确保插件目录中只启用一个副本。停用时先关闭服务，将本插件目录移出 `custom_nodes` 后再重启即可。

[安装说明与源码](https://github.com/a842869143-source/ComfyUI-RenderSlip/blob/main/README.zh-CN.md) · [在线示例](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh)
