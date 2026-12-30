<p align="center">
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh"><strong>演示</strong></a> &thinsp;·&thinsp;
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#compare">对比</a> &thinsp;·&thinsp;
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#repeats">复测</a> &thinsp;·&thinsp;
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
    <img width="100%" alt="RenderSlip 在 ComfyUI 中自动记录用时。示例展示单次票根、参数对比和五次复测趋势。" src="docs/media/hero-zh-wide-light.webp">
  </picture>
</a>

**RenderSlip** 在 ComfyUI 侧栏记录每次执行。把一条结果设为基准，改完参数就能看到下次少用了多少时间。想知道通常要等多久，可以只换种子连跑几次，查看中位数和用时范围。

- **不用改工作流。** 无需接新节点、安装额外 Python 依赖、下载模型或注册账号。
- **看清实际执行。** 实时查看当前节点进度。含采样、仅处理、复用缓存和失败分开记录。
- **按需分享。** 图片和 Markdown 报告不带提示词、路径、种子、报错原文或媒体。分享前还可隐藏设备和内存。

<a id="install"></a>
## 安装

安装方式**三选一**。如果之前手动安装过，请确保只启用一份插件。

- **ComfyUI Manager**　在管理器搜索 [RenderSlip](https://registry.comfy.org/nodes/renderslip)，核对发布者 `a842869143-source`。使用 Comfy CLI 可执行 `comfy node install renderslip`。
- **ZIP**　如果管理器中还没有所需版本，可以[下载插件 ZIP](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/ComfyUI-RenderSlip.zip)，解压到 `ComfyUI/custom_nodes/`。
- **Git**　进入 `ComfyUI/custom_nodes/` 后执行下面的命令。

```sh
git clone https://github.com/a842869143-source/ComfyUI-RenderSlip.git
```

重启 ComfyUI，刷新浏览器，点击侧栏的票根图标。仓库已包含构建好的扩展，普通用户不需要 Node.js。

**没有模型也能试。** 在侧栏点「体验示例与对比」，或把「空图像」接到「保存图像」后运行两次。第一次新保存会标为「仅处理」，原样再跑如命中输出缓存，会标为「复用缓存」。

## 从一次运行到一组复测

<a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#repeats">
  <picture>
    <source media="(max-width: 660px), (min-width: 768px) and (max-width: 919px)" srcset="docs/media/sidebar-narrow-zh.webp">
    <img width="100%" alt="模拟数据。侧栏展示票根、复测用时曲线和两次执行的差异。" src="docs/media/sidebar-zh.webp">
  </picture>
</a>

1. **记录**　保持浏览器标签页打开，照常运行带保存节点的工作流。收起侧栏也能记录。单文件采样后点「核对输出」，可在本地读取实际尺寸和时长。
2. **对比**　点「设为基准 A」，下一次运行后点「与 A 对比」。默认只列差异，取消勾选可核对全部条件。也能粘贴朋友的单次分享链接。
3. **复测**　只换种子，保留相同参数和保存方式。「复测」按已记录条件分组，至少两次才显示统计。拖动曲线看每次用时，展开未分组记录可查看原因。
4. **分享**　单次和对比可复制链接、图片或 Markdown。整组可保存趋势图，或复制包含每次原始秒数的报告。示例使用模拟数据。

**想下次接着看？** 在「历史」搜索模型、设备或尺寸，按状态筛选，再导出 CSV 或整组 JSON。关闭标签页前请保存需要的记录。将 JSON 拖到[查看页](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh)的「打开票根」区域即可本地查看，不会把文件并入正在采集的记录。

**断网也能看。** 下载[单文件查看器](https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/RenderSlip-Viewer.html)，用 Chrome 打开，点「打开票根」选择 JSON。查看和导出图片都不用启动 ComfyUI。想让记录按设备和参数分组，导出 JSON 时请保留设备信息，分享图片时再隐藏。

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

符合条件的视频经用户核对后，可直接在 [RenderSlip 视频实测平台](https://a842869143-source.github.io/renderslip/?lang=zh) 打开。使用离线版时可另存专用 v1 JSON。两者都不会自动公开投稿。主站目前仅支持 Wan 2.2。其他版本或版本未知的结果仍可在插件内分享。

## 兼容性与反馈

已在 **ComfyUI v0.50.0、前端 1.62.3** 的独立 CPU 环境验证。[快速说明](docs/quickstart.md)包含目录结构和排查方法。[反馈识别问题](https://github.com/a842869143-source/ComfyUI-RenderSlip/issues/new?template=compatibility.yml)时只需提供节点类型和示意数字，请勿公开原始工作流和日志。

[参与开发](CONTRIBUTING.md) · [MIT 许可](LICENSE) · [第三方声明](NOTICE) · [构建与浏览器测试](https://github.com/a842869143-source/ComfyUI-RenderSlip/actions/workflows/pages.yml)
