(() => {
  "use strict";

  const STYLE_ID = "opgg-light-adblock-style";
  const ANTI_AD_ATTRIBUTE = "data-opgg-anti-adblock-cleaner";
  const AD_SELECTOR = [
    "[data-ad-unit]",
    "[data-adunit]",
    "[data-ad-slot]",
    "[id^='google_ads_']",
    "[id^='div-gpt-ad']",
    "[class~='adsbygoogle']",
    "[class*='ad-container']",
    "[class*='ad_container']",
    "[class*='ad-wrapper']",
    "[class*='ad_wrapper']",
    "[class*='side-ads']",
    "iframe[src*='doubleclick.net']",
    "iframe[src*='googlesyndication.com']",
    "iframe[src*='vntsm.com']",
    "[data-opgg-ad-cleaner='true']",
    `[${ANTI_AD_ATTRIBUTE}="true"]`
  ].join(",");

  const CSS = `
    ${AD_SELECTOR} { display: none !important; visibility: hidden !important; }
    [data-opgg-beer-takeover="true"]:has(.title:first-child) {
      min-height: 0 !important;
    }
    html[data-opgg-scroll-unlocked="true"],
    body[data-opgg-scroll-unlocked="true"] {
      overflow: auto !important;
      padding-right: 0 !important;
    }
  `;

  let enabled = true;
  let observer = null;
  let queued = new Set();
  let frame = 0;

  function installStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);
  }

  function removeStyle() {
    document.getElementById(STYLE_ID)?.remove();
    document.querySelectorAll("[data-opgg-ad-cleaner='true']").forEach((node) => {
      node.removeAttribute("data-opgg-ad-cleaner");
    });
    document.querySelectorAll(`[${ANTI_AD_ATTRIBUTE}="true"]`).forEach((node) => {
      node.removeAttribute(ANTI_AD_ATTRIBUTE);
    });
    document.documentElement.removeAttribute("data-opgg-scroll-unlocked");
    document.body?.removeAttribute("data-opgg-scroll-unlocked");
  }

  const ANTI_AD_PHRASES = [
    "请允许在我们的网站上展示广告",
    "您似乎使用了广告拦截器",
    "允许广告",
    "please allow ads",
    "allow ads on our site",
    "you seem to be using an ad blocker",
    "ad blocker detected",
    "adblocker detected",
    "광고 차단",
    "광고를 허용"
  ];

  function hasAntiAdText(value) {
    const text = value.replace(/\s+/g, " ").trim().toLowerCase();
    return ANTI_AD_PHRASES.some((phrase) => text.includes(phrase));
  }

  function findOverlay(start) {
    let current = start;
    let fixedCandidate = null;
    let dialogCandidate = null;

    for (let depth = 0; current && depth < 10; depth++, current = current.parentElement) {
      if (current === document.body || current === document.documentElement) break;
      const style = getComputedStyle(current);
      const rect = current.getBoundingClientRect();
      const isDialog = current.getAttribute("role") === "dialog" ||
        current.getAttribute("aria-modal") === "true";
      if (isDialog) dialogCandidate = current;
      if (style.position === "fixed" && rect.width > 280 && rect.height > 140) {
        fixedCandidate = current;
        if (rect.width >= innerWidth * 0.85 && rect.height >= innerHeight * 0.7) break;
      }
    }
    return fixedCandidate || dialogCandidate;
  }

  function cleanAntiAdblock(root) {
    if (!(root instanceof Element || root instanceof Document)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let textNode;
    let visited = 0;

    while ((textNode = walker.nextNode()) && visited++ < 3000) {
      if (!hasAntiAdText(textNode.nodeValue || "")) continue;
      const overlay = findOverlay(textNode.parentElement);
      if (!overlay) continue;
      overlay.setAttribute(ANTI_AD_ATTRIBUTE, "true");
      document.documentElement.setAttribute("data-opgg-scroll-unlocked", "true");
      document.body?.setAttribute("data-opgg-scroll-unlocked", "true");
      break;
    }
  }

  function markAdFrames(root) {
    if (!(root instanceof Element || root instanceof Document)) return;

    const titles = [];
    if (root instanceof Element && root.matches(".title")) titles.push(root);
    root.querySelectorAll?.(".title").forEach((node) => titles.push(node));

    for (const title of titles) {
      if (title.textContent?.trim().toUpperCase() !== "ADVERTISEMENT") continue;
      const header = title.parentElement;
      const container = header?.parentElement;
      if (container) container.dataset.opggAdCleaner = "true";
    }

    const premiumLinks = [];
    const linkSelector = "a[href*='member.op.gg/membership'][href*='banner_frame']";
    if (root instanceof Element && root.matches(linkSelector)) premiumLinks.push(root);
    root.querySelectorAll?.(linkSelector).forEach((node) => premiumLinks.push(node));
    for (const link of premiumLinks) {
      const container = link.parentElement?.parentElement;
      if (container) container.dataset.opggAdCleaner = "true";
    }
    cleanAntiAdblock(root);
  }

  function flush() {
    frame = 0;
    const batch = queued;
    queued = new Set();
    for (const node of batch) markAdFrames(node);
  }

  function queue(node) {
    if (!(node instanceof Element)) return;
    queued.add(node);
    if (!frame) frame = requestAnimationFrame(flush);
  }

  function start() {
    if (!enabled || observer) return;
    installStyle();
    markAdFrames(document);
    observer = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) queue(node);
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    document.dispatchEvent(new CustomEvent("opgg-light-adblock-state", { detail: true }));
  }

  function stop() {
    observer?.disconnect();
    observer = null;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    queued.clear();
    removeStyle();
    document.dispatchEvent(new CustomEvent("opgg-light-adblock-state", { detail: false }));
  }

  chrome.storage.local.get({ enabled: true }).then((state) => {
    enabled = state.enabled;
    if (enabled) start();
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes.enabled) return;
    enabled = changes.enabled.newValue;
    if (enabled) start(); else stop();
  });
})();
