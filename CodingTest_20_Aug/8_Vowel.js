let n="Greeshma";
let count=0;
 
for(let key of n){
     if ("aeiou".includes(key)) {
        count++;
    }
}
console.log("Number of vowels:", count);