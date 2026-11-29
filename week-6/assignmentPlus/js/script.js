// Array Challenges

let zero = 0;
let counter = 3;

let my = ["Ahmed", "Mazen", "Taha", "Osama", "Gmal", "Ameer"];

// Solution

my.splice(zero, --counter, "Osama");
my.splice(counter, ++counter, "Mazen", "Ahmed");

console.log(my); // ["Osama", "Taha", "Mazen", "Ahmed"]
console.log(my.slice(++zero, counter)); // ["Taha", "Mazen"]

my.splice(--zero, ++counter, "Elzero");
console.log(my); // "Elzero"

my.splice(zero, 1, "rO");
console.log(my); // "rO"