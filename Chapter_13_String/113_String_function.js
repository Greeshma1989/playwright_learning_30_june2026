let str = "  Hello, World!  ";  
console.log(str.toUpperCase()); // "HELLO, WORLD!"
console.log(str.toLowerCase());
console.log(str.trim());

console.log(str.trimStart());
str.trimEnd();

//Replace string
let msg= "TEST:Fail. Retry:Fail";
console.log(msg.replace("Fail","Pass"));
console.log(msg.replaceAll("Fail","Pending"));

console.log(msg.replace(/Fail/g,"Pass"));

//Concatenation
console.log("Hello" +"" +"World");
console.log("Hello".concat("","World"));
console.log(`${"Hello"}${"World"}`);
