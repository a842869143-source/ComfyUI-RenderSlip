# What a receipt means

A receipt describes **one execution on a ComfyUI server**. The measured interval runs from the server's `execution_start` timestamp to `execution_success` in the matching history record. It can include loading, decoding, post-processing and writing files, including work on other branches during that execution. It excludes time waiting in the queue. It does not isolate GPU compute, sample quality, memory peaks or model loading state.

The ticket rounds elapsed time for readability. Open its details for seconds with millisecond precision. For a single sampled video, the per-second figure divides execution seconds by output duration in seconds. A workflow estimate uses frames divided by output frame rate, rounded to the nearest millisecond. Only a checked output is eligible for transfer to the main video app.

## Capture boundary

1. The [sidebar](https://docs.comfy.org/custom-nodes/js/javascript_sidebar_tabs) starts a listener for [ComfyUI execution events](https://docs.comfy.org/development/comfyui-server/comms_messages). The panel can stay closed. There are no queue patches, server routes, hooks on samplers or periodic background polls.
2. Each start opens an in-memory entry for its prompt ID. Only a matching terminal event can finish it. Duplicate IDs are ignored while active and for the most recent 256 completions. The browser does not go back through older runs or collect from other disconnected clients.
3. After a terminal event it reads `GET /history/{prompt_id}` and `GET /system_stats` through the current ComfyUI client. A short bounded retry covers the interval between [the success notification](https://github.com/Comfy-Org/ComfyUI/blob/v0.50.0/execution.py) and history availability. It checks the ID, client when present, timestamps and terminal type. Disconnection clears pending starts. Pausing or clearing also aborts outstanding reads.
4. The server can return **sensitive raw history and device metadata** in these responses. The extension examines them in browser memory and retains a new object projected onto known enums, booleans and bounded numbers. Reads have an 8 MiB limit and a timeout. Unsupported history cannot become a new timing from a success event alone.

## Interpreting saved results

| State | Rule |
| --- | --- |
| Sampling run | Successful matching history, explicit cache list, positive duration, one identifiable saved media branch, and recognized sampler nodes outside the cache. |
| Media export | Fresh save with no recognized sampler on that branch. Could include unknown custom nodes. |
| Cache reused | All recognized samplers or all selected output nodes were cached. Time is suppressed. |
| Needs review | Missing evidence, mixed sampler reuse, ambiguous saves or unsupported formats. Sharing is disabled. |
| Failed / out of memory / interrupted | Terminal events are separate outcomes. Only a recognized exception type becomes an out-of-memory label. This cannot distinguish GPU and system memory. |

Upstream cache hits are allowed and counted. A loading cache changes the cost, even when every recognized sampler reruns. Unrecognized internal caches, partial denoising, changes in offloading and work performed by external services may not appear. The difference between A and B is a subtraction of elapsed times, never proof of a hardware or model speedup.

The collector walks links upstream from the save node. Common sources include KSampler, KSamplerAdvanced, SamplerCustom, WanVideoSampler, CreateVideo, SaveVideo and SaveImage. It filters temporary previews. [VideoHelperSuite](https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite/blob/main/videohelpersuite/nodes.py) may put video records in `gifs`. RenderSlip uses the resolved frame rate when available. [WanVideoWrapper](https://github.com/kijai/ComfyUI-WanVideoWrapper/blob/main/nodes.py) supplies useful input and frame-count hints. Custom-node compatibility varies by version.

Dimensions, steps, family and input mode are estimates from recognized classes or restricted loader names. Steps are configured steps, not a count of network evaluations. Multi-stage sampling can leave that field empty. Recognized resizing and interpolation invalidate uncertain estimates. Missing fields remain unknown. Reading a selected file uses a local object URL, resets estimated FPS and frame count, and never uploads the media. The browser cannot prove that a file belongs to a run or that its content looks right. The author checks this.

**Device** means the first ComfyUI-reported device with total memory rounded to GiB. The UI uses the common GPU label “GB”. It is not a multi-GPU attribution. A laptop model is never silently converted to the desktop product. Unknown names use a generic device class. A mismatch with the [RenderSlip](https://a842869143-source.github.io/renderslip/) catalog prevents main-app transfer, but the independent receipt still works.

Since v1.0.1, a Wan receipt distinguishes a generic family, Wan 2.1 and Wan 2.2. A restricted loader name can suggest a version. Multiple conflicting hints keep it generic. The main RenderSlip v0.4.0 catalog interprets its Wan family key as 2.2, so only a user-checked 2.2 video is eligible. Older generic links still open in this viewer. Confirm the version in the extension before transferring. LTX remains a broad family.

## Data and sharing

- Session storage holds up to 30 projected receipts and this tab's language, pause and hardware preferences. Browser session restoration may retain tab data. If storage is blocked, the extension falls back to memory. Clearing the plugin does not clear existing ComfyUI history, media, downloads, browser history or links already sent.
- The projection excludes prompt text, arbitrary workflow data, seed, raw hardware names, model file names, embedded raw error messages, timestamps, input and output paths, thumbnails, binary media and job IDs.
- **Hide device and memory** removes device identity, memory capacity and system RAM from new exports and links. Review every export. Hiding them afterward cannot revoke earlier copies.
- A link and its QR code carry up to two receipts in a URL fragment. The viewer uses a fixed local parser with no telemetry, accounts or remote data lookup. Normal web hosting still receives requests for the page and its static assets. Browser history, extensions, link processors and anyone receiving a link may read the fragment. It is not encrypted or authenticated.
- Pasted links are parsed locally without fetching the URL. Comparisons imported into the panel are transient and do not enter the automatic run history. A QR code contains the complete shareable receipt, including fields not drawn on the card.
- **JSON** in the share panel uses `renderslip-capture/v1` for one or two runs. **Offline app JSON** uses `renderslip/v1` only for a checked, compatible single video. CSV snapshots follow chronological order. Each of its three millisecond timing columns has a different meaning. Reused or inconclusive runs have blank timing cells.

## 中文要点

用时取自同一次任务在服务器端开始和成功时的时间戳，包含执行中的加载、处理和保存，不含排队。多分支工作流的其他工作也可能占用这段时间。显存表示设备容量。计算每秒视频成本时，用执行秒数除以成片秒数。

从工作流读出的模型、步数、尺寸、帧数和时长都是线索。插帧、裁剪、分阶段采样或自定义缓存可能使推断失效。请核对实际输出。文件由用户自行选择，插件无法证明文件与任务的对应关系。读文件后会移除推断的帧率和帧数。

插件会在浏览器内存中接触服务器返回的原始历史和设备信息，只在标签页会话里保存固定结构的字段。浏览器恢复会话时可能恢复这些记录。分享链接的片段和二维码包含可读的全部分享字段，不能撤销或当作防伪凭证。查看页面时托管方会收到正常的静态资源请求。浏览器扩展或消息软件也可能读取链接，请只分享愿意公开的内容。
