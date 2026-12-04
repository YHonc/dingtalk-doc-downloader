"use strict";

const markdownUrls = new Set();

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.target !== "markdown-offscreen" || sender.id !== chrome.runtime.id || sender.tab) return;

    if (request.action === "create") {
        const file = new Blob([request.markdown], {type: "text/markdown;charset=utf-8"});
        const url = URL.createObjectURL(file);
        markdownUrls.add(url);
        sendResponse(url);
    } else if (request.action === "release" && markdownUrls.delete(request.url)) {
        URL.revokeObjectURL(request.url);
        sendResponse(true);
    }
});
