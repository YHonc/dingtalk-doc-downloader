(() => {
    "use strict";

    const bridge = globalThis.xiaoyaoExportBridge;
    const markdown = globalThis.xiaoyaoPageMarkdown;
    if (!bridge || !markdown || document.getElementById("xy-floating-export")) return;

    const labels = new Map([
        [".md", "Markdown"], [".docx", "DOCX"], [".pdf", "PDF"],
        [".xlsx", "XLSX"], [".jpg", "JPG"], ["", "原文件"],
    ]);
    const edge = 12;
    const holdDelay = 280;
    const clickSlop = 6;
    const positionKey = "floatingExportPosition";
    let savedPosition;
    let position;
    let gesture;
    let suppressClick = false;
    let route;
    let entry;
    let entryRequest;
    let pending = false;
    let batchMounted = false;

    const root = document.createElement("div");
    root.id = "xy-floating-export";
    root.hidden = true;
    root.innerHTML = '<button type="button" class="xy-export-ball" aria-label="钉钉文档下载" title="钉钉文档下载" aria-expanded="false" aria-controls="xy-export-panel"><span aria-hidden="true" class="xy-export-icon"></span></button>' +
        '<section id="xy-export-panel" class="xy-export-panel" aria-labelledby="xy-export-title" hidden>' +
        '<header><h2 id="xy-export-title">钉钉文档下载</h2></header>' +
        '<div class="xy-export-formats" aria-label="导出当前文件"></div>' +
        '<div class="xy-export-status" role="status" aria-live="polite"></div>' +
        '<button type="button" class="xy-export-batch" aria-expanded="false" aria-controls="xy-export-batch">批量导出<span aria-hidden="true">›</span></button>' +
        '<div id="xy-export-batch" class="my-dingdocdownloader ddddddoc-root xy-export-batch-body" hidden></div></section>';
    document.body.append(root);

    const ball = root.querySelector(".xy-export-ball");
    const panel = root.querySelector(".xy-export-panel");
    const formats = root.querySelector(".xy-export-formats");
    const status = root.querySelector(".xy-export-status");
    const batch = root.querySelector(".xy-export-batch");
    const batchBody = root.querySelector(".xy-export-batch-body");
    const resize = new ResizeObserver(positionPanel);
    resize.observe(panel);

    function clamp(value, min, max) {
        return Math.min(Math.max(min, max), Math.max(min, value));
    }

    function placeBall(point) {
        const width = ball.offsetWidth || 48;
        const height = ball.offsetHeight || 48;
        position = {
            x: clamp(point?.x ?? innerWidth - width - 22, edge, innerWidth - width - edge),
            y: clamp(point?.y ?? innerHeight - height - 72, edge, innerHeight - height - edge),
        };
        root.style.left = position.x + "px";
        root.style.top = position.y + "px";
        positionPanel();
    }

    function positionPanel() {
        if (!position || panel.hidden) return;
        const gap = 9;
        const below = innerHeight - position.y - ball.offsetHeight - edge - gap;
        const above = position.y - edge - gap;
        const opensUp = above >= below;
        panel.style.maxHeight = Math.max(72, opensUp ? above : below) + "px";
        const left = clamp(position.x + ball.offsetWidth - panel.offsetWidth, edge, innerWidth - panel.offsetWidth - edge);
        panel.style.left = left - position.x + "px";
        panel.style.top = (opensUp ? -panel.offsetHeight - gap : ball.offsetHeight + gap) + "px";
    }

    function savePosition() {
        savedPosition = {...position};
        void chrome.storage.local.set({[positionKey]: savedPosition}).catch(() => {});
    }

    function togglePanel(open) {
        panel.hidden = !open;
        ball.setAttribute("aria-expanded", String(open));
        if (open) {
            syncRoute();
            renderFormats();
            loadEntry();
            positionPanel();
        }
    }

    function toggleBatch(open) {
        batchBody.hidden = !open;
        batch.setAttribute("aria-expanded", String(open));
        if (open && !batchMounted) {
            bridge.mountBatch(batchBody);
            batchMounted = true;
        }
        positionPanel();
    }

    function syncRoute() {
        const path = location.pathname;
        if (route !== path) {
            route = path;
            entry = undefined;
            entryRequest = undefined;
            toggleBatch(false);
            batchBody.replaceChildren();
            batchMounted = false;
            if (!pending) status.replaceChildren();
            renderFormats();
        }
        root.hidden = !/^\/i\/(?:nodes\/[^/]+|desktop\/(?:folders|my-space)|spaces\/[^/]+)/.test(path);
    }

    function loadEntry() {
        const node = route.match(/^\/i\/nodes\/([^/]+)/)?.[1];
        if (!node || entryRequest) return;
        const request = bridge.readCurrentEntry(node);
        entryRequest = request;
        request.then(data => {
            if (entryRequest !== request) return;
            entry = data;
            renderFormats();
        }).catch(error => {
            if (entryRequest !== request) return;
            entryRequest = undefined;
            if (!markdown.canRead() && !pending) {
                status.textContent = "读取文件类型失败，可重新展开重试。";
            }
            console.debug("钉钉导出：读取文件类型失败", error);
        });
    }

    function renderFormats() {
        const supported = bridge.formatsForEntry(entry);
        const isDocument = entry?.extension === "adoc" || markdown.canRead();
        const available = isDocument ? [".md", ...supported] : supported;
        formats.hidden = !available.length;
        const current = [...formats.querySelectorAll("button")].map(button => button.value);
        if (available.join("|") === current.join("|") && available.length === current.length) {
            formats.querySelectorAll("button").forEach(button => { button.disabled = pending; });
            return;
        }
        formats.replaceChildren(...available.map(format => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "xy-export-format";
            button.value = format;
            button.textContent = labels.get(format);
            button.disabled = pending;
            button.addEventListener("click", () => void exportFormat(button, format));
            return button;
        }));
    }

    async function exportFormat(button, format) {
        if (pending) return;
        pending = true;
        root.dataset.exportState = "working";
        if (format !== ".md") status.textContent = "选择保存目录…";
        try {
            if (format === ".md") {
                const job = markdown.start(button, status);
                renderFormats();
                await job;
            } else {
                const job = bridge.exportCurrentEntry(entry, format, percent => {
                    status.textContent = "正在导出 " + labels.get(format) + " · " + percent + "%";
                });
                renderFormats();
                status.textContent = "已保存 " + await job;
            }
        } catch (error) {
            status.textContent = error.name === "AbortError" ? "已取消" : "导出失败：" + error.message;
        } finally {
            pending = false;
            root.dataset.exportState = status.textContent.startsWith("已保存 ") ? "complete" : "";
            renderFormats();
        }
    }

    ball.addEventListener("pointerdown", event => {
        if (gesture || !event.isPrimary || event.button !== 0) return;
        suppressClick = false;
        gesture = {id: event.pointerId, x: event.clientX, y: event.clientY, start: {...position}, held: false, moved: false, cancelled: false};
        gesture.timer = setTimeout(() => {
            gesture.held = true;
            root.dataset.dragging = "true";
        }, holdDelay);
        ball.setPointerCapture(event.pointerId);
    });
    ball.addEventListener("pointermove", event => {
        if (gesture?.id !== event.pointerId) return;
        if (!(event.buttons & 1)) {
            endGesture(event, true);
            return;
        }
        const dx = event.clientX - gesture.x;
        const dy = event.clientY - gesture.y;
        if (!gesture.held) {
            if (Math.hypot(dx, dy) > clickSlop) {
                clearTimeout(gesture.timer);
                gesture.cancelled = true;
            }
            return;
        }
        gesture.moved = true;
        placeBall({x: gesture.start.x + dx, y: gesture.start.y + dy});
    });
    function endGesture(event, cancelled = false) {
        if (!gesture || (event?.pointerId != null && event.pointerId !== gesture.id)) return;
        const {id, timer, held, moved, cancelled: cancelledGesture} = gesture;
        gesture = undefined;
        clearTimeout(timer);
        suppressClick = cancelled || held || cancelledGesture;
        if (moved) savePosition();
        delete root.dataset.dragging;
        if (ball.hasPointerCapture(id)) ball.releasePointerCapture(id);
    }
    window.addEventListener("pointerup", endGesture, true);
    window.addEventListener("pointercancel", event => endGesture(event, true), true);
    ball.addEventListener("lostpointercapture", event => endGesture(event, true));
    window.addEventListener("blur", () => endGesture(null, true));
    ball.addEventListener("click", event => {
        if (suppressClick && event.detail !== 0) {
            suppressClick = false;
            return;
        }
        togglePanel(panel.hidden);
    });
    root.addEventListener("keydown", event => {
        if (event.key === "Escape" && !panel.hidden) {
            event.stopPropagation();
            togglePanel(false);
            ball.focus();
        }
    });
    batch.addEventListener("click", () => toggleBatch(batchBody.hidden));
    window.addEventListener("resize", () => placeBall(savedPosition));
    window.addEventListener("popstate", syncRoute);
    window.navigation?.addEventListener("navigatesuccess", syncRoute);

    syncRoute();
    placeBall();
    void chrome.storage.local.get(positionKey).then(storage => {
        const point = storage[positionKey];
        if (!savedPosition && Number.isFinite(point?.x) && Number.isFinite(point?.y)) {
            savedPosition = point;
            placeBall(savedPosition);
        }
    }).catch(() => {});
})();
