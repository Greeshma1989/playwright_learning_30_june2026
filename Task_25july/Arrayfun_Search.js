//  QA Example — filtering failed test cases
const testResults = [
{ id: 1, name: "Login Test", status: "failed" },
{ id: 2, name: "Checkout Flow", status: "passed" }, 
{ id: 3, name: "Search Functionality", status: "passed" },
{ id: 4, name: "Profile Update", status: "failed" },
{ id: 5, name: "Logout Test", status: "failed" },
];

const result = testResults.find(test => test.status === "failed");
console.log("Failed Test Result:", result);

// This will return the index of the failed test case in the array

console.log("Index of Failed Test:", testResults.indexOf(result));  

//find the index of the failed test case using findIndex method
console.log("Index of Passed Test:", testResults.findIndex(test => test.status === "passed"));

//includes method to check if any test case login test is included in the testResults array
console.log("Login test is included:", testResults.includes(result));

//lastindexof method to find the last index of the failed test case in the array

const ape=testResults.findLastIndex(test => test.status === "failed");
console.log("Last Index of failed Test:",ape );//findLastIndex method is used to find the last index of the failed test case in the array.

//