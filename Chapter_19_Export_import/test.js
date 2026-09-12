function printSummaryReport(steps) {
    let passed = 0;
    let failed = 0;
    let skipped = 0;
    let totalDuration = 0;
    let failedStepNames = [];

    steps.forEach(step => {
        totalDuration += step.durationMs;

        if (step.status === "passed") {
            passed++;
        } else if (step.status === "failed") {
            failed++;
            failedStepNames.push(step.name);
        } else if (step.status === "skipped") {
            skipped++;
        }
    });

    console.log("===== Playwright Step Summary =====");
    console.log("Total Steps:", steps.length);
    console.log("Passed:", passed);
    console.log("Failed:", failed);
    console.log("Skipped:", skipped);
    console.log("Total Duration:", totalDuration + " ms");
    console.log("Failed Steps:", failedStepNames.join(", "));
}

const results = [
    { name: "Login", status: "passed", durationMs: 1200 },
    { name: "Search Product", status: "passed", durationMs: 800 },
    { name: "Add to Cart", status: "failed", durationMs: 1500 },
    { name: "Checkout", status: "skipped", durationMs: 0 },
    { name: "Logout", status: "failed", durationMs: 500 }
];

printSummaryReport(results);