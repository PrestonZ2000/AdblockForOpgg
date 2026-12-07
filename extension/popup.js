const checkbox = document.getElementById("enabled");
const status = document.getElementById("status");

function render(enabled) {
  checkbox.checked = enabled;
  status.textContent = enabled ? "已启用 · 广告请求将被拦截" : "已暂停";
}

chrome.storage.local.get({ enabled: true }).then(({ enabled }) => render(enabled));

checkbox.addEventListener("change", async () => {
  const enabled = checkbox.checked;
  await chrome.storage.local.set({ enabled });
  render(enabled);
});
