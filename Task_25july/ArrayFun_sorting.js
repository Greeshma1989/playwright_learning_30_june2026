//sort, reverse, toSorted, toReversed

const tests = ["Login", "Search", "Logout","Addcart", "Payment"];
console.log(tests.sort());
console.log(tests.reverse());


const numbers = [100, 5, 20, 1];

numbers.sort((a, b) => a - b);

console.log(numbers);

const Newtest = ["Payment", "Login", "Search"];

const sorted = Newtest.toSorted();
const reversed = Newtest.toReversed();

console.log(sorted);
console.log(reversed);
console.log(Newtest);