function add(a, b, c) {

    return a + b + c;
}
let num = [1, 2, 3,5];
console.log(add(...num));


function hasError(...codes) {
    return codes.some(c => c >= 400);
}
console.log(hasError(200, 300, 404)); // true

let response = [200, 300, 404];
let responsecodes = [...response, 500];
console.log(hasError(...responsecodes)); // true
