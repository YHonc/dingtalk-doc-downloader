# 钉钉文档下载

适用于 Ego 和支持 Manifest V3 的 Chromium 浏览器。打开钉钉文档后，可以下载当前文件，也可以勾选同目录文件批量导出。

## 安装

1. 在 GitHub 仓库点击 **Code → Download ZIP**，解压到一个固定目录。也可以克隆仓库。
2. 打开浏览器的扩展程序管理页。Chrome 和 Ego 可在地址栏输入 `chrome://extensions/`。
3. 打开 **开发者模式**，点击 **加载已解压的扩展程序**，选择包含 `manifest.json` 的目录。
4. 刷新已经打开的钉钉文档标签页。

## 使用

- **下载当前文件**。单击页面右下角的下载悬浮球，选择格式。再次单击可收起。长按悬浮球后可以拖动，松手即结束拖动，刷新后会记住位置。
- **批量下载**。打开悬浮球里的 **批量导出**，可勾选当前文件和同一直属目录里的条目。目录接口不可用时，插件会检查钉钉页面已经显示的目录条目，逐项核对所属目录。若只看到当前文件，可以展开钉钉的目录侧栏，再点 **重试**。
- **更改默认格式**。在浏览器右上角点 **钉钉文档下载** 扩展图标，可设置批量导出时钉钉文档的默认格式。

| 钉钉文件类型 | 支持格式 |
| --- | --- |
| 文档 | Markdown、DOCX、PDF |
| 电子表格 | XLSX |
| 白板、脑图 | JPG |
| 普通附件 | 原格式 |

当前页 Markdown 从已渲染的正文提取，完成后自动保存到浏览器的默认下载目录。切换标签页时可保留采集进度。若浏览器暂停渲染，切回文档后会自动继续。目录批量导出和其他格式使用钉钉的导出流程，需要选择本地保存目录。

Word、PDF 等格式和目录列表取决于钉钉账号的权限及服务状态。复杂组件、附件和嵌入内容在 Markdown 中可能无法完整呈现。多维表格和快捷方式暂不支持导出。

## 开发

仓库本身就是可加载的扩展目录，无需构建。悬浮球和设置位于 `assets/floating-export.*`、`assets/export-settings.*`。页面 Markdown 提取位于 `assets/page-markdown-local.js`，批量选择及钉钉导出逻辑位于 `assets/content-CpZ4ietR.js`。

## 来源和许可

本项目基于 dtsola 的 [小遥搜索钉钉导出工具 v1.0.4](https://github.com/dtsola/xiaoyaosearch-dingding-export-md/tree/v1.0.4) 修改。原始版权声明及完整 MIT 条款见 [LICENSE](LICENSE)。

随附样式所用的 [Tailwind CSS](licenses/tailwindcss.txt) 和 [daisyUI](licenses/daisyui.txt) 的许可证一并保留。
