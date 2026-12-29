<p align="center">
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh"><strong>打开示例</strong></a> &ensp;·&ensp;
  <a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#compare">对比演示</a> &ensp;·&ensp;
  <a href="https://registry.comfy.org/nodes/renderslip">Comfy Registry</a> &ensp;·&ensp;
  <a href="https://github.com/a842869143-source/ComfyUI-RenderSlip/releases/latest/download/ComfyUI-RenderSlip.zip">下载插件</a> &ensp;·&ensp;
  <a href="README.md">English</a>
</p>

<a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh">
  <picture>
    <source media="(max-width: 660px) and (prefers-reduced-motion: reduce), (min-width: 768px) and (max-width: 919px) and (prefers-reduced-motion: reduce)" srcset="docs/media/hero-zh-narrow-still.webp">
    <source media="(max-width: 660px) and (prefers-color-scheme: dark), (min-width: 768px) and (max-width: 919px) and (prefers-color-scheme: dark)" srcset="docs/media/hero-zh-narrow-dark.webp">
    <source media="(max-width: 660px), (min-width: 768px) and (max-width: 919px)" srcset="docs/media/hero-zh-narrow-light.webp">
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/hero-zh-wide-still.webp">
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-zh-wide-dark.webp">
    <img width="100%" alt="RenderSlip 在 ComfyUI 中自动记录用时。示例展示单次票根和 20 步与 12 步的对比。" src="docs/media/hero-zh-wide-light.webp">
  </picture>
</a>

**RenderSlip** 在 ComfyUI 侧栏里加了一枚票根图标。照常运行工作流，就能看到执行用时、输出规格和缓存命中情况。可以把一条记录或两次对比发给朋友，对方用浏览器就能看。

- **无需改图。** 不用接新节点、装 Python 依赖、下载模型或注册账号。
- **识别缓存。** 原样重跑跳过采样时，不会把极短的用时算作一次新生成。
- **分享前可检查。** 不自动上传，票根不含提示词、路径、种子、报错原文或媒体。还可以隐藏设备与内存。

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

## 把一次运行变成可复测的对比

<a href="https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh#compare">
  <picture>
    <source media="(max-width: 660px), (min-width: 768px) and (max-width: 919px)" srcset="docs/media/sidebar-narrow-zh.webp">
    <img width="100%" alt="示例数据。ComfyUI 侧栏的票根、差异项和带二维码的分享预览。" src="docs/media/sidebar-zh.webp">
  </picture>
</a>

1. **运行。** 保持当前浏览器标签页打开，运行带保存视频或保存图像节点的工作流。收起侧栏也能记录。
2. **核对。** 检查实际输出。单次采样只保存一个结果时，可以选取本地文件读取尺寸和成片时长，也可以手动修订推断值。
3. **对比。** 从历史里选另一条，或粘贴朋友发来的单次分享链接。差异项优先显示。两次用时的差额不能单独证明某项改动带来了提速。
4. **分享。** 核对分享字段，按需隐藏设备。保存带二维码的 PNG、复制链接或导出 JSON。收到链接的人可以加入自己的结果，再发回一张双条对比卡。

图中数字仅供演示。侧栏的 **CSV** 可以一次带走当前标签页最近 30 条记录。含采样、仅处理、失败或中断前的用时各用一列，便于单独统计。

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

任务结束后，插件只向当前 ComfyUI 服务器查询**对应的单条历史**和设备信息。固定字段保存在标签页会话中。可在「设置」里暂停或清空，不会动到 ComfyUI 自己的历史和文件。

分享数值放在链接的 `#` 后，[静态查看页](https://a842869143-source.github.io/ComfyUI-RenderSlip/?lang=zh)在浏览器里解析。拥有链接、二维码或文件的人都能读取相应内容。票根由用户自报，可以编辑，适合作为复测线索。

符合条件的视频经用户核对后，可直接在 [RenderSlip 视频实测平台](https://a842869143-source.github.io/renderslip/?lang=zh) 打开。使用离线版时可另存专用 v1 JSON。两者都不会自动公开投稿。主站目前仅支持 Wan 2.2。其他版本或版本未知的结果仍可在插件内分享。请使用 v1.0.1 或更新版本进行这项版本核对。

## 兼容性与反馈

已在 **ComfyUI v0.50.0、前端 1.62.3** 的独立 CPU 环境验证。[快速说明](docs/quickstart.md)包含目录结构和排查方法。[反馈识别问题](https://github.com/a842869143-source/ComfyUI-RenderSlip/issues/new?template=compatibility.yml)时只需提供节点类型和示意数字，请勿公开原始工作流和日志。

[参与开发](CONTRIBUTING.md) · [MIT 许可](LICENSE) · [第三方声明](NOTICE) · [构建与浏览器测试](https://github.com/a842869143-source/ComfyUI-RenderSlip/actions/workflows/pages.yml)
