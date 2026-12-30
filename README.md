<p align="center">
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en"><strong>Demo</strong></a> &thinsp;·&thinsp;
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#compare">A/B</a> &thinsp;·&thinsp;
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#repeats">Repeats</a> &thinsp;·&thinsp;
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
    <img width="100%" alt="RenderSlip for ComfyUI. Sample receipts show a single run, an A/B comparison and five repeat runs." src="docs/media/hero-en-wide-light.webp">
  </picture>
</a>

**RenderSlip** adds a ticket icon to the ComfyUI sidebar. Pin a result, change a setting, then compare the next run against it. To see how long a typical run takes, change just the seed and check the median and range.

- **Keep your workflow.** No extra nodes, Python packages, model downloads or account.
- **See what ran.** Watch the current node, spot a cache hit and separate sampling from media processing.
- **Share the evidence.** Send a card or Markdown report without prompts, seeds, paths or media. You can hide the device too.

## Install

Choose **one** install method. If you already installed RenderSlip manually, keep just one copy enabled.

- **ComfyUI Manager** — Search for [RenderSlip](https://registry.comfy.org/nodes/renderslip) and check the publisher `a842869143-source`. With Comfy CLI, run `comfy node install renderslip`.
- **ZIP** — If the version is missing from Manager, [download the runtime ZIP](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/ComfyUI-RenderSlip.zip) and extract it into `ComfyUI/custom_nodes/`.
- **Git** — Run the following command from `ComfyUI/custom_nodes/`.

```sh
git clone https://github.com/a842869143-source/ComfyUI-RenderSlip.git
```

Restart ComfyUI and refresh the browser. Open **RenderSlip** using the ticket icon. The browser extension is already built. There is nothing to connect to your graph.

**Try it without a checkpoint.** Pick **Explore a sample run** in the sidebar, or connect **Empty Image → Save Image** and run it twice. The first fresh save is a media export. An unchanged repeat that reuses the output becomes a cache hit.

## From one run to a repeatable comparison

<a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#repeats">
  <picture>
    <source media="(max-width: 660px), (min-width: 768px) and (max-width: 919px)" srcset="docs/media/sidebar-narrow-en.webp">
    <img width="100%" alt="Sample data. The sidebar shows a run receipt, the repeat chart and an A/B comparison." src="docs/media/sidebar-en.webp">
  </picture>
</a>

1. **Record.** Leave your browser tab open and run a workflow that saves an image or video. The sidebar can stay closed. For one sampled output, use **Check output** to read its dimensions and duration locally.
2. **Compare.** Choose **Pin as A**, then **Compare to A** after the next run. Clear **Changes only** to review every field. You can also paste someone else's single-run link.
3. **Repeat.** Change just the seed. **Repeats** groups runs with matching recorded conditions. Two or more produce a median and range. Scrub the chart to read exact times. Expand the ungrouped list to find missing fields.
4. **Share.** Copy a link, PNG or Markdown for one or two runs. Save a group chart or copy a report with every time in seconds. All demos use illustrative values.

**Coming back later?** In **History**, search by model, device or dimensions, filter by status and export CSV or session JSON before closing the tab. Drop a JSON file into **Open receipt** in the [viewer](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en) to inspect it locally. Imported records stay separate from live captures.

**Working offline?** [Download the single-file viewer](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/RenderSlip-Viewer.html), open it in Chrome and select **Open receipt**. You can review JSON and save a chart without starting ComfyUI. Keep device information in your own session if you want to regroup runs. Hide it when exporting a chart for others.

## What counts as a run?

| Evidence | How RenderSlip treats it |
| --- | --- |
| A recognized sampler ran and one output branch saved media | Time from ComfyUI execution start to success, including loading and saving during execution. Queue wait is excluded. |
| Saved media with no recognized sampler | Processing time only. This can include an unsupported custom sampler. |
| All recognized samplers or the output were cached | No fresh generation time. |
| Partial sampler cache, ambiguous saves, or missing history | Needs review. Excluded from sharing and timing totals. |
| Out of memory, another error, or interruption | Separate outcome. Only the time until stopping is shown. |

The GPU label describes the first device ComfyUI reports. Its memory is capacity, not peak usage. The collector recognizes common native and custom node layouts, including WanVideoWrapper and VideoHelperSuite. [How inference and privacy work](docs/method.md) · [Test coverage](docs/testing.md)

## Where the data goes

The plugin requests **one matching history entry** and device stats from your current ComfyUI server when a job ends. Each tab keeps up to 30 receipts, including one optional pinned baseline. Use **Settings** to pause or clear it. The original ComfyUI history and files stay untouched.

Receipt links hold the values after `#`. The [static viewer](https://a842869143-source.github.io/ComfyUI-RenderSlip/) parses them locally. Anyone with a link, QR code or file can read those values. Receipts are self-reported and editable. Treat them as context for a retest.

For a supported, user-checked video, **Open in RenderSlip** transfers the result into the [RenderSlip video benchmark app](https://a842869143-source.github.io/renderslip/). Offline users can download its separate v1 JSON. Neither action publishes a benchmark. For Wan, the main app supports **2.2**. Other or unknown versions can still be shared here.

## Compatibility and contributions

Tested on **ComfyUI v0.50.0 with frontend 1.62.3** in a CPU sandbox. The [quickstart](docs/quickstart.md) includes the folder layout and troubleshooting. [Report a missing field](https://github.com/a842869143-source/ComfyUI-RenderSlip/issues/new?template=compatibility.yml) with node class names and synthetic numbers. Keep private graphs and logs off public issues.

[Contributing](CONTRIBUTING.md) · [MIT license](LICENSE) · [Third-party notices](NOTICE) · [Build and browser tests](https://github.com/a842869143-source/ComfyUI-RenderSlip/actions/workflows/pages.yml)
