function doubleME(x) {
    return x * 2;
}
const doubleMEArrow = (x) => x * 2;
doubleMEArrow(5); // Output: 10 

const getEnv= () => "Staging";
console.log(getEnv()); // Output: Staging

const getEnv1= (score) =>{
    if(score>50){ return "Pass";}
    else{ return "Fail";}
}

console.log(getEnv1(60)); // Output: Pass