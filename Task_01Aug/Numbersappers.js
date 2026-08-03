

let arr = [1, 2, 2, 3, 1];
let frequency = {};

for (let num of arr) {
    frequency[num] = (frequency[num] || 0) + 1;
}

for (let key in frequency) {
 
    console.log(`${key} appears ${frequency[key]} times`);
}
/*
for (let i = 0; i < n; i++)
{
    let num = arr[i];
    for (let j = 0; j < n; j++) {
        if (num === arr[j]) {
            count += 1;
        }
    }
    console.log(`${arr[i]} appers ${count} times`);
    
}
*/