//concat, slice, fill, copyWithin.
const smoke=["Login","Search"];
const api=["Get User","Create User"];
const executionsuite=smoke.concat(api);

console.log(executionsuite);

const tests = ["Smoke", "Regression", "API", "UI"];

const selected = tests.slice(0, 3);

console.log(selected);

tests.fill("Sanity",1,3);
console.log(tests);

const numbers = [1, 2, 3, 4, 5];

numbers.copyWithin(0, 3);

console.log(numbers);//4 5 3 4 5
