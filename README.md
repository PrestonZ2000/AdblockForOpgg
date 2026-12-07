# OP.GG 轻量去广告（AdblockForOpgg）

**简体中文** | [English](README.en.md)

一个只对 **`op.gg` 及其子域名**生效的轻量级 Chrome / Edge Manifest V3 扩展。在请求层拦截广告与追踪域名，同时清理页面广告占位与反广告拦截遮罩，显著降低浏览 OP.GG 时的内存与 CPU 占用。

---

## AI 一键自动部署提示词

如果你不熟悉 Git 或浏览器扩展安装，直接复制下面这段提示词发给任意 AI 编程助手（如 Antigravity、Claude Code、Codex、Cursor、Gemini CLI 等），让 AI 自动帮你部署：

```text
请帮我在本机部署 GitHub 仓库 https://github.com/PrestonZ2000/AdblockForOpgg 的 OP.GG 轻量去广告扩展：
1. 将该仓库克隆（或下载解压）到我用户目录下的一个长期固定文件夹中（例如 Windows 下放到 %USERPROFILE%\AdblockForOpgg，macOS/Linux 下放到 ~/AdblockForOpgg），避免放在临时目录被误删。
2. 检查并确认 `extension/manifest.json`、`extension/rules.json`、`extension/service-worker.js`、`extension/content.js` 和 `extension/anti-detection.js` 等文件完整有效。
3. 检测我电脑上安装了哪些浏览器（Chrome 或 Edge），给出最简短的加载步骤（直接附上 `extension` 文件夹的完整绝对路径），并提示我不要删除该文件夹，安装后刷新 OP.GG 页面即可生效。
注意：不要修改我现有的浏览器用户配置文件。
```

---

## 核心功能

- **网络层原生拦截**：通过 Manifest V3 `declarativeNetRequest` 在请求发出前拦截 20+ 常见广告、竞价、视频广告及统计域名（仅限 `op.gg` 发起的请求）。
- **DOM 广告位清理**：隐藏 OP.GG 动态生成的顶部、侧栏、信息流、页脚、会员横幅及视频广告占位。
- **反检测与遮罩清理**：在页面 `MAIN` 上下文拦截已知的反广告拦截检测计时器，自动清理「请允许广告」全屏遮罩并恢复页面滚动。
- **零轮询低开销**：使用增量 `MutationObserver` + `requestAnimationFrame` 批量处理 SPA 站内跳转，不使用定时轮询。
- **一键开关**：点击浏览器工具栏扩展图标可随时启用/暂停（支持浅色/深色系统主题自适应）。

---

## 手动安装方法

### Chrome

1. 点击下载仓库压缩包：**[下载 ZIP](https://github.com/PrestonZ2000/AdblockForOpgg/archive/refs/heads/main.zip)**，解压到一个长期保留的固定文件夹。
2. 在地址栏打开 `chrome://extensions/`。
3. 打开右上角的 **「开发者模式」** 开关。
4. 点击左上角 **「加载已解压的扩展程序」**，选择解压目录里的 **`extension`** 文件夹。
5. 刷新已打开的 OP.GG 页面即可生效。

### Edge

1. 下载并解压本仓库到固定文件夹。
2. 在地址栏打开 `edge://extensions/`。
3. 打开左侧的 **「开发人员模式」** 开关。
4. 点击 **「加载解压缩的扩展」**，选择 **`extension`** 文件夹并刷新 OP.GG。

---

## 目录结构

```text
AdblockForOpgg/
├── extension/
│   ├── manifest.json       # Chrome/Edge Manifest V3 清单
│   ├── rules.json          # declarativeNetRequest 网络层广告拦截规则
│   ├── service-worker.js   # 后台开关状态与规则集同步
│   ├── anti-detection.js   # MAIN 世界反广告拦截检测脚本
│   ├── content.js          # 增量 DOM 广告位与遮罩清理脚本
│   ├── popup.html          # 扩展弹窗界面
│   ├── popup.css           # 弹窗样式（自适应深浅色）
│   └── popup.js            # 弹窗开关逻辑
├── LICENSE                 # MIT 开源协议
├── README.md               # 简体中文说明文档（主页默认）
└── README.en.md            # English README
```

---

## 排查与常见问题

- **首次安装后务必刷新页面**：安装前已经发出的广告请求无法被追溯取消。
- **如果某处正常内容被误隐藏**：点击浏览器右上角扩展图标临时暂停开关，再刷新页面确认。
- **OP.GG 改版后出现新广告位**：可在开发者工具（F12）中复制新广告最外层元素的选择器或广告请求域名，提交 Issue 以便更新规则。

---

## 隐私与安全声明

- 扩展**仅限定在 `*://*.op.gg/*` 生效**，不触碰其他任何网站。
- 不收集、不上传任何个人或战绩数据，所有开关设置仅保存在浏览器本地 `chrome.storage.local`。

---

## 开源协议

[MIT](LICENSE)
