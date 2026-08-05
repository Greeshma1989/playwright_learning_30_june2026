//slice& combining
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let newArr =arr.slice(2,6);
console.log(newArr); // [3, 4, 5, 6]
console.log(arr); // [1, 2, 3, 4, 5, 6, 7, 8, 9] - original array is not modified

console.log(arr.slice(2)); // [3, 4, 5, 6, 7, 8, 9] - slice from index 2 to the end
console.log(arr.slice(-2)); // [8, 9] - slice from the second-to-last element to the end

console.log(arr.slice(2, -2)); // [3, 4, 5, 6, 7] - slice from index 2 to the second-to-last element
console.log(arr.slice(0)); // [1, 2, 3, 4, 5, 6, 7, 8, 9] - slice from index 0 to the end

console.log(arr.slice(-5));