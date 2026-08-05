let result=["pass", "fail", "pass","error","fail"];

//indexOf -returns the first index of the specified element in the array. If the element is not found, it returns -1.

result.indexOf("fail"); // Output: 0
result.indexOf("skip"); // Output: -1

//lastIndexOf - returns the last index of the specified element in the array. If the element is not found, it returns -1.
result.lastIndexOf("fail"); // Output: 4


//includes - returns true if the specified element is found in the array, otherwise it returns false.
result.includes("error"); // Output: true

console.log(result.includes("skip")); // Output: false

let result1 = ["pass", "fail", "pass","error","fail"];

//find - returns the first element in the array that satisfies the provided testing function. If no elements satisfy the testing function, undefined is returned.
const found = result1.find(element => element === "error");
console.log(found); // Output: error    

let numbers = [1, 2, 3, 4, 5];

//findIndex - returns the index of the first element in the array that satisfies the provided testing function. If no elements satisfy the testing function, -1 is returned.
const foundIndex = numbers.findIndex(n => n > 3);
console.log(foundIndex); // Output: 3

    console.log(numbers.findLastIndex(n => n >= 5)); // Output: -1   