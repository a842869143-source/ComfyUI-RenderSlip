<p align="center">
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh"><strong>演示</strong></a> &thinsp;·&thinsp;
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#groups">组间对比</a> &thinsp;·&thinsp;
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#session">时间线</a> &thinsp;·&thinsp;
  <a href="https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/ComfyUI-RenderSlip.zip">下载 ZIP</a> &thinsp;·&thinsp;
  <a href="README.md">English</a>
</p>

<a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh">
  <picture>
    <source media="(max-width: 660px) and (prefers-reduced-motion: reduce), (min-width: 768px) and (max-width: 919px) and (prefers-reduced-motion: reduce)" srcset="docs/media/hero-zh-narrow-still.webp">
    <source media="(max-width: 660px) and (prefers-color-scheme: dark), (min-width: 768px) and (max-width: 919px) and (prefers-color-scheme: dark)" srcset="docs/media/hero-zh-narrow-dark.webp">
    <source media="(max-width: 660px), (min-width: 768px) and (max-width: 919px)" srcset="docs/media/hero-zh-narrow-light.webp">
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/hero-zh-wide-still.webp">
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-zh-wide-dark.webp">
    <img width="100%" alt="RenderSlip 在 ComfyUI 中自动记录用时。示例展示单次票根、参数差异、复测趋势和两组中位数。" src="docs/media/hero-zh-wide-light.webp">
  </picture>
</a>

**RenderSlip** 在 ComfyUI 侧栏给每次运行留一张票根。它把排队、实际执行和缓存命中分开，记录每次用时和参数。无需改工作流、接新节点、下载模型或注册账号。

**先试一个问题**　[把采样步数从 20 改到 30](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#groups)，两组各跑五次，中位数相差多少？点「交换两组」看看基准怎样影响百分比。页面使用模拟数据，打开自己的记录后在本地计算。

[安装](#install) · [单次对比](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#compare) · [复测与批量计划](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#repeats) · [离线查看器](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/RenderSlip-Viewer.html)

<a id="install"></a>
## 安装

使用 **1.2.1** 推荐从 GitHub 安装。只启用一个副本，更新前先确认原来用的是哪种方式。

- **ZIP**　[下载插件](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/ComfyUI-RenderSlip.zip)并解压到 `ComfyUI/custom_nodes/`。确认 `ComfyUI-RenderSlip/__init__.py` 只在一层插件目录内。
- **Git**　在 `ComfyUI/custom_nodes/` 下运行下方命令。已用 Git 安装的用户可在插件目录执行 `git pull --ff-only`。
- **Manager**　搜索 [RenderSlip](https://registry.comfy.org/nodes/renderslip)，核对发布者 `a842869143-source`。Comfy CLI 命令为 `comfy node install renderslip`。这两种方式安装 Registry 当前提供的版本，使用新功能前请核对版本号。

```sh
git clone https://github.com/a842869143-source/ComfyUI-RenderSlip.git
```

重启 ComfyUI，刷新浏览器，点击侧栏的票根图标。插件自带编译好的脚本，无需额外的 Python 包或 Node.js。

**没有模型也能试。** 点「体验示例与对比」，或把「空图像」接到「保存图像」后运行两次。第一次新保存会显示「仅处理」，原样再跑如命中输出缓存，会显示「复用缓存」。

## 看清每一次运行

<a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#session">
  <picture>
    <source media="(max-width: 660px), (min-width: 768px) and (max-width: 919px)" srcset="docs/media/sidebar-narrow-zh.webp">
    <img width="100%" alt="侧栏演示数据。核对执行票根，从时间线识别缓存和异常，查看分组复测。" src="docs/media/sidebar-zh.webp">
  </picture>
</a>

1. **记录和核对**　保持浏览器标签页打开，照常运行带保存节点的工作流。收起侧栏也能记录。保存单个采样结果后，点「核对输出」在本地读取实际尺寸和时长。
2. **找耗时环节**　展开「耗时明细」核对服务端计时，切换「按阶段」和「按顺序」查看浏览器观察到的区间。网络延迟会影响这些估计，无法由此推算精确 GPU 用时。刷新后只保留票根。
3. **筛选历史**　[时间线](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#session)按运行顺序排列。点柱子可回看票根，也可以用方向键移动、回车打开。只有含采样任务的用时计入合计。点「设为基准 A」可以对比下一次改动。
4. **计划下一批**　只换种子，每次保存一个结果。至少两次条件相符的采样会形成一组。打开「复测 → 批量计划」，输入任务数估时，或输入可用分钟反推能完成几次。可以填写人民币或美元小时单价。估算按串行执行，不含排队。

## 比较两组复测

<a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#groups">
  <picture>
    <source media="(max-width: 660px), (min-width: 768px) and (max-width: 919px)" srcset="docs/media/compare-narrow-zh.webp">
    <img width="100%" alt="两组各五次的示例。采样步数从 20 到 30，中位数从 264.5 秒变为 388.23 秒。" src="docs/media/compare-zh.webp">
  </picture>
</a>

[打开查看页](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#groups)并同时选取两份整组 JSON，或在一份记录旁粘贴另一组的复测链接。两份文件独立分组。即使设置完全相同，也能比较改动前后的两批数据。

- **读图**　圆点和菱形是各次用时，竖线标记中位数。先核对下方差异项，再解释变化。图像和视频放在一起时，界面不计算百分比。
- **分享**　打开大图，点想看的数字就能放大到原始尺寸。再点一次看全图，按 Esc 返回。可导出对比图或复制带原始秒数的 Markdown。复测链接含设备信息，启用隐藏硬件后可改发脱敏图或报告。已有链接仍保留原字段。
- **留档**　在「历史」筛选并导出。CSV 适合表格，整组 JSON 可继续分析，HTML 报告可以断网阅读和打印。导入文件不会并入正在采集的记录。关闭标签页前请保存需要的结果。

**想离线复测？** 用 Chrome 打开[单文件查看器](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/RenderSlip-Viewer.html)，选择「打开票根」。想让记录按原始条件分组，请给自己保留一份含硬件信息的 JSON，分享时再隐藏。

## 每条记录如何判断

| 证据 | 处理方式 |
| --- | --- |
| 已识别的采样器执行，单一输出分支保存了媒体 | 记录从 ComfyUI 开始执行到成功的用时，含执行中的加载和保存，不含排队。 |
| 保存了媒体，但未识别到采样器 | 只记处理用时。也可能是尚未适配的自定义采样器。 |
| 全部已识别的采样器或输出节点命中缓存 | 不计作新生成。 |
| 部分采样复用、多个保存分支、历史缺失 | 标为待核对，不分享，不填计时列。 |
| 内存不足、一般失败、中断 | 分别记录，仅展示停止前用时。 |

设备来自 ComfyUI 返回的第一个设备。显存一栏表示容量，无法反映本次峰值占用。支持常见原生节点，并适配了部分 WanVideoWrapper 和 VideoHelperSuite 字段。[判断方法与隐私说明](docs/method.md) · [测试边界](docs/testing.md)

## 数据放在哪里

任务结束后，插件只向当前 ComfyUI 服务器查询**对应的单条历史**和设备信息。每个标签页最多保存 30 条记录，固定基准占一个名额。可在「设置」里暂停或清空，不会动到 ComfyUI 自己的历史和文件。

分享数值放在链接的 `#` 后，[静态查看页](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh)在浏览器里解析。拥有链接、二维码或文件的人都能读取相应内容。票根由用户自报，可以编辑，适合作为复测线索。

符合条件的视频经用户核对后，可直接在 [RenderSlip 视频实测平台](https://a842869143-source.github.io/renderslip/?lang=zh) 打开。使用离线版时可另存专用 v1 JSON。两者都不会自动公开投稿。对于 Wan 系列，主站目前只接收明确为 2.2 的记录。其他 Wan 版本及版本未知的结果仍可在插件内分享。

## 兼容性与反馈

已在 **ComfyUI v0.50.0、前端 1.62.3** 的独立 CPU 环境验证。[快速说明](docs/quickstart.md)包含目录结构和排查方法。[反馈识别问题](https://github.com/a842869143-source/ComfyUI-RenderSlip/issues/new?template=compatibility.yml)时只需提供节点类型和示意数字，请勿公开原始工作流和日志。

[参与开发](CONTRIBUTING.md) · [MIT 许可](LICENSE) · [第三方声明](NOTICE) · [构建与浏览器测试](https://github.com/a842869143-source/ComfyUI-RenderSlip/actions/workflows/pages.yml)
