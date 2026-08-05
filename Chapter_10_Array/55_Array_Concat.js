let a=[1,2,3];
let b=[4,5,6];
let c=a.concat(b);

console.log(c);

let d=[...a,...b];
console.log(d);
//spread operator -concatenation of arrays(...)
//... all the element

let s=["pass","fail"].join("|");
console.log(s); // pass|fail