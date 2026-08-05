let scores=[85, 90, 78, 92, 88];

let total=scores.reduce(
    (accumulator, currentValue) =>
      accumulator + currentValue , 0);

console.log(total);

//reduce  reduces the array to a single value by applying a function to each element of the array, accumulating the result.
