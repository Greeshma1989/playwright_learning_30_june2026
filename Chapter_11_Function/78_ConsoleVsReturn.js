function addlog(a,b) {
    console.log(a + b);
}

function addreturn(a,b) {
    return a + b;
}

let result1 = addlog(2,3); // This will log 5 to the console but result1 will be undefined
let result2 = addreturn(2,3); // This will return 5 and store it in result2
console.log(result1); // This will log undefined
console.log(result2); // This will log 5