//join  Combine array elements
//  toString Convert array to comma-separated string
//  Array.from Create array from iterable/array-like object
//  Array.isArray Check if a value is an array
// Array.of. Create an array from arguments
const tests = ["Login", "Search", "Login", "Payment"];



const result = tests.toString();
console.log(result);
console.log(tests.join("-"));
console.log(Array.from(new Set(tests)));
console.log(Array.isArray(tests));

const text = "QA";

const letters = Array.from(text);

console.log(letters);

const restest=Array.of("Login","Search","Payment");
console.log(restest);