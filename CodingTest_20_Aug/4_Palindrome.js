//Check whether a string is a Palindrome.

let k="malayalam";
let res="";

for(let i=k.length-1;i>=0;i--){
 res +=k[i];   
}

if(res == k){
    console.log("Palindrome");
}else{
    console.log("Not Palindrome");
}