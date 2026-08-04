//1)

let a=10;
let b=++a;
console.log(a); // 11
console.log(b); // 11

//2)

for(let ram=0; ram<3; ram++){
    console.log(ram);
}

//3) _1 is a variable 
// name that starts
//  with an underscore, which is valid in JavaScript. It can be used as a loop counter just like any other variable name.
for(let _1=0; _1<10; _1++){
    console.log(_1);
}

//4)infite loop not recommended

for(let i=0; ; i++){
    console.log(i);
}
//5
for(let sita=0; sita<10;sita++) {

if(sita>=5){
    console.log("sita is 5");
}
else{
    console.log("sita is not 5");
}
}