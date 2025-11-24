chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (
    changeInfo.status === "complete" &&
    tab.url &&
    tab.url.includes("https://www.facebook.com/stories")
  ) {
    chrome.scripting.executeScript({
      target: { tabId },
      files: ["story.js"]
    });
  }
});
