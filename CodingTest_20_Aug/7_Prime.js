//Check whether a number is Prime or Not.

let n=29;
let isprime=true;

if(n<=1){
     isPrime = false;
}else {
    for(let i=2;i<n;i++){
        if(n % i === 0){
            isPrime = false;
            break;
        }
    }
}
if(isprime){
    console.log("Prime");
}else{
    console.log("Not Prime");
}