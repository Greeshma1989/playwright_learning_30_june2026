let statuses = ["pass", "fail", "skip"];

console.log(statuses[0]); // Output: pass
console.log(statuses[1]); // Output: fail

console.log(statuses.at(-1)); // Output: skip

console.log(statuses.at(-4));

// Modify
statuses[1] = "blocked";
console.log(statuses);

// Length
console.log(statuses.length);