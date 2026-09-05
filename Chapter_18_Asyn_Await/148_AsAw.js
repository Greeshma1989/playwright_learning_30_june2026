// An async function always returns a promise.
// await reads the resolved value inside another async function.

async function getTestResults() {
    return "Pass";
}

getTestResults().then(function (results) {
    console.log(results);
});

async function runTest() {
    try {
        let result = await Promise.resolve("Login test passed");
        console.log(result);


        let result2 = await Promise.resolve("Dashboard test passed");
        console.log(result2);

        let result3 = await Promise.reject("Order test failed");
        console.log(result3);


    } catch (error) {
        console.log("Test Failed:", error);
    }
}

runTest();