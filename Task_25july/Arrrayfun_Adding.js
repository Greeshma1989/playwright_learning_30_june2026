//push, pop, shift, unshift, splice, toSpliced, with

const tests = ["Login", "Search"];

tests.push("Payment");

console.log(tests);

const ecomtests = ["Login", "Search", "Logout","Addcart", "Payment"];

const label=ecomtests.pop();
console.log(label);
console.log(ecomtests);
console.log(ecomtests.shift());
ecomtests.unshift("LIn","LOUT");
console.log(ecomtests);


const tests = ["Login", "Search", "Payment"];

tests.splice(1, 1, "Checkout");

console.log(tests);


const tests = ["Login", "Search", "Payment"];

const updated = tests.toSpliced(1, 1, "Checkout");

console.log(updated);
console.log(tests);


const tests = ["Login", "Search", "Payment"];

const updated = tests.with(1, "Checkout");

console.log(updated);
console.log(tests);
