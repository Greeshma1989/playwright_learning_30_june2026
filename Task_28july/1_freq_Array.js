//Find and print the frequency of each element in an array.

const arr=[1,2,2,5,1,4,2];

const freq={};
for(let element of arr){
    if(freq[element]){
        freq[element]++;
       // console.log(freq[element]);
    }
     else{   freq[element] = 1;
     }
}// 1 appears 2 times 2 appears 2 times 3 appears 1 times
for (let key in freq) {
    console.log(`${key} appears: ${freq[key]} times`);
}