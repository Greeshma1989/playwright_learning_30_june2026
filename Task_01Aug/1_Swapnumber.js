let num="10 20";
let arr=num.split(" ").map(Number);

let a=arr[0];
let b=arr[1];

// Swapping the numbers using destructuring assignment

[a, b]=[b,a];
console.log(a, b);


// Swapping the numbers using artimatic operations
a=a+b;
b=a-b;
a=a-b;
console.log(a, b);