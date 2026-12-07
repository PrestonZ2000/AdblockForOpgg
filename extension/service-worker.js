const RULESET_ID = "opgg_ads";

async function syncRuleset() {
  const { enabled = true } = await chrome.storage.local.get("enabled");
  await chrome.declarativeNetRequest.updateEnabledRulesets({
    enableRulesetIds: enabled ? [RULESET_ID] : [],
    disableRulesetIds: enabled ? [] : [RULESET_ID]
  });
}

chrome.runtime.onInstalled.addListener(async () => {
  const current = await chrome.storage.local.get("enabled");
  if (typeof current.enabled !== "boolean") {
    await chrome.storage.local.set({ enabled: true });
  }
  await syncRuleset();
});

chrome.runtime.onStartup.addListener(syncRuleset);

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.enabled) syncRuleset();
});
