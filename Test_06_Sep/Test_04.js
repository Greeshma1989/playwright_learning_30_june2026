function buildExecutionPlan(allBrowsers, blockedBrowsers) {
  const runnable = allBrowsers.filter(browser => !blockedBrowsers.includes(browser));
  const blocked = allBrowsers.filter(browser => blockedBrowsers.includes(browser));

  return {
    runnable: runnable,
    blocked: blocked,
    plan: "Run on: " + runnable.join(", ") + " | Skip: " + (blocked.length ? blocked.join(", ") : "none")
  };
}

const allBrowsers = ["chromium", "firefox", "webkit"];
const blockedBrowsers = ["firefox"];

console.log(buildExecutionPlan(allBrowsers, blockedBrowsers));