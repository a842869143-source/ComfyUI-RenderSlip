# Contributing

The quickest useful contribution is a small **synthetic graph** that demonstrates a missing field or a wrong classification. A report needs the node class names, relevant numeric inputs, expected status and ComfyUI versions. Replace identifying fields with invented values. Please keep raw workflows, prompts, error logs, private paths and generated media out of public issues.

## Local development

Use Node 24, npm and Chrome or Playwright Chromium. End users do not need these tools.

```sh
npm ci --ignore-scripts --no-fund --no-audit
npm run check
npm run e2e
```

Set `BROWSER_CHANNEL=chrome` to use an installed Chrome. If no supported browser is present, install a Playwright Chromium build with `npx playwright install chromium`. The browser fixture listens on loopback only and serves an explicit list of test assets.

- `src/collector.ts` pairs websocket starts with terminal events and reads matching history.
- `src/capture.ts` interprets only recognized classes, numeric inputs and output file shapes.
- `src/records.ts` defines the shared receipt projection and versioned links.
- `src/Panel.tsx`, `src/Ticket.tsx` and `src/Share.tsx` implement the bilingual interface.
- `src/analysis.ts` defines comparison and repeat eligibility. `src/journal.ts` holds search, sorting and session-file rules. Keep the on-screen fields and the group report aligned when changing them.
- `src/profile.ts` separates server markers from optional browser observations. Keep transient timings out of persisted and exported records.
- `src/overview.ts` and `src/report.ts` power the timeline and printable report. Keep HTML inert and test the offline reader after changing any embedded template.
- `src/duel.ts` keeps the two source files independent. `src/batch.ts` projects time and cost from complete repeat groups. `src/seriesLink.ts` encodes a single matching group and rejects incomplete links.
- `src/site.tsx` is the static viewer. `src/art.ts` draws cards on a local canvas.
- `web/renderslip.js` is the only file ComfyUI needs from the web build. Commit its regenerated version after edits. The build writes the web viewer under `dist/`.

When adding support for a node, include tests for fresh execution, caching, an ambiguous case and privacy. Leave uncertain values empty. Preserve old link field order. A new incompatible encoding needs a new prefix and a decoder for the old one.

`npm run build` also creates `release/RenderSlip-Viewer.html` and its `.sha256` file. `scripts/offline.mjs` embeds the built script, styles and licenses in the HTML. Its content security policy permits that exact script by hash. Ship these two files alongside the runtime ZIP and its `SHA256SUMS.txt`. Test the viewer from a `file:` URL with networking disabled.

`npm run format` formats project sources. `npm run package` builds and checks the runtime ZIP with Python 3.10+. After a build, `npm run gallery` recreates the README artwork from the running demo with Chrome and FFmpeg. Use the guide in [docs/testing.md](docs/testing.md) for a real ComfyUI smoke check.
