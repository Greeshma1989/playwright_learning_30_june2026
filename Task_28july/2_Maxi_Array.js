//find the maximum element in an array,
/*let row;
for (i = 0; i < n; i++){
    if (arr[i] > arr[i + 1]) {
        row = arr[i];
    }
  
} console.log(row);

*/


const arr= [3, 7, 2, 9, 1];

const max = arr.reduce((arr,curr) => {
    return curr>arr?curr:arr;
});
console.log(max);

