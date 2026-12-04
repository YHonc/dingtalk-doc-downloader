"use strict";

const formatSelect = document.getElementById("document-format");
const status = document.getElementById("save-status");
formatSelect.disabled = true;
void chrome.storage.local.get({documentFormat: ".docx"}).then(({documentFormat}) => {
    if ([...formatSelect.options].some(option => option.value === documentFormat)) formatSelect.value = documentFormat;
    formatSelect.disabled = false;
}).catch(() => { status.textContent = "设置读取失败"; });

formatSelect.addEventListener("change", () => {
    const documentFormat = formatSelect.value;
    status.textContent = "";
    void chrome.storage.local.set({documentFormat}).then(() => {
        status.textContent = "已保存";
    }).catch(() => { status.textContent = "保存失败"; });
});
