let fruit=["banana", "apple", "orange", "mango", "grape"];
console.log(fruit.sort());
//alphabetically sorts the array in ascending order


let scores=[45,10,1,2,21,73];
scores.sort();
console.log(scores);
//sorts the array in ascending order based on the string value of the elements
scores.sort((a,b) => a-b);
console.log(scores);

scores.sort((a,b) => b-a);
console.log(scores);
//sorts the array in descending order based on the numeric value of the elements 