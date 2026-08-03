const prompt = require("prompt-sync")();

let str = prompt("Enter a string: ").toLowerCase();
let vowels = 0;
let consonants = 0;
// Write your solution here


for (let ch of str) {
    if (ch >= 'a' && ch <= 'z') {
        if ('aeiou'.includes(ch)) {
            vowels++;
        }
        else {
            consonants++;
        }
    }
}
console.log("Vowels:", vowels);
console.log("Consonants:", consonants);
//console.log(`Vowels: ${vowel} Consonants: ${consonants}`);