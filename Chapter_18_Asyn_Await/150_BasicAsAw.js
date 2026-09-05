async function test() {
    return "Hello";
}

async function run() {
    let result = await test();
    console.log(result);
}

run();