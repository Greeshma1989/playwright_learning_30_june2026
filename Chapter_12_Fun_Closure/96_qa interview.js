function createTestCounter() {
    let testCount = 0;

    return function () {
        testCount++;
        return `Test case executed: ${testCount}`;
    };
}

const testCounter = createTestCounter();

console.log(testCounter());
console.log(testCounter());
console.log(testCounter());