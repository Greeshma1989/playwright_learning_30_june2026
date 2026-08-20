//Remove Duplicate Values from an Array.

let arr = [10, 20, 10, 30, 20, 40];
let uniqueArr = [];

for (let i = 0; i < arr.length; i++) {

    if (!uniqueArr.includes(arr[i])) {
        uniqueArr.push(arr[i]);
    }
}

console.log(uniqueArr);