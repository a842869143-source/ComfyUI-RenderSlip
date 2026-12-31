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

## Live view, comparisons and repeated runs

The live clock uses the browser's monotonic clock while the sidebar is open. Progress is for the **current node**. A node change clears the old step count. Closing the panel does not stop capture. A lost connection, a pause or clearing capture state discards in-flight observations. The live preview never supplies the elapsed value on a final receipt.

**A/B** shows the signed change in elapsed time relative to A. For two eligible sampling receipts it is `100 × (B − A) / A`. A negative value means B took less time. If the settings differ, treat the gap as descriptive. A status, media or file-count mismatch can prevent a direct time comparison. A pinned A uses one of the 30 slots, leaving up to 29 other receipts. Unpinning does not delete the record.

**Repeats** groups at least two single-output, successful sampling runs. Hardware must be visible and the model family, dimensions and steps must be known. Video needs an input type and duration. The comparison checks these fields for equality.

| Condition | Fields used for grouping |
| --- | --- |
| Output and model | Media kind, family, input task, width and height |
| Hardware | Device identifier, VRAM capacity and system RAM as recorded |
| Video | Duration, frame count and FPS, including whether a field is unknown |
| Execution | Steps, recognized sampler count and number of cached nodes |
| Evidence | Workflow estimate, file or manual source, and user check status |

Sort the times to find the median. With an even sample count, average the two central values. No outliers or warmups are automatically discarded. The chart is chronological and scaled to the observed range. Its dashed line marks the median. Select a point or use the arrow keys to inspect the exact time. The PNG has no embedded link. The Markdown report lists every time, oldest first.

Matching records can still use different checkpoints, node identities, drivers, prompts, seeds, queues or power limits. Repeat with the same graph and environment, change only the seed, and review cache behavior. The app cannot establish that one parameter caused the difference.

## Reading a session

**Timing.** The execution duration on the receipt is the reference. When ComfyUI supplies a valid `create_time`, queue wait ends at `execution_start` and is listed separately. One ordered `execution_cached` timestamp can split execution into two intervals. The first interval measures time until the report. It includes any other work that preceded that message. Missing and out-of-order markers stay unavailable.

The optional browser breakdown uses the active nodes in [ComfyUI progress messages](https://docs.comfy.org/development/comfyui-server/comms_messages) for the same prompt. A change in the active set closes the previous interval. Overlap gets a single interval, and idle or missing activity stays unassigned. Adjacent intervals in the same stage are combined. **By stage** adds these intervals. **Time order** preserves their sequence. The browser view is omitted when there are no usable observations, more than 1,024 changes, or the difference between the two clocks' elapsed times exceeds the larger of 250 ms and 15% of server duration. These are browser observations. They cannot establish GPU utilization or per-node GPU time. The breakdown stays in memory and disappears on refresh. Receipts, links and exported files omit it.

**History.** The time strip runs from oldest to newest within the filter. Sorting affects the list only. The total adds the complete execution duration of each sampled job, including loading and saving. Processing-only jobs, cache hits, stopped runs and unresolved cases remain separate. The total can differ from the elapsed wall time of a session. It excludes queue time and can include overlapping jobs. A chart mark opens the original receipt.

**Comparing groups.** Each input is grouped independently. On opening two files, the viewer looks for a pair with equal recorded conditions before falling back to another pair. Swapping exchanges the reference and comparison groups. Dots use one time scale, the vertical mark shows the median and ranges include every observation. The signed difference is the median of B minus the median of A. The percentage divides that difference by the median of A. Mixed image and video comparisons omit both. Overlap is descriptive. There is no hypothesis test or causal claim. Hardware differences remain flagged on a masked report.

**Batch planner.** Each group has three scenarios, using the observed minimum, median and maximum. For a fixed count, multiply by the duration. For a time limit, divide available milliseconds by each duration and round the count down. Cost uses the projected duration of those complete jobs times the chosen hourly rate. CNY and USD inputs stay independent. The planner assumes serial work under similar conditions, with no queue wait, failed jobs, provider billing increments or currency conversion. No rate is fetched or saved. The observed range cannot guarantee future completion times.

## Data and sharing

- Session storage holds up to 30 projected receipts and this tab's language, pause, hardware visibility and optional baseline selection. Browser session restoration may retain tab data. If storage is blocked, the extension falls back to memory. Clearing the plugin does not clear existing ComfyUI history, media, downloads, browser history or links already sent.
- The projection excludes prompt text, arbitrary workflow data, seed, raw hardware names, model file names, embedded raw error messages, timestamps, input and output paths, thumbnails, binary media and job IDs.
- **Hide device and memory** removes device identity, memory capacity and system RAM from new exports and links. Review every export. Hiding them afterward cannot revoke earlier copies.
- A single-run or two-run link and its QR code carry up to two receipts in a URL fragment. The viewer uses a fixed local parser with no telemetry, accounts or remote data lookup. Normal web hosting still receives requests for the page and its static assets. Browser history, extensions, link processors and anyone receiving a link may read the fragment. It is not encrypted or authenticated.
- Pasted links are parsed locally without fetching the URL. Comparisons imported into the panel are transient and do not enter the automatic run history. A QR code contains the complete shareable receipt, including fields not drawn on the card.
- **Group links** use `#g1=` with one canonical receipt and 1–29 additional millisecond values in newest-first order. Every entry must match the first in all fields except elapsed time. The link includes the device to allow independent grouping. Hiding it disables new group links. Earlier links, including an existing address bar URL, still contain their original fields. A group or comparison PNG contains pixels only and has no QR code.
- **Printable HTML** contains only projected values, with no script, external resources or raw JSON. It lists the selected jobs from oldest to newest. Group statistics are calculated on the original selection before masking. Groups with different hardware remain separate even when the labels are hidden. Use session JSON for re-import. The offline reader and a saved report are different files.
- **JSON** in the share panel uses `renderslip-capture/v1` for one or two runs. **Offline app JSON** uses `renderslip/v1` only for a checked, compatible single video. CSV snapshots follow chronological order. Each of its three millisecond timing columns has a different meaning. Reused or inconclusive runs have blank timing cells.
- **Session JSON** uses `renderslip-session/v1` with 1–30 compact receipts. A filter restricts which rows enter the export. CSV lists the oldest entry first. Session JSON stores the newest first to match the default sidebar. Display sorting does not change either order. Opened files have a separate, temporary selection. They never change the live baseline or get merged into capture history. A hidden hardware field cannot be reconstructed. These records stay out of new repeat groups.

## 中文要点

用时取自同一次任务在服务器端开始和成功时的时间戳，包含执行中的加载、处理和保存，不含排队。多分支工作流的其他工作也可能占用这段时间。显存表示设备容量。计算每秒视频成本时，用执行秒数除以成片秒数。

从工作流读出的模型、步数、尺寸、帧数和时长都是线索。插帧、裁剪、分阶段采样或自定义缓存可能使推断失效。请核对实际输出。文件由用户自行选择，插件无法证明文件与任务的对应关系。读文件后会移除推断的帧率和帧数。

插件会在浏览器内存中接触服务器返回的原始历史和设备信息，只在标签页会话里保存固定结构的字段。浏览器恢复会话时可能恢复这些记录。分享链接的片段和二维码包含可读的全部分享字段，不能撤销或当作防伪凭证。查看页面时托管方会收到正常的静态资源请求。浏览器扩展或消息软件也可能读取链接，请只分享愿意公开的内容。

侧栏计时器使用本机时钟，进度条只表示当前节点。最终票根依据服务器时间。固定的 A 占用 30 条记录中的一个位置。可比采样的变化率按 `100 × (B − A) / A` 计算，负值表示 B 用时更短。不同条件之间的差额只能描述现象。

「复测」只纳入单文件成功采样。模型系列、可见设备、尺寸和步数必须已知，视频还需输入类型和时长。按输出类型、模型、任务、设备和内存容量、尺寸、时长、帧数和帧率、采样步数、采样器数、缓存节点数、参数来源和核对状态分组。至少两次才展示统计。中位数按用时排序后取中间值，偶数次取中间两项的平均数。保留慢速记录和预热。图表按运行顺序绘制，纵轴为实际用时范围。相同的缓存数不能证明是同一批节点。

单次或双条票根使用 `renderslip-capture/v1`。整组记录使用 `renderslip-session/v1`，每份 1 至 30 条。CSV 最早在前，整组 JSON 最新在前，均不受显示排序影响。文件在本地只读预览，不会追加到自动采集的历史。隐藏设备后无法还原设备，也无法重新分组。复测 PNG 不带链接，Markdown 会列出每次用时。

**耗时明细与时间线**　服务端如有创建时间，可单列排队等待。缓存消息将执行时间分为消息前后两段，前一段也可能包含其他工作。浏览器用当前任务的活动节点状态估计阶段用时。并行只计一个区间，缺数据时标为未分配。偏差过大或信息不足时不估算。阶段明细不进入分享、导出和会话存储，刷新即清除。历史时间线只累加含采样任务的完整执行时间，包含执行中的加载和保存。并行运行时，合计可能超过实际经过的时间。

**组间对比与批量计划**　两份输入各自分组，优先选取条件一致的两组。用时差为 B 的中位数减 A 的中位数，变化率以 A 为分母。图像和视频之间不计算差值和百分比。用时范围有无重叠都无法说明因果或统计显著性。批量估算分别采用最快、中位数和最慢的实测用时。按分钟反推时只计能完成的整数个任务。费用按对应的任务用时与自填单价计算，未含排队、失败重试或平台计费取整，不换算汇率。

**分享边界**　复测链接 `#g1=` 包含同条件记录的完整首条信息和其余原始毫秒数，共 2 至 30 条。生成链接需要设备信息。勾选隐藏硬件后可分享脱敏图或 Markdown。之前生成的链接和地址栏原始网址仍然有效。HTML 报告先按原始条件分组、再隐藏设备，按最早到最新列出选中记录。报告不带脚本和原始 JSON，不能用于恢复会话。
