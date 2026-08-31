function fibonacci(n){
    if(n<=0) return [];
    if(n===1 ) return[0];
     const series =[0,1];
     for(let i=2;i<n;i++){
        series.push(series[i-1]+series[i-2]);

     }
     return series;
} 

const n=10;
const result=fibonacci(n);
console.log(`Fibonacci series (${n} terms`,result);