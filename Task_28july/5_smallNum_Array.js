//Find Smallest Element in Array

const arr = [8, 3, 10, 2, 6];

let lNum=arr[0];
for(i=1;i<arr.length;i++){
    if(arr[i]<lNum){
        lNum =arr[i];
    }
}
console.log(`Smallest number in the array:${lNum}`)