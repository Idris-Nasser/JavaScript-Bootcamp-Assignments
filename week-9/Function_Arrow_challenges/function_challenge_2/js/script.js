
// Function Challenge:
// [1] Replace ??? In Return Statement to Get The Output
// [2] Create The Same function With Regular Syntax
// [3] Use Array Inside The Arguments To Get The Output

let myNumbers = [20, 50, 10, 60];
let calc = (one, two, ...names) => one * two *(names.length);

console.log(calc(10, myNumbers.length, myNumbers)); // 80