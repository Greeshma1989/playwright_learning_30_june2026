let[first, second] = [1, 2, 3, 4, 5];
console.log(first); // 1
console.log(second); // 2   
const [a, b, ...rest] = [1, 2, 3, 4, 5];
console.log(a); // 1
console.log(b); // 2
console.log(rest); // [3, 4, 5] - rest operator collects the remaining elements into an array