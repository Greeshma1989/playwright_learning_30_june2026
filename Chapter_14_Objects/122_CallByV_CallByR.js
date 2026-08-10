let a = 10;
let b = a;
b = 99;
console.log(a);
console.log(b);
a = 90;
console.log(a);
console.log(b);
//call by value

console.log("-------------------------");

let obj1={val:10};
let obj2=obj1;
obj2.val=99;
console.log(obj1.val);
console.log(obj2.val);
//objects--copied by refernce ,call by ref
//ref-object,array,function