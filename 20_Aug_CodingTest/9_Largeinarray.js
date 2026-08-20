//Find the Largest Number in an Array.

let n=[1,43,92,67,22];
let k=n.length;
let l=n[0];


for (let i=0;i<k;i++){
    if(n[i]>l){
        l=n[i];
    }
}
console.log("Large Number:", l);