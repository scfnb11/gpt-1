importScripts("sales.js");
const report = chrome.runtime.getURL("report.html");
const openReport = () => chrome.tabs.create({ url: report });
chrome.action.onClicked.addListener(openReport);
chrome.runtime.onInstalled.addListener(() => {
  ensure();
  openReport();
});
async function ensure() {
  if (!(await chrome.alarms.get("daily")))
    await chrome.alarms.create("daily", { periodInMinutes: 1 });
}
async function check() {
  await ensure();
  const { enabled, time, last } = await chrome.storage.local.get([
    "enabled",
    "time",
    "last",
  ]);
  const now = kst(),
    day = now.slice(0, 10);
  if (!enabled || last === day || now.slice(11, 16) < (time || "09:00")) return;
  await chrome.storage.local.set({ last: day });
  await chrome.tabs.create({ url: report + "#daily" });
}
chrome.runtime.onStartup.addListener(check);
chrome.alarms.onAlarm.addListener((a) => {
  if (a.name === "daily") check();
});
function source(url) {
  try {
    return new URL(url).origin === "https://leaddata.co.kr";
  } catch {
    return false;
  }
}
chrome.downloads.onDeterminingFilename.addListener((item, suggest) => {
  if (
    ![item.referrer, item.url, item.finalUrl].some(source) ||
    !/\.xlsx$/i.test(item.filename)
  ) {
    suggest();
    return;
  }
  chrome.storage.session.get("job").then(
    ({ job }) => {
      if (
        job &&
        Date.now() < job.until &&
        Date.parse(item.startTime) >= job.start
      )
        suggest({ filename: "SCFB/" + job.name, conflictAction: "uniquify" });
      else suggest();
    },
    () => suggest(),
  );
  return true;
});
