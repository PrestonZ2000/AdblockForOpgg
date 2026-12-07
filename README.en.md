# AdblockForOpgg (Lightweight OP.GG Adblocker)

[简体中文](README.md) | **English**

A lightweight Chrome / Edge Manifest V3 extension scoped **exclusively to `op.gg` and its subdomains**. It blocks ad/tracking network requests before they fire, cleans up ad placeholders and anti-adblock overlays, and reduces memory & CPU usage while browsing OP.GG.

---

## Quick Setup with AI

Don't want to set it up manually? Copy the prompt below and send it to any AI coding assistant (e.g. Antigravity, Claude Code, Codex, Cursor, or Gemini CLI):

```text
Please help me deploy the "AdblockForOpgg" Chrome/Edge extension from https://github.com/PrestonZ2000/AdblockForOpgg on my computer:
1. Clone (or download and extract) the repository into a permanent, clean folder in my home directory (e.g. ~/AdblockForOpgg on macOS/Linux or %USERPROFILE%\AdblockForOpgg on Windows) so I won't accidentally delete it.
2. Verify that `extension/manifest.json`, `extension/rules.json`, `extension/service-worker.js`, `extension/content.js`, and `extension/anti-detection.js` exist and are valid.
3. Detect which Chromium browsers I have installed (Chrome or Edge) and give me the shortest step-by-step instructions (including the exact absolute path to the `extension` folder) to load it via Load unpacked, then remind me to refresh OP.GG and keep the folder in place.
Do not modify my existing browser profiles.
```

---

## Features

- **Native Network-Level Blocking**: Uses Manifest V3 `declarativeNetRequest` to block 20+ common ad, bidding, video ad, and analytics domains initiated by `op.gg`.
- **DOM Placeholder Cleanup**: Hides dynamically injected top, sidebar, in-feed, footer, promo banner, and video ad containers.
- **Anti-Adblock Countermeasures**: Neutralizes known anti-adblock detection timers in the page's `MAIN` world, removes "please allow ads" overlays (Chinese / English / Korean), and restores page scrolling.
- **Low Overhead (No Polling)**: Uses incremental `MutationObserver` batched with `requestAnimationFrame` to handle SPA navigation without interval polling.
- **One-Click Toggle**: Temporarily enable or pause from the toolbar popup (supports light & dark mode).

---

## Manual Installation

### Chrome

1. Download this repository as a ZIP: **[Download ZIP](https://github.com/PrestonZ2000/AdblockForOpgg/archive/refs/heads/main.zip)** and extract it to a permanent folder.
2. Open `chrome://extensions/`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the **`extension`** folder inside the extracted directory.
5. Refresh any open OP.GG tabs.

### Edge

1. Download and extract this repository to a permanent folder.
2. Open `edge://extensions/`.
3. Enable **Developer mode** on the left sidebar.
4. Click **Load unpacked**, select the **`extension`** folder, and refresh OP.GG.

---

## Repository Structure

```text
AdblockForOpgg/
├── extension/
│   ├── manifest.json       # Chrome/Edge Manifest V3 manifest
│   ├── rules.json          # declarativeNetRequest ad-blocking ruleset
│   ├── service-worker.js   # Background toggle state & ruleset sync
│   ├── anti-detection.js   # MAIN-world anti-adblock detection countermeasure
│   ├── content.js          # Incremental DOM ad & overlay cleaner
│   ├── popup.html          # Toolbar popup UI
│   ├── popup.css           # Popup styles (auto light/dark theme)
│   └── popup.js            # Popup toggle logic
├── LICENSE                 # MIT License
├── README.md               # Simplified Chinese README (default)
└── README.en.md            # English README
```

---

## Troubleshooting

- **Always refresh OP.GG after first install**: Ad requests fired prior to installation cannot be retroactively canceled.
- **False-positive hidden content**: Click the extension icon to pause temporarily and reload to verify.
- **New ad slots after OP.GG updates**: Inspect the outermost container or network domain via DevTools (F12) and open an issue so rules can be updated.

---

## Privacy & Security

- Scoped **strictly to `*://*.op.gg/*`** — never runs on any other site.
- Collects and uploads **zero data**; does not read match history or account details. Toggle state is stored locally in `chrome.storage.local`.

---

## License

[MIT](LICENSE)
