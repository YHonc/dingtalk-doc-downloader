(() => {
    "use strict";

    const articleSelector = "article.body-editor-content";
    const virtualSelector = ":scope > [data-virtualize-id]";
    const leafSelector = "[data-cangjie-leaf-block]";
    const statusId = "xiaoyao-page-markdown-status";
    const headings = "h1,h2,h3,h4,h5,h6";
    let active = false;
    let downloadUrl;

    function clean(value) {
        return value.replace(/[\u200B-\u200D\u202A-\u202E\u2060-\u2064\uFEFF]/g, "");
    }

    function findArticle() {
        const documents = [document, ...Array.from(document.querySelectorAll("iframe"), frame => frame.contentDocument)];
        for (const doc of documents) {
            const article = doc?.querySelector(articleSelector);
            if (article?.getClientRects().length) return article;
        }
        return null;
    }

    function waitFor(check, timeout, onBackground) {
        return new Promise((resolve, reject) => {
            let remaining = timeout;
            let visibleSince = document.hidden ? null : performance.now();
            let timer;

            function finish(callback, value) {
                clearTimeout(timer);
                document.removeEventListener("visibilitychange", onVisibility);
                callback(value);
            }

            function poll() {
                try {
                    const result = check();
                    if (result) return finish(resolve, result);
                    if (visibleSince !== null && performance.now() - visibleSince >= remaining) {
                        return finish(resolve, null);
                    }
                    if (document.hidden) onBackground?.();
                    timer = setTimeout(poll, document.hidden ? 300 : 50);
                } catch (error) {
                    finish(reject, error);
                }
            }

            function onVisibility() {
                const now = performance.now();
                if (document.hidden) {
                    remaining -= now - (visibleSince ?? now);
                    visibleSince = null;
                } else {
                    visibleSince = now;
                }
                clearTimeout(timer);
                poll();
            }

            document.addEventListener("visibilitychange", onVisibility);
            poll();
        });
    }

    function inline(node, base = node.baseURI) {
        if (node.nodeType === 3) return clean(node.nodeValue);
        if (node.nodeType !== 1 || node.hidden || node.style.display === "none" || node.getAttribute("aria-hidden") === "true") return "";
        const tag = node.tagName.toUpperCase();
        if (["SCRIPT", "STYLE", "SVG", "BUTTON", "WBR", "IMG"].includes(tag)) return "";
        if (tag === "BR") return "\n";

        const content = [...node.childNodes].map(child => inline(child, base)).join("");
        if (!content.trim()) return content;
        if (tag === "CODE") {
            const tick = String.fromCharCode(96);
            const runs = content.match(new RegExp(tick + "+", "g")) || [];
            const fence = tick.repeat(Math.max(0, ...runs.map(run => run.length)) + 1);
            const padding = content.startsWith(tick) || content.endsWith(tick) ? " " : "";
            return fence + padding + content + padding + fence;
        }
        if (tag === "A" && node.hasAttribute("href")) {
            try {
                const href = new URL(node.getAttribute("href"), base);
                if (["http:", "https:", "mailto:"].includes(href.protocol)) {
                    return "[" + content.replace(/[\[\]]/g, "\\$&") + "](<" + href.href + ">)";
                }
            } catch {
                return content;
            }
        }
        const styled = content.replace(/^(\s*)(.*?)(\s*)$/s, (match, prefix, text, suffix) => {
            if (["B", "STRONG"].includes(tag) || /^(bold|[6-9]00)$/.test(node.style.fontWeight)) return prefix + "**" + text + "**" + suffix;
            if (["EM", "I"].includes(tag) || node.style.fontStyle === "italic") return prefix + "*" + text + "*" + suffix;
            if (["DEL", "S"].includes(tag) || node.style.textDecorationLine.includes("line-through")) return prefix + "~~" + text + "~~" + suffix;
            return match;
        });
        return styled;
    }

    function markdownTable(table, base = table.baseURI) {
        const rows = [...table.rows].map(row => [...row.cells]);
        if (!rows[0]?.length) return "";
        const cells = rows.map(row => row.map(cell => {
            const paragraphs = [...cell.querySelectorAll('[data-type="paragraph"]')];
            return (paragraphs.length ? paragraphs.map(p => inline(p, base).trim()).join("<br>") : inline(cell, base).trim()).replace(/\n/g, "<br>");
        }));
        if (rows.some(row => row.length !== rows[0].length || row.some(cell => cell.rowSpan !== 1 || cell.colSpan !== 1))) {
            const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
            return "<table>\n" + rows.map((row, i) => "<tr>" + row.map((cell, j) => {
                const tag = i === 0 ? "th" : "td";
                return "<" + tag + ' colspan="' + cell.colSpan + '" rowspan="' + cell.rowSpan + '">' +
                    escape(cells[i][j]).replaceAll("&lt;br&gt;", "<br>") + "</" + tag + ">";
            }).join("") + "</tr>").join("\n") + "\n</table>";
        }
        const line = row => "| " + row.map(value => value.replaceAll("|", "\\|")).join(" | ") + " |";
        return [line(cells[0]), line(cells[0].map(() => "---")), ...cells.slice(1).map(line)].join("\n");
    }

    function listMarker(element) {
        const label = clean(element.innerText).trimStart().split("\n")[0].trim();
        const ordinal = label.match(/^(\d+)[.、)）]$/);
        return ordinal ? ordinal[1] + ". " : "- ";
    }

    function markdownBlock(element) {
        const type = element.getAttribute("data-type") ?? "";
        const leaf = element.querySelector(leafSelector);
        const heading = element.matches(headings) ? element : type.startsWith("heading-") ? element.querySelector(headings) : null;
        if (heading) return "#".repeat(Number(heading.tagName[1])) + " " + inline(heading).trim();
        if (type === "table" && element.querySelector("table")) return markdownTable(element.querySelector("table"));
        if (type === "paragraph") return inline(element).trim();
        if (type === "list-group" || (!type && leaf?.getAttribute("data-type") === "paragraph")) {
            const paragraphs = [...element.querySelectorAll('[data-type="paragraph"]' + leafSelector)];
            return paragraphs.map((paragraph, i) => (i ? "  - " : listMarker(element)) + inline(paragraph).trim()).join("\n");
        }
        const pre = element.querySelector("pre");
        if (pre) {
            const fence = String.fromCharCode(96).repeat(3);
            return fence + "\n" + clean(pre.innerText).trimEnd() + "\n" + fence;
        }
        return inline(element).trim();
    }

    function readMountedBlocks(article) {
        const segments = [...article.querySelectorAll(virtualSelector)];
        const blocks = [];
        for (const segment of segments) {
            for (const element of segment.children) {
                const key = element.getAttribute("data-cangjie-key") ??
                    element.getAttribute("data-node-key") ??
                    element.querySelector(leafSelector)?.getAttribute("data-cangjie-key");
                const order = parseInt(key, 10);
                if (Number.isFinite(order) && element.getClientRects().length) blocks.push({key, order, element});
            }
        }
        return blocks;
    }

    function getScroller(article) {
        const doc = article.ownerDocument;
        let element = article.parentElement;
        while (element) {
            if (/^(auto|scroll|overlay)$/.test(doc.defaultView.getComputedStyle(element).overflowY)) return element;
            element = element.parentElement;
        }
        return doc.scrollingElement;
    }

    async function collectMarkdown(article, status) {
        const scroller = getScroller(article);
        const startPosition = scroller.scrollTop;
        const anchorStyle = scroller.style.getPropertyValue("overflow-anchor");
        const anchorPriority = scroller.style.getPropertyPriority("overflow-anchor");
        const view = article.ownerDocument.defaultView;
        const blocks = new Map();
        let previous = new Set();
        let previousEnd = null;
        let lastPosition = 0;
        let bottomHeight = null;
        let retried = false;
        let target = 0;
        const setProgress = () => {
            status.textContent = "正在读取页面正文，已收集 " + blocks.size + " 个内容块…";
        };
        const showBackgroundWait = () => {
            status.textContent = "正在等待正文渲染，已收集 " + blocks.size + " 个内容块。切回后会自动继续。";
        };
        const ensureArticle = () => {
            if (!article.isConnected) throw new Error("文档已切换，请重新打开扩展。");
        };
        // As tables render, their actual heights replace the editor's estimated heights.
        scroller.style.setProperty("overflow-anchor", "none", "important");
        try {
            while (true) {
                ensureArticle();
                const before = scroller.scrollTop;
                scroller.scrollTo({top: target, behavior: "instant"});
                if (document.hidden && scroller.scrollTop !== before) {
                    // Native scroll events may be deferred until the background tab renders a frame.
                    const scrollTarget = scroller === article.ownerDocument.scrollingElement ? article.ownerDocument : scroller;
                    scrollTarget.dispatchEvent(new view.Event("scroll"));
                }
                await new Promise(resolve => setTimeout(resolve, 140));
                const sample = await waitFor(() => {
                    ensureArticle();
                    const current = readMountedBlocks(article);
                    if (!current.length) return null;
                    const top = scroller === article.ownerDocument.scrollingElement ? 0 :
                        scroller.getBoundingClientRect().top + scroller.clientTop;
                    const bottom = top + scroller.clientHeight;
                    const first = current[0].element.getBoundingClientRect();
                    const last = current.at(-1).element.getBoundingClientRect();
                    if (first.top >= bottom || last.bottom <= top) return null;
                    const position = scroller.scrollTop;
                    // At a large table boundary the editor can replace all mounted blocks at once.
                    const contentStart = first.top - top + position;
                    const contentEnd = last.bottom - top + position;
                    const connects = previousEnd && current[0].order > previousEnd.order
                        && Math.abs(contentStart - previousEnd.position) <= 24;
                    if (previous.size && !connects && !current.some(block => previous.has(block.key))) return null;
                    const height = scroller.scrollHeight;
                    if (position + 2 < Math.min(target, height - scroller.clientHeight)) return null;
                    const trailingSpacer = current.at(-1).element.nextElementSibling;
                    const hasHiddenTail = trailingSpacer && !trailingSpacer.childElementCount
                        && !trailingSpacer.textContent.trim() && trailingSpacer.getBoundingClientRect().height > 4;
                    const atBottom = !hasHiddenTail && position + scroller.clientHeight >= height - 4;
                    if (target > lastPosition + 1 && position <= lastPosition + 1 && !atBottom) return null;
                    return {current, position, height, atBottom, contentEnd};
                }, 6500, showBackgroundWait);
                if (!sample) {
                    if (retried || (target > 0 && target - lastPosition <= 2)) {
                        throw new Error("有一段正文未渲染，无法确认导出完整。请重新点击「当前页 → Markdown」。");
                    }
                    retried = true;
                    target = lastPosition + (target - lastPosition) / 2;
                    continue;
                }
                retried = false;
                const {current, position, height, atBottom, contentEnd} = sample;
                lastPosition = position;
                previous = new Set(current.map(block => block.key));
                previousEnd = {order: current.at(-1).order, position: contentEnd};
                for (const {key, order, element} of current) {
                    const md = markdownBlock(element);
                    if (md && (!blocks.has(key) || md.length > blocks.get(key).md.length)) {
                        const isList = /^- |^\d+\. /.test(md);
                        blocks.set(key, {order, md, isList});
                    }
                }
                setProgress();
                if (atBottom && bottomHeight === height) {
                    const ordered = [...blocks.values()].sort((a, b) => a.order - b.order);
                    if (!ordered.length) throw new Error("未读取到可导出的正文。");
                    return ordered.map((block, i) => (i === 0 ? "" : block.isList && ordered[i - 1].isList ? "\n" : "\n\n") + block.md).join("") + "\n";
                }
                bottomHeight = atBottom ? height : null;
                target = position + Math.max(1, Math.floor(scroller.clientHeight * 0.53));
            }
        } finally {
            if (scroller.isConnected) scroller.scrollTo({top: startPosition, behavior: "instant"});
            if (anchorStyle) scroller.style.setProperty("overflow-anchor", anchorStyle, anchorPriority);
            else scroller.style.removeProperty("overflow-anchor");
        }
    }

    function fileName(article) {
        const title = article.ownerDocument.title || document.title;
        return (clean(title).split(/\s*[·|-]\s*钉钉文档/)[0].trim().replace(/[\\/:*?"<>|\x00-\x1F]/g, "_").slice(0, 100) || "钉钉文档") + ".md";
    }

    function copiedBlocks(container, base) {
        const blocks = [];
        let paragraph = "";
        const flush = () => {
            if (paragraph.trim()) blocks.push(paragraph.trim());
            paragraph = "";
        };
        for (const node of container.childNodes) {
            const tag = node.tagName;
            if (node.hidden || node.style?.display === "none" || node.getAttribute?.("aria-hidden") === "true") continue;
            if (/^H[1-6]$/.test(tag)) {
                flush();
                blocks.push("#".repeat(Number(tag[1])) + " " + inline(node, base).trim());
            } else if (tag === "TABLE") {
                flush();
                blocks.push(markdownTable(node, base));
            } else if (tag === "OL" || tag === "UL") {
                flush();
                const start = tag === "OL" ? node.start : 0;
                const items = [...node.children].filter(item => item.tagName === "LI").map((item, index) => {
                    const prefix = tag === "OL" ? (start + index) + ". " : "- ";
                    const lines = copiedBlocks(item, base).join("\n\n").split("\n");
                    return prefix + lines[0] + lines.slice(1).map(line => "\n" + " ".repeat(prefix.length) + line).join("");
                });
                blocks.push(items.join("\n"));
            } else if (["ARTICLE", "SECTION", "DIV", "P", "BLOCKQUOTE", "PRE"].includes(tag)) {
                flush();
                if (tag === "BLOCKQUOTE") {
                    blocks.push(copiedBlocks(node, base).join("\n\n").split("\n").map(line => "> " + line).join("\n"));
                } else if (tag === "PRE") {
                    const code = clean(node.textContent).trimEnd();
                    const tick = String.fromCharCode(96);
                    const runs = code.match(new RegExp(tick + "+", "g")) || [];
                    const fence = tick.repeat(Math.max(2, ...runs.map(run => run.length)) + 1);
                    blocks.push(fence + "\n" + code + "\n" + fence);
                } else {
                    blocks.push(...copiedBlocks(node, base));
                }
            } else {
                paragraph += inline(node, base);
            }
        }
        flush();
        return blocks.filter(Boolean);
    }

    function clipboardMarkdown(clipboard, base) {
        const text = clean(clipboard.getData("text/plain")).trim();
        const html = clipboard.getData("text/html");
        if (!html) return text;
        const template = document.createElement("template");
        template.innerHTML = html;
        return copiedBlocks(template.content, base).join("\n\n") || text;
    }

    function showSaveControl(status, markdown, name, message) {
        const blob = new Blob([markdown], {type: "text/markdown;charset=utf-8"});
        downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.className = "dddd-link";
        link.href = downloadUrl;
        link.download = name;
        link.textContent = "保存 Markdown";
        status.replaceChildren(message, " ", link);
    }

    async function saveMarkdown(status, markdown, filename) {
        status.textContent = "正在保存 Markdown…";
        try {
            const result = await chrome.runtime.sendMessage({
                action: "xiaoyaoSaveMarkdown", markdown, filename
            });
            if (!result?.filename) throw new Error(result?.error || "浏览器未确认保存");
            status.textContent = "已保存 " + result.filename;
        } catch (error) {
            const reason = error instanceof Error ? error.message : "浏览器未确认保存";
            showSaveControl(status, markdown, filename, "自动保存失败（" + reason + "）。");
        }
    }

    function showClipboardExport(status, article, message) {
        const instructions = document.createElement("div");
        instructions.textContent = message + " 也可以复制所需正文，再粘贴到这里。";
        const input = document.createElement("textarea");
        input.rows = 2;
        input.placeholder = "在此粘贴正文（Ctrl+V）";
        input.setAttribute("aria-label", "粘贴已复制的文档正文");
        input.style.cssText = "width:100%;margin-top:6px;padding:6px;border:1px solid #aaa;border-radius:4px";
        input.addEventListener("paste", event => {
            if (!event.isTrusted || !event.clipboardData) return;
            event.preventDefault();
            if (!article.isConnected) {
                status.textContent = "文档已切换，请重新打开扩展。";
                return;
            }
            const markdown = clipboardMarkdown(event.clipboardData, article.baseURI);
            if (!markdown) {
                instructions.textContent = "剪贴板没有可导出的正文。请在文档里复制文本后再粘贴。";
                return;
            }
            void saveMarkdown(status, markdown + "\n", fileName(article).replace(/\.md$/, "-选段.md"));
        });
        status.replaceChildren(instructions, input);
        input.focus();
    }

    async function start(button, status = button.nextElementSibling) {
        if (active) return;
        if (!status || (status === button.nextElementSibling && status.id !== statusId)) {
            status = document.createElement("div");
            status.id = statusId;
            status.setAttribute("role", "status");
            status.style.cssText = "font-size:12px;margin:0 0 10px;color:#424245;overflow-wrap:anywhere";
            button.after(status);
        }
        if (downloadUrl) {
            URL.revokeObjectURL(downloadUrl);
            downloadUrl = undefined;
        }
        active = true;
        button.disabled = true;
        status.textContent = "正在定位当前文档正文…";
        let article;
        try {
            article = await waitFor(findArticle, 8000);
            if (!article) throw new Error("请先打开要提取的钉钉在线文档正文。");
            const markdown = await collectMarkdown(article, status);
            await saveMarkdown(status, markdown, fileName(article));
        } catch (error) {
            const message = error instanceof Error ? error.message : "页面正文提取失败。";
            if (article?.isConnected) showClipboardExport(status, article, message);
            else status.textContent = message;
        } finally {
            button.disabled = false;
            active = false;
        }
    }

    globalThis.xiaoyaoPageMarkdown = { start, canRead: () => Boolean(findArticle()) };
})();
