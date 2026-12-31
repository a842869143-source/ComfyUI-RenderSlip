# Release checks

## A real ComfyUI queue

The initial release was exercised on Windows in an isolated CPU-only installation of [ComfyUI v0.50.0](https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.50.0), frontend 1.62.3, Python 3.12 and a fresh Chrome profile. Templates and embedded help were unnecessary for this test. The extension loaded from its actual `custom_nodes` folder. The browser used the native ticket icon and submitted jobs through ComfyUI's queue.

| Input or change | Expected and observed receipt |
| --- | --- |
| Empty Image, Create Video, Save Video | Media export |
| Same job submitted again | Cache reused, no elapsed value |
| Empty Image, Save Image | Media export |
| Native KSampler with a CPU fixture, 4 steps, MP4 output | Sampling run |
| Same sampled job submitted again | Cache reused, no elapsed value |
| Change to 7 steps with cached upstream nodes | New sampling run |
| Raise a test runtime exception | Failed |
| Simulate an out-of-memory exception type | Out of memory |
| Simulate an interruption | Interrupted |

The test fixture provides a tiny untrained CPU filter to ComfyUI's own sampler and maps the latent result to display pixels. It is separate from this plugin. No trained checkpoint, GPU benchmark or real memory exhaustion was required. A browser file check and ffprobe both reported **320 × 192 and 2 seconds**. The H.264 test file contained 24 frames at 12 fps. The panel also survived unmounting, reopening, switching languages, selecting older results and previewing a share.

The [RenderSlip v0.4.0](https://github.com/a842869143-source/renderslip/releases/tag/v0.4.0) link decoder, validator and JSON importer were used locally against 46 device IDs × 4 model families × 5 input types. This checks serialization, not the performance of these devices. WanVideoWrapper and VideoHelperSuite field shapes were checked against upstream code and synthetic fixtures. The release did not run a large Wan, LTX, HunyuanVideo or MiniMax checkpoint.

## Version 1.0.1

The runtime ZIP was unpacked into a fresh ComfyUI base directory. The nine cases above passed again. Three more queued jobs passed synthetic model-name hints for Wan 2.1, Wan 2.2 and an unspecified Wan release through a local CPU fixture. Each produced its expected label. These are classification checks only.

Two isolated browser clients then interleaved eight jobs on one server with the panels closed. Each received only its own four results, in order. A simulated interruption on one side did not add a receipt on the other. The main app's decoder and file importer also accepted all 920 supported combinations after the patch, using only confirmed Wan 2.2 records for its Wan category.

## Version 1.1.0

The extension ran in a fresh offline ComfyUI v0.50.0 base directory with frontend 1.62.3, Python 3.12, CPU-only PyTorch and a separate Chrome profile. The test used an untrained CPU model fixture with the native KSampler. No public model was downloaded. The test node and synthetic inputs are excluded from the distributed ZIPs.

| Queue inputs, in order | Observed receipts |
| --- | --- |
| Save an empty image, repeat it unchanged, then save a video without a sampler | Media export, cache reuse, media export |
| Warm up the sampler and run three new seeds | Four sampling receipts. The first had a different cache count, the remaining three formed a repeat group. |
| Repeat the last seed, change the steps, then sample a video | Cache reuse and two sampling receipts |
| An intentional exception, a simulated memory error and an interruption | Three distinct stop states |

The GitHub and Registry runtime packages were checked separately. In each installation all 13 records survived a tab reload. Two browser clients then queued eight interleaved sampling jobs with different step counts. Each received only its own four new results. The browser played the synthetic MP4, checked the file locally and read 320 × 192 at two seconds. These tests establish capture behavior only. The CPU elapsed times are not GPU benchmarks.

Both the link decoder and JSON importer from RenderSlip v0.4.0 accepted all 920 supported device, model and input combinations. Hiding the device disabled the main-app handoff in every case. No physical GPU measurements are implied.

The automated tests also exercise pin retention at 30 entries, localized search, delayed history and image callbacks, chart navigation, raw chronological Markdown values, frozen CSV and session exports, exact PNG preview matching, local reopening and a viewer that makes no requests during import or comparison. An accessibility smoke test covers the shadow root and both viewer themes. The 260 px sidebar and 320 px viewer are checked for horizontal overflow.

### Offline viewer

Open `RenderSlip-Viewer.html` in Chrome with the network disconnected. Change languages, open a session JSON from **History**, choose **Repeats** and save a chart with the device hidden. The desktop file shares its JavaScript and CSS with the site. Its tests compare these resources, verify the embedded script hash, check the PNG dimensions and fail on any HTTP request during review. Links to documentation and other sites still need a connection.

## Versions 1.2.0 and 1.2.1

The GitHub runtime ZIP was loaded into an isolated offline ComfyUI v0.50.0 host with frontend 1.62.3 and CPU PyTorch. The test used a tiny, untrained fixture and repeated the 13 scenarios listed for 1.1.0. Only the fixture and the packaged extension were enabled. This checks the integration on a real queue. Timings from the fixture do not represent a GPU or a production model.

- On six sampled jobs, the displayed execution time, queue wait and cache marker intervals matched the corresponding server history. The browser trace identified an observed sampling interval. The cache-only rerun produced no new timing.
- Two clients ran four additional jobs each. Each tab received only its own receipts.
- A separate pass opened all 13 records in the offline reader. It checked the timeline, three-run repeat group, a masked printable report, CSV and PNG. Browser tests also cover two independent session files, group links, stale image exports, a 260 px shadow-root panel and a 320 px standalone viewer.
- Both RenderSlip v0.4.0 import paths accepted the same 920 synthetic combinations across 46 device identifiers, four model families and five task keys. Masked entries were unavailable for handoff. These checks do not exercise the physical devices.

The 1.2.1 preview tests also check that the control is visible without hover and sits outside the artwork. A Chrome touch emulation test opens the lower right detail of the chart, returns to fit, rotates to a short landscape viewport, then closes the dialog and verifies keyboard focus.

### Manual checks for the new views

1. Open [the sample history](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#session). Fourteen marks represent ten sampled jobs plus a cache hit, processing-only job, unresolved result and stopped job. Filter to sampling jobs. The total stays the same.
2. In [Groups](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#groups), compare the five-run medians of 264.5 s and 388.23 s. Swap the baseline. The difference changes sign and the percentage uses the new denominator. Hide hardware and check that the card and Markdown agree.
3. In [Repeats](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=en#repeats), open **Batch planner**. Ten runs at the illustrated median take 44 min 5 s. A 60-minute window fits 13 complete runs at that pace.
4. Export two sessions with hardware retained. Open them together and verify their counts stay separate even when the recorded conditions match. Reopen one session with hardware hidden. It should still be readable and explain why grouping is unavailable.

## Reproduce the smoke test without a checkpoint

1. Install the release in a disposable ComfyUI environment. Restart the server and refresh the browser.
2. Open the ticket icon. Use a new output prefix for a short test. Connect **Empty Image → Create Video → Save Video**. Set 320 × 192, batch size 24, 12 fps, MP4 and H.264 if those options are available.
3. Queue it once. Expect **Media export** and a 2-second workflow estimate. Queue it again unchanged. With the normal cache still intact, expect **Cache reused** and no new timing.
4. Change a parameter to force a fresh save. Use **Compare** and then **Share pair**. Scan the PNG or copy the link into a separate browser. Confirm the settings match.
5. Test **Pause capture**, then clear the receipts in **Settings**. The files and ComfyUI history should still exist.

For a model-backed workflow, include a recognized sampler and one saved output. Check a successful clip locally before sending the result to the main app. A repeated run with only the save path changed may reuse the sampler. Try a new seed to force fresh sampling.

## Automated coverage

Run `npm run check` and `npm run e2e` as described in [CONTRIBUTING.md](../CONTRIBUTING.md). These tests use a controlled event source. They cover timing evidence, cache decisions, device identification, redaction, interrupted requests, queue races, session retention, parser bounds, media correction, CSV separation, copy and download flows, clipboard-safe test doubles and responsive rendering.

A separate QR decoder checks the generated PNG against the original link. Browser tests execute the shipped JavaScript in a shadow root and check the static viewer in English and Chinese. Automated accessibility checks are a baseline and do not cover every assistive technology.
