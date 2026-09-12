function runStep(stepName, actionFn) {
  console.log("Starting step: " + stepName);

  try {
    const result = actionFn();

    return {
      stepName: stepName,
      passed: true,
      message: typeof result === "string" ? result : "Step completed successfully"
    };
  } catch (error) {
    return {
      stepName: stepName,
      passed: false,
      message: error.message
    };
  }
}

const successResult = runStep("open dashboard", function () {
  return "Page loaded";
});

const failureResult = runStep("click submit", function () {
  throw new Error("Locator not found");
});

console.log(successResult);
console.log(failureResult);