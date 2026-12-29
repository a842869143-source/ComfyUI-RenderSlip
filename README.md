<p align="center">
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en"><strong>Live demo</strong></a> &ensp;·&ensp;
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#compare">Compare two runs</a> &ensp;·&ensp;
  <a href="https://registry.comfy.org/nodes/renderslip">Comfy Registry</a> &ensp;·&ensp;
  <a href="https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/ComfyUI-RenderSlip.zip">Download ZIP</a> &ensp;·&ensp;
  <a href="README.zh-CN.md">简体中文</a>
</p>

<a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en">
  <picture>
    <source media="(max-width: 660px) and (prefers-reduced-motion: reduce), (min-width: 768px) and (max-width: 919px) and (prefers-reduced-motion: reduce)" srcset="docs/media/hero-en-narrow-still.webp">
    <source media="(max-width: 660px) and (prefers-color-scheme: dark), (min-width: 768px) and (max-width: 919px) and (prefers-color-scheme: dark)" srcset="docs/media/hero-en-narrow-dark.webp">
    <source media="(max-width: 660px), (min-width: 768px) and (max-width: 919px)" srcset="docs/media/hero-en-narrow-light.webp">
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/hero-en-wide-still.webp">
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-en-wide-dark.webp">
    <img width="100%" alt="RenderSlip for ComfyUI. Example receipts show one run and a 20 vs 12 step comparison." src="docs/media/hero-en-wide-light.webp">
  </picture>
</a>

**RenderSlip** adds a ticket icon to the ComfyUI sidebar. Run a workflow as usual. See the elapsed time, output settings and cache evidence, then send a single card or an A/B comparison. Your recipient can open it in a browser without ComfyUI.

- **No graph edits.** No extra Python packages, model downloads, API keys or accounts.
- **Cache-aware timing.** A repeated run that skipped sampling stays out of successful timings.
- **Private by default.** No automatic uploads. Prompts, paths, raw errors, seeds and media stay out of receipts. You can hide the device too.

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

## From a run to a comparison

<a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#compare">
  <picture>
    <source media="(max-width: 660px), (min-width: 768px) and (max-width: 919px)" srcset="docs/media/sidebar-narrow-en.webp">
    <img width="100%" alt="Sample data. The sidebar shows a ticket, changed settings and a share preview with a QR code." src="docs/media/sidebar-en.webp">
  </picture>
</a>

1. **Record.** Leave the browser tab open and queue a workflow that saves a video or image. Capture also works with the sidebar closed.
2. **Check.** Inspect the output. For a single sampling result, select the saved file to read its dimensions and video duration locally. Or correct the estimated fields by hand.
3. **Compare.** Use a previous run or paste a friend's single receipt link. Changed fields move to the top. An elapsed difference alone does not establish which setting caused it.
4. **Share.** Preview the included fields, hide hardware if desired, and save a PNG, copy a link or export JSON. The recipient can add their own run and send back an A/B card.

The demo uses illustrative numbers. **CSV** exports a snapshot of this tab's last 30 receipts, with separate columns for sampling runs, media processing and time before a failure or interruption.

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

The plugin requests **one matching history entry** and device stats from your current ComfyUI server when a job ends. It stores a limited set of fields in tab session storage. Use **Settings** to pause or clear it. The original ComfyUI history and files stay untouched.

Receipt links hold the values after `#`. The [static viewer](https://a842869143-source.github.io/ComfyUI-RenderSlip/) parses them locally. Anyone with a link, QR code or file can read those values. Receipts are self-reported and editable. Treat them as context for a retest.

For a supported, user-checked video, **Open in RenderSlip** transfers the result into the [RenderSlip video benchmark app](https://a842869143-source.github.io/renderslip/). Offline users can download its separate v1 JSON. Neither action publishes a benchmark. For Wan, the main app supports **2.2**. Other or unknown versions can still be shared here. Use v1.0.1 or newer for this version check.

## Compatibility and contributions

Tested on **ComfyUI v0.50.0 with frontend 1.62.3** in a CPU sandbox. The [quickstart](docs/quickstart.md) includes the folder layout and troubleshooting. [Report a missing field](https://github.com/a842869143-source/ComfyUI-RenderSlip/issues/new?template=compatibility.yml) with node class names and synthetic numbers. Keep private graphs and logs off public issues.

[Contributing](CONTRIBUTING.md) · [MIT license](LICENSE) · [Third-party notices](NOTICE) · [Build and browser tests](https://github.com/a842869143-source/ComfyUI-RenderSlip/actions/workflows/pages.yml)
