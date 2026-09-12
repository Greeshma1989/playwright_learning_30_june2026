const results = [
    { name: "Login", status: "passed", durationMs: 1200 },
    { name: "Search Product", status: "passed", durationMs: 800 },
    { name: "Add to Cart", status: "failed", durationMs: 1500 },
    { name: "Checkout", status: "skipped", durationMs: 0 },
    { name: "Logout", status: "failed", durationMs: 500 }
];
function printSummary(stepResults) {
  let passed = 0;
  let failed = 0;
  let skipped = 0;
  let totalDuration = 0;
  const failedSteps = [];

  for (const step of stepResults) {
    totalDuration += step.durationMs;

    if (step.status === "passed") {
      passed++;
    } else if (step.status === "failed") {
      failed++;
      failedSteps.push(step.name);
    } else if (step.status === "skipped") {
      skipped++;
    }
  }

  console.log("Total Steps: " + stepResults.length);
  console.log("Passed: " + passed);
  console.log("Failed: " + failed);
  console.log("Skipped: " + skipped);
  console.log("Total Duration: " + totalDuration + "ms");
  console.log("Failed Steps: " + (failedSteps.length ? failedSteps.join(", ") : "None"));
}

printSummary(results);