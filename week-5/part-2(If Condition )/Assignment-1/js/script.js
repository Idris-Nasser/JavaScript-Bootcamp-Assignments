// Test Case 1
let num = 9; // "009"

// Test Case 2
// num = 20; // "020"

// Test Case 3
// num = 110; // "110"

if (num < 10) {
    console.log(`00${num}`);
}
if (num > 10 && num < 100) {
    console.log(`0${num}`);
}
if (num >= 100) {
    console.log(num);
}
