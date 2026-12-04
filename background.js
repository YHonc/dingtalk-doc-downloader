// Chrome 扩展后台服务

let creatingMarkdownDocument;

function ensureMarkdownDocument() {
  creatingMarkdownDocument ??= (async () => {
    const path = "assets/markdown-download.html";
    const contexts = await chrome.runtime.getContexts({
      contextTypes: ["OFFSCREEN_DOCUMENT"],
      documentUrls: [chrome.runtime.getURL(path)],
    });
    if (!contexts.length) {
      await chrome.offscreen.createDocument({
        url: path,
        reasons: ["BLOBS"],
        justification: "Create a local Markdown download from the current document.",
      });
    }
  })().finally(() => { creatingMarkdownDocument = undefined; });
  return creatingMarkdownDocument;
}

function waitForMarkdownDownload(id) {
  return new Promise((resolve, reject) => {
    function finish(callback, value) {
      chrome.downloads.onChanged.removeListener(onChanged);
      callback(value);
    }

    async function check() {
      try {
        const [item] = await chrome.downloads.search({ id });
        if (!item || item.state === "interrupted") {
          throw new Error(item?.error || "浏览器中断了 Markdown 下载");
        }
        if (item.state === "complete") finish(resolve, item.filename.split(/[\\/]/).pop());
      } catch (error) {
        finish(reject, error);
      }
    }

    function onChanged(change) {
      if (change.id === id && change.state) void check();
    }

    chrome.downloads.onChanged.addListener(onChanged);
    void check();
  });
}

async function saveMarkdown({ filename, markdown }) {
  await ensureMarkdownDocument();
  const url = await chrome.runtime.sendMessage({
    target: "markdown-offscreen", action: "create", markdown,
  });
  if (!url) throw new Error("未能创建 Markdown 文件");
  try {
    const id = await chrome.downloads.download({
      url, filename, saveAs: false, conflictAction: "uniquify",
    });
    return await waitForMarkdownDownload(id);
  } finally {
    await chrome.runtime.sendMessage({ target: "markdown-offscreen", action: "release", url })
      .catch(() => {});
  }
}

// 监听来自 content script 的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "xiaoyaoSaveMarkdown") {
    const origin = sender.origin;
    if (!sender.tab || sender.frameId !== 0 ||
        !["https://alidocs.dingtalk.com", "https://docs.dingtalk.com"].includes(origin) ||
        typeof request.markdown !== "string" || !request.markdown.trim() ||
        typeof request.filename !== "string" || !/^[^\\/:*?"<>|\x00-\x1f]+\.md$/i.test(request.filename)) {
      sendResponse({ error: "Markdown 下载请求无效" });
      return false;
    }
    saveMarkdown(request).then(
      filename => sendResponse({ filename }),
      error => sendResponse({ error: error.message }),
    );
    return true;
  }
  if (request.action === 'ping') {
    sendResponse({ status: 'ok' });
  } else if (request.action === 'closeExtension') {
    // 可以在这里处理关闭逻辑
  }
  return true;
});
