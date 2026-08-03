/*
const data = require('fs').readFileSync(0, 'utf8');
const n = parseInt(data.trim(), 10);*/

let n=5;


for (let i = 1; i <= n; i++) {
    let row = "";

    // Leading spaces
    for (let j = 1; j <= n - i; j++) {
        row += " ";
    }

    // Stars
    for (let k = 1; k <= (2 * i - 1); k++) {
        row += "*";
    }

    console.log(row);
}