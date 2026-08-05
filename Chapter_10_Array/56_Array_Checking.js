//check if something is array

let result = Array.isArray([1, 2, 3]);
let result2 = Array.isArray('hello');

console.log(result);    
console.log(result2);

//every
[80, 90, 100].every((value) => value >= 80); // true
console.log([80, 90, 100].every((value) => value >= 80)); // true

console.log([80, 60, 100].every((value) => value >= 80));   //false
 // false

 console.log([80, 60, 100].some((value) => value < 80));   //true
 console.log([80, 90, 100].some((value) => value < 80));   //true