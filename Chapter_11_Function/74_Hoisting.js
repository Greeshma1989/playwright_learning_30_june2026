greet("Alice"); // works — declarations are hoisted

function greet(name) {

    return `Hello, ${name}!`;

}

sayHi("Bob"); // TypeError: sayHi is not a function

const sayHi = function (name) {

    return `Hi, ${name}!`;

};
