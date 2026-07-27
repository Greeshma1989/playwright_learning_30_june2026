//forEach, entries, keys, values

const tests = ["Login", "Search", "Payment"];

tests.forEach(test => {
    console.log(test);
});
tests.forEach((test,index) =>{
    console.log(index,test);

});
console.log("entries()");
for(const [id,test]of tests.entries()) {
    console.log(`TC${id+1}:${test}`);
}
console.log("Key()");
for (const index of tests.keys()) {
    console.log(index);
}
console.log("values()");
for( const value of tests.values()) {
    console.log(value);
}