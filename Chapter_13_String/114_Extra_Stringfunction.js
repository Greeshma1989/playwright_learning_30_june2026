//string 
let url="https://google.com?app=pramod";
console.log(url.replace(/app/g,"QA"));

//Splitting & Joining
console.log("pass,Fail,skip".split(","));

console.log("hello".split(""));

//Template lietral (joining with format)
let parts=["2024","03","07"];
let date= parts.join("-");
console.log(date);
