 function name() {
console.log("hi");
}

name();

(function () {
    console.log("staging");
})();

(() => {
    console.log("production");
})();