//Find Duplicate Elements
const arr=[1, 2, 3, 2, 4, 1];

const seem = new Set();
const duplicate = new Set();
let hasDuplicate = false;

for (const item of arr) {
    if (seem.has(item)) {
        console.log(item);
        duplicate.add(item);
        hasDuplicate = true;
    }
    else {
        seem.add(item);
        //
    }
  
}
  if (!hasDuplicate) {
        console.log("No duplicates found");
    }