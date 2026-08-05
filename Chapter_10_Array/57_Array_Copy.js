let original=[1, 2, 3, 4, 5];

let copy1=original.slice(); //copying the original array using slice method
console.log(copy1); // [1, 2, 3, 4, 5]

let copy2=original.concat(); //copying the original array using concat method
let copy3=[...original]; //copying the original array using spread operator
let copy4=Array.from(original); //copying the original array using Array.from method

console.log("----------------")
copy1.push(6);
console.log(copy1); // [1, 2, 3, 4, 5, 6]
// modifying the copy1 array

//deepcopy
let dcopy=original;
dcopy.push(91);//deepcopy using JSON methods
console.log(dcopy); // [1, 2, 3, 4, 5, 91] - original array is modified because dcopy is a reference to original
console.log(original); // [1, 2, 3, 4, 5, 91] - original array is modified because dcopy is a reference to original