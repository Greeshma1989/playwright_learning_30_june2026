let result=["pass", "fail", "pass","error","fail"];

//indexOf -returns the first index of the specified element in the array. If the element is not found, it returns -1.

result.indexOf("fail"); // Output: 0
result.indexOf("skip"); // Output: -1

//lastIndexOf - returns the last index of the specified element in the array. If the element is not found, it returns -1.
result.lastIndexOf("fail"); // Output: 4


//includes - returns true if the specified element is found in the array, otherwise it returns false.
result.includes("error"); // Output: true

console.log(result.includes("skip")); // Output: false