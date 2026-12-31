<p align="center">
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en"><strong>Demo</strong></a> &thinsp;·&thinsp;
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#groups">Groups</a> &thinsp;·&thinsp;
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#session">Timeline</a> &thinsp;·&thinsp;
  <a href="https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/ComfyUI-RenderSlip.zip">ZIP</a> &thinsp;·&thinsp;
  <a href="README.zh-CN.md">中文</a>
</p>

<a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en">
  <picture>
    <source media="(max-width: 660px) and (prefers-reduced-motion: reduce), (min-width: 768px) and (max-width: 919px) and (prefers-reduced-motion: reduce)" srcset="docs/media/hero-en-narrow-still.webp">
    <source media="(max-width: 660px) and (prefers-color-scheme: dark), (min-width: 768px) and (max-width: 919px) and (prefers-color-scheme: dark)" srcset="docs/media/hero-en-narrow-dark.webp">
    <source media="(max-width: 660px), (min-width: 768px) and (max-width: 919px)" srcset="docs/media/hero-en-narrow-light.webp">
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/hero-en-wide-still.webp">
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-en-wide-dark.webp">
    <img width="100%" alt="RenderSlip for ComfyUI. Sample receipts show a single run, an A/B comparison, a trend and two groups on the same scale." src="docs/media/hero-en-wide-light.webp">
  </picture>
</a>

**RenderSlip** adds a receipt to the ComfyUI sidebar after each run. See how long execution took, what came from cache and which settings changed. Keep your graph as it is. No new nodes, model downloads or account required.

**Try it first.** [Compare 20 steps with 30](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#groups) across five runs each. Swap the groups to see why the percentage depends on the baseline. The demo uses sample data. Your own files open locally.

[Install](#install) · [Compare two runs](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#compare) · [Plan a batch](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#repeats) · [Offline viewer](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/RenderSlip-Viewer.html)

## Install

For **1.2.1**, use the GitHub ZIP or Git. Keep only one installation active.

- **ZIP** — [Download the plugin](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/ComfyUI-RenderSlip.zip) and extract it into `ComfyUI/custom_nodes/`. Check that `ComfyUI-RenderSlip/__init__.py` sits just one directory below `custom_nodes`.
- **Git** — Run the command below in `ComfyUI/custom_nodes/`. For an existing Git install, use `git pull --ff-only` in the plugin directory.
- **Manager** — Search for [RenderSlip](https://registry.comfy.org/nodes/renderslip) by `a842869143-source`. Comfy CLI users can run `comfy node install renderslip`. Both use the version listed on the Registry. Check the version before trying new features.

```sh
git clone https://github.com/a842869143-source/ComfyUI-RenderSlip.git
```

Restart ComfyUI and refresh the browser. Click the ticket icon to open **RenderSlip**. The extension ships ready to run without extra Python packages or Node.js.

**No checkpoint?** Choose **Explore a sample run**, or connect **Empty Image → Save Image** and run it twice. The first fresh save is a media export. If the next run reuses the output, it appears as a cache hit.

## Read a run

<a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#session">
  <picture>
    <source media="(max-width: 660px), (min-width: 768px) and (max-width: 919px)" srcset="docs/media/sidebar-narrow-en.webp">
    <img width="100%" alt="Sidebar with sample data. Read a receipt, find cache hits and failures on a timeline, then inspect repeated runs." src="docs/media/sidebar-en.webp">
  </picture>
</a>

1. **Record and check.** Keep the tab open and run a workflow that saves an image or video. The sidebar can stay closed. For a single sampled output, choose **Check output** to read the dimensions and duration locally.
2. **Find where the time went.** Expand **Timing** for the server clock. Switch between **By stage** and **Time order** to inspect browser estimates. Network delays affect those intervals. They cannot measure GPU time. Refreshing the tab clears the breakdown and keeps the receipt.
3. **Review history.** The [timeline](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#session) stays in execution order. Click a mark or use the arrow keys and Enter to inspect it. Only jobs with evidence of sampling contribute to the total. **Pin as A** keeps a baseline for the next run.
4. **Plan a batch.** Change only the seed and save one output per run. Two matching sampling runs form a group. In **Repeats → Batch planner**, enter a run count or a time limit in minutes. Optionally enter an hourly CNY or USD rate. Estimates assume serial execution and exclude queue wait.

## Compare two groups

<a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#groups">
  <picture>
    <source media="(max-width: 660px), (min-width: 768px) and (max-width: 919px)" srcset="docs/media/compare-narrow-en.webp">
    <img width="100%" alt="Sample groups of five. At 20 and 30 steps, the two medians are 264.5 and 388.23 seconds." src="docs/media/compare-en.webp">
  </picture>
</a>

[Open the viewer](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#groups) and select two session JSON files together. You can also open one session and paste a group link. Files stay separate, so you can compare two batches even if every recorded setting matches.

- **Read the chart.** Circles and diamonds show individual runs on one time scale. The vertical marks are medians. Check the differences below the chart before interpreting the result. The viewer skips percentage changes across different media types.
- **Share.** Open a card, then select a detail to see it at full resolution. Select it again to fit the card or press Esc to return. Save the comparison PNG or copy Markdown with every raw time. Group links include hardware. Hide it to share a masked image or report instead. Existing links keep their original fields.
- **Keep a copy.** Filter **History** before exporting. Use CSV for spreadsheets, session JSON for analysis or a printable HTML report for readers. A file preview stays separate from live captures. Save what you need before closing the tab.

**Working offline?** Open the [single-file viewer](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/RenderSlip-Viewer.html) in Chrome and choose **Open receipt**. Keep device details in your own JSON so repeats can be grouped. Hide them when sharing a chart or report.

## What counts as a run?

| Evidence | How RenderSlip treats it |
| --- | --- |
| A recognized sampler ran and one output branch saved media | Time from ComfyUI execution start to success, including loading and saving during execution. Queue wait is excluded. |
| Saved media with no recognized sampler | Processing time only. This can include an unsupported custom sampler. |
| All recognized samplers or the output were cached | No fresh generation time. |
| Partial sampler cache, ambiguous saves, or missing history | Needs review. Excluded from sharing and timing totals. |
| Out of memory, another error, or interruption | Separate outcome. Only the time until stopping is shown. |

The GPU label describes the first device ComfyUI reports. Its memory field shows capacity. Peak usage is unavailable. The collector recognizes common native and custom node layouts, including WanVideoWrapper and VideoHelperSuite. [How inference and privacy work](docs/method.md) · [Test coverage](docs/testing.md)

## Where the data goes

The plugin requests **one matching history entry** and device stats from your current ComfyUI server when a job ends. Each tab keeps up to 30 receipts, including one optional pinned baseline. Use **Settings** to pause or clear it. The original ComfyUI history and files stay untouched.

Receipt links hold the values after `#`. The [static viewer](https://a842869143-source.github.io/ComfyUI-RenderSlip/) parses them locally. Anyone with a link, QR code or file can read those values. Receipts are self-reported and editable. Treat them as context for a retest.

For a supported, user-checked video, **Open in RenderSlip** transfers the result into the [RenderSlip video benchmark app](https://a842869143-source.github.io/renderslip/). Offline users can download its separate v1 JSON. Neither action publishes a benchmark. For Wan, the main app supports **2.2**. Other or unknown versions can still be shared here.

## Compatibility and contributions

Tested on **ComfyUI v0.50.0 with frontend 1.62.3** in a CPU sandbox. The [quickstart](docs/quickstart.md) includes the folder layout and troubleshooting. [Report a missing field](https://github.com/a842869143-source/ComfyUI-RenderSlip/issues/new?template=compatibility.yml) with node class names and synthetic numbers. Keep private graphs and logs off public issues.

[Contributing](CONTRIBUTING.md) · [MIT license](LICENSE) · [Third-party notices](NOTICE) · [Build and browser tests](https://github.com/a842869143-source/ComfyUI-RenderSlip/actions/workflows/pages.yml)
